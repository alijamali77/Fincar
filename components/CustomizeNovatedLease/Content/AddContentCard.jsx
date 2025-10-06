import React, {useEffect, useRef, useState} from "react";
import {Card, Textarea, Typography} from "@material-tailwind/react";
import {Upload, UploadOutlined} from "@mui/icons-material";
import Button from "@/components/Common/Button";
import UseAddContent from "@/src/hooks/useAddContent";
import useUpdateContent from "@/src/hooks/useUpdateContent";
import useMakes from "@/src/hooks/useMake";
import useModels from "@/src/hooks/useModel";
import SelectiveMakes from "@/components/Common/Form/Selective/SelectiveMake";
import SelectiveModels from "@/components/Common/Form/Selective/SelectiveModel";
import toast from "react-hot-toast";

export default function AddContentCard({initialData = null, mode = "add", onSuccess}) {
    const isEditMode = mode === "edit";

    const [formData, setFormData] = useState({
        auto_make_id: "",
        auto_model_id: "",
        text: "",
        image: null
    });

    const [imagePreview, setImagePreview] = useState(null);
    const fileInputRef = useRef(null);
    const [formErrors, setFormErrors] = useState(null);

    const [makes, setMakes] = useState([]);
    const [models, setModels] = useState([]);
    const [listData, setListData] = useState({});

    // Initialize form with data if in edit mode
    useEffect(() => {
        if (isEditMode && initialData) {
            setFormData({
                auto_make_id: initialData.make.id,
                auto_model_id: initialData.model?.id,
                text: initialData.text || "",
                make: initialData.make.name || "",
                model: initialData.model?.name || "",
                idModel: initialData.make.id || null,
                idMake: initialData.model?.id || null,
                image: null // We don't set the image directly
            });

            if (initialData.img_path) {
                setImagePreview(initialData.img_path);
            }
        }
    }, [initialData, isEditMode]);

    const {
        data: Makes,
        isLoading: isMakesLoading,
        isFetching: isMakesFetching,
    } = useMakes();

    const {
        data: Models,
        isLoading: isModelsLoading,
        isFetching: isModelsFetching,
    } = useModels(formData?.auto_make_id);

    useEffect(() => {
        if (Makes) {
            setMakes(Makes.data.auto_makes.data);
            setModels(Models?.data.auto_models.data);
            setListData((prev) => ({
                ...prev,
                makes: Makes.data.auto_makes.data,
                models: Models?.data.auto_models.data,
            }));
        }
    }, [Makes, Models]);

    // Add mutation
    const {mutate: addContentMutate, isLoading: isAddingContent} = UseAddContent({
        onSuccess: () => {
            setFormErrors(null);
            toast.success("Content was successfully added.");
            if (onSuccess) onSuccess();
        },
        onError: (error) => {
            setFormErrors(error.response?.data || {message: 'Update failed. Please try again.'});
        }
    });

    // Update mutation
    const {mutate: updateContentMutate, isLoading: isUpdatingContent} = useUpdateContent({
        contentId: initialData?.id,
        onSuccess: () => {
            setFormErrors(null);
            toast.success("Content was successfully updated.");
            if (onSuccess) onSuccess();
        },
        onError: (error) => {
            setFormErrors(error.response?.data || {message: 'Update failed. Please try again.'});
        }
    });

    const isSubmitting = isAddingContent || isUpdatingContent;

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData((prevState) => ({
                ...prevState,
                image: file
            }));

            const reader = new FileReader();
            reader.onload = (event) => {
                setImagePreview(event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleImageClick = () => {
        fileInputRef.current.click();
    };

    const handleTextChange = (e) => {
        setFormData((prevState) => ({
            ...prevState,
            text: e.target.value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const submitData = new FormData();
        submitData.append('text', formData.text);
        submitData.append('auto_make_id', formData.auto_make_id || "");
        submitData.append('auto_model_id', formData.auto_model_id || "");

        if (formData.image) {
            submitData.append('img_path', formData.image);
        }

        if (isEditMode) {
            // If we're editing, use the update mutation
            updateContentMutate(submitData);
        } else {
            // If we're adding, use the add mutation
            addContentMutate(submitData);
        }
    };

    return (
        <>
            <div className={'flex flex-row gap-2'}>
                <div className={'w-1/2'}>
                    <SelectiveMakes
                        type={"Selective"}
                        placeholder={"Make"}
                        formData={formData}
                        setFormData={setFormData}
                        listData={listData}
                        setMakes={setMakes}
                        makes={makes}
                    />
                    {formErrors?.data?.auto_make_id && (
                        <span className="text-red-500 text-xs mt-2">{formErrors?.data?.auto_make_id[0]}</span>
                    )}
                </div>
                <div className={'w-1/2'}>
                    <SelectiveModels
                        type={"Selective"}
                        placeholder={"Model"}
                        formData={formData}
                        setFormData={setFormData}
                        listData={listData}
                        setModels={setModels}
                        models={models}
                    />
                    {formErrors?.data?.auto_model_id && (
                        <span className="text-red-500 text-xs mt-2">{formErrors?.data?.auto_model_id[0]}</span>
                    )}
                </div>
            </div>
            <div className="flex flex-col md:flex-row gap-4">
                <div className="w-full md:w-4/12 flex flex-col items-center">
                    <div
                        className={`w-full aspect-video border-2 border-dashed rounded-lg flex items-center justify-center overflow-hidden cursor-pointer
                ${imagePreview ? 'border-green-500' : 'border-gray-300 hover:border-gray-400'}`}
                        onClick={handleImageClick}
                    >
                        {imagePreview ? (
                            <img src={imagePreview} alt="Uploaded Image" className="w-full h-full object-contain"/>
                        ) : (
                            <div className="text-center p-4">
                                <Upload className="mx-auto h-12 w-12 text-gray-400"/>
                                <Typography className="mt-2">Click to upload image</Typography>
                            </div>
                        )}
                    </div>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                        id="image-upload"
                    />

                    <Button
                        className="border border-brandBlue mt-4 text-brandBlue active:shadow-none"
                        onClick={handleImageClick}
                        type="button"
                        variant="outlined"
                    >
                        <UploadOutlined size={16}/>
                        Choose Image
                    </Button>
                    {formData.image && (
                        <Typography variant="small" className="mt-2 text-gray-600">
                            {formData.image.name} ({Math.round(formData.image.size / 1024)} KB)
                        </Typography>
                    )}
                    {formErrors?.data?.img_path && (
                        <span className="text-red-500 text-xs mt-1">{formErrors?.data?.img_path[0]}</span>
                    )}
                </div>

                <div className="w-full md:w-8/12">
                    <Textarea
                        size={'lg'}
                        value={formData.text}
                        label={'Write your content'}
                        onChange={handleTextChange}
                        className="w-full h-full min-h-[200px]"
                    />
                    {formErrors?.data?.text && (
                        <span className="text-red-500 text-xs mt-1">{formErrors?.data?.text[0]}</span>
                    )}
                </div>
            </div>

            <div className="mt-6 flex justify-end">
                <Button
                    className="bg-brandBlue text-white hover:bg-brandBlue-300 hover:shadow-brandButton active:shadow-none"
                    onClick={handleSubmit}
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (isEditMode ? 'Updating...' : 'Submitting...') : (isEditMode ? 'Update' : 'Submit')}
                </Button>
            </div>
        </>
    );
};