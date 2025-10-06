import React, {useEffect, useState} from "react";
import {
    Button,
    Dialog,
    DialogBody,
    DialogFooter,
    DialogHeader,
    Input,
    Option,
    Select,
    Typography
} from "@material-tailwind/react";
import {Close, Upload} from "@mui/icons-material";
import useFetchLeadDocumentTypes from "@/src/hooks/useFetchLeadDocumentTypes";

const DocumentFormModal = ({
                               isOpen,
                               onClose,
                               onSubmit,
                               onUpdate,
                               initialData = null,
                               isLoading,
                               errors
                           }) => {
    const [formData, setFormData] = useState({
        type: "",
        name: "",
        file: null
    });
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        if (initialData) {
            setFormData({
                type: initialData?.type_id || "",
                name: initialData?.name || "",
                file: null // Reset file on edit mode
            });
        } else {
            // Reset form when opening for new document
            setFormData({
                type: "",
                name: "",
                file: null
            });
            setFileName("")
        }
    }, [initialData, isOpen]);

    const [fileName, setFileName] = useState("");

    const { data: documentTypes, isLoading: isLoadingTypes } = useFetchLeadDocumentTypes(isOpen);

    const handleFile = (file) => {
        setFormData(prev => ({ ...prev, file }));
        setFileName(file.name);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            handleFile(file);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        if (file) {
            handleFile(file);
        }
    };

    const handleRemoveFile = () => {
        setFormData(prev => ({ ...prev, file: null }));
        setFileName("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (initialData) {
            onUpdate({
                document_id: initialData.id,
                ...formData
            });
        } else {
            onSubmit(formData);
        }
    };

    return (
        <Dialog open={isOpen} handler={onClose} size="md">
            <form onSubmit={handleSubmit}>
                <DialogHeader>
                    <Typography variant="h5">
                        {initialData ? "Edit Document" : "Upload New Document"}
                    </Typography>
                </DialogHeader>
                <DialogBody divider className="space-y-4">
                    {errors?.message && (
                        <div className="text-red-500 text-sm p-2 bg-red-50 rounded">
                            {errors.message}
                        </div>
                    )}

                    <div>
                        <Select
                            label="Document Type"
                            value={formData.type}
                            onChange={(value) => setFormData(prev => ({ ...prev, type: value }))}
                            required
                            error={errors?.errors?.type_id}
                            disabled={isLoadingTypes}
                        >
                            {documentTypes?.map((type) => (
                                <Option key={type.id} value={type.id}>
                                    {type.name}
                                </Option>
                            ))}
                        </Select>
                        {errors?.errors?.type_id && (
                            <span className="text-red-500 text-xs mt-1">{errors?.errors?.type_id[0]}</span>
                        )}
                    </div>

                    <div>
                        <Input
                            label="Document Name"
                            value={formData.name}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                            required
                            error={errors?.errors?.name}
                        />
                        {errors?.errors?.name && (
                            <span className="text-red-500 text-xs mt-1">{errors?.errors?.name[0]}</span>
                        )}
                    </div>

                    <div
                        className={`border-2 border-dashed rounded-lg p-4 transition-colors
                            ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}
                            ${errors?.errors?.file ? 'border-red-500' : ''}`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                    >
                        <div className="flex flex-col items-center justify-center space-y-2">
                            {!fileName ? (
                                <>
                                    <label className="cursor-pointer w-full">
                                        <Input
                                            type="file"
                                            name={'file'}
                                            variant={'standard'}
                                            className="hidden invisible"
                                            onChange={handleFileChange}
                                            // required={!initialData}
                                        />
                                        <div className="flex flex-col items-center space-y-2 text-blue-500">
                                            <Upload className="h-6 w-6" />
                                            <span className="text-center">
                                                {isDragging ?
                                                    "Drop your file here" :
                                                    "Choose a file or drag it here"
                                                }
                                            </span>
                                        </div>
                                    </label>
                                </>
                            ) : (
                                <div className="flex items-center justify-between w-full">
                                    <span className="text-sm max-w-[200px] truncate">{fileName}</span>
                                    <Button
                                        variant="text"
                                        color="red"
                                        className="p-2"
                                        onClick={handleRemoveFile}
                                    >
                                        <Close className="h-4 w-4" />
                                    </Button>
                                </div>
                            )}
                            {errors?.errors?.file && (
                                <span className="text-red-500 text-xs mt-1">{errors?.errors?.file[0]}</span>
                            )}
                        </div>
                    </div>
                </DialogBody>
                <DialogFooter className="space-x-2">
                    <Button
                        variant="outlined"
                        color="red"
                        onClick={onClose}
                        disabled={isLoading}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant={'outlined'}
                        className={'border-brandBlue text-brandBlue'}
                        loading={isLoading}
                    >
                        {initialData ? "Update" : "Upload"}
                    </Button>
                </DialogFooter>
            </form>
        </Dialog>
    );
};

export default DocumentFormModal;
