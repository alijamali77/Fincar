import useFetchContactDocuments from "@/src/hooks/useFetchContactDocuments";
import UseUpdateContactDocument from "@/src/hooks/useUpdateContactDocument";
import {Button} from "@material-tailwind/react";
import React, {useState} from "react";
import useDeleteEnquiry from "@/src/hooks/useDeleteEnquiry";
import {Upload} from "@mui/icons-material";
import DocumentFormModal from "@/components/Admin/Contact/UploadDocumentModal";
import DataTable from "@/components/Admin/table/DataTable";
import UseUploadContactDocument from "@/src/hooks/useUploadContactDocument";

export default function DocumentsTable({contactId, isActive}) {
    const {
        data: documents,
        refetch: refetchDocuments,
        isRefetching,
        isLoading,
        error,
    } = useFetchContactDocuments({contactId, shouldFetchData: isActive});

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDocument, setSelectedDocument] = useState(null);
    const [formErrors, setFormErrors] = useState(null);

    // Upload mutation
    const {mutate: uploadDocumentMutate, isLoading: isUploadingDocument} = UseUploadContactDocument({
        contactId,
        onSuccess: () => {
            setFormErrors(null);
            setIsModalOpen(false);
            refetchDocuments();
        },
        onError: (error) => {
            console.log(error)
            setFormErrors(error.response?.data || { message: 'Upload failed. Please try again.' });
        }
    });

    // Update mutation
    const {mutate: updateDocumentMutate, isLoading: isUpdatingDocument} = UseUpdateContactDocument({
        contactId,
        document_id: selectedDocument?.id,
        onSuccess: () => {
            setFormErrors(null);
            setIsModalOpen(false);
            refetchDocuments();
        },
        onError: (error) => {
            setFormErrors(error.response?.data || { message: 'Update failed. Please try again.' });
        }
    });

    const handleOpenModal = (document = null) => {
        setSelectedDocument(document);
        setFormErrors(null);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        if (!isUploadingDocument && !isUpdatingDocument) {
            setSelectedDocument(null);
            setFormErrors(null);
            setIsModalOpen(false);
        }
    };

    const handleSubmit = async (formData) => {
        uploadDocumentMutate(formData);
    };

    const handleUpdate = async (formData) => {
        updateDocumentMutate(formData);
    };

    const columns = [
        {
            accessorKey: "uploaded_by",
            header: () => <div className="w-full">Uploaded By</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "date",
            header: () => <div className="w-full">Date</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "name",
            header: () => <div className="w-full">Name</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "type",
            header: () => <div className="w-full"></div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "file",
            header: () => <div className="w-full">Download</div>,
            cell: (info) => <a target={'_blank'} download href={info.getValue()}
                               className={'text-brandBlue underline font-extrabold'}>Download</a>,
            enableSorting: false
        },
        {
            accessorKey: "id",
            header: () => <div className="w-full">Edit</div>,
            cell: (info) => (
                <Button
                    variant="text"
                    color="blue"
                    className={'text-brandBlue underline font-extrabold'}
                    onClick={() => handleOpenModal(info.row.original)}
                >
                    Edit
                </Button>
            ),
            enableSorting: false
        }
    ];


    if (!isActive) return null;

    return (
        <>
            {(isLoading || isRefetching) ? (
                <TableSkeleton/>
            ) : (
                <>
                    <DataTable
                        data={documents}
                        columns={columns}
                        manualSorting={false}
                    />
                    <div className="flex mt-4 justify-center items-center">
                        <Button
                            className="flex items-center gap-2 bg-brandBlue"
                            onClick={() => handleOpenModal()}
                        >
                            <Upload className="h-4 w-4"/> Upload Document
                        </Button>
                    </div>
                </>
            )
            }

            <DocumentFormModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSubmit={handleSubmit}
                onUpdate={handleUpdate}
                initialData={selectedDocument}
                isLoading={isUploadingDocument || isUpdatingDocument}
                errors={formErrors}
            />

        </>
    );
}

// Skeleton Loading Component
const TableSkeleton = () => (
    <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-full h-16 bg-gray-100 rounded animate-pulse"/>
        ))}
    </div>
);