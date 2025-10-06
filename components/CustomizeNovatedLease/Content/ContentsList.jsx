import withPermission from "@/src/hoc/withPermission";
import React, {useState} from "react";
import LoadingResults from "@/components/Common/LoadingResults";
import Footer from "@/components/Admin/Footer";
import SortIcon from "@/components/Admin/table/SortIcon";
import DataTableWithPaginationBar from "@/components/Admin/table/DataTableWithPaginationBar";
import useContentsList from "@/src/hooks/useContentsList";
import useDeleteContent from "@/src/hooks/useDeleteContent";
import useContentDetails from "@/src/hooks/useContentDetails";
import ContentsFilters from "@/components/CustomizeNovatedLease/Content/ContentsFilters";
import {useRouter} from "next/router";
import MaterialSwal from "@/src/utils/sweetAlertConfig";
import {IconButton, Spinner, Button, Typography} from "@material-tailwind/react";
import ContentModal from "@/components/CustomizeNovatedLease/Content/ContentModal";
import AddContentCard from "@/components/CustomizeNovatedLease/Content/AddContentCard";
import {Add} from "@mui/icons-material";
import Link from "next/link";

function ManageContents() {
    const router = useRouter();
    const [query, setQuery] = useState({
        page: 1,
        sort: [],
        filters: {}
    });

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentContentId, setCurrentContentId] = useState(null);
    const [modalMode, setModalMode] = useState("add"); // "add" or "edit"

    // Fetch content details for editing
    const {
        data: contentDetails,
        isFetching: isLoadingContentDetails,
    } = useContentDetails(currentContentId);

    const openAddModal = () => {
        setCurrentContentId(null);
        setModalMode("add");
        setIsModalOpen(true);
    };

    const handleEdit = (contentId) => {
        setCurrentContentId(contentId);
        setModalMode("edit");
        setIsModalOpen(true);
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
        // Reset after animation completes
        setTimeout(() => {
            setCurrentContentId(null);
            setModalMode("add");
        }, 300);
    };

    const handleFormSuccess = () => {
        handleModalClose();
        refetch();
    };

    const submitSort = (sortingState) => {
        setQuery((prevState) => {
            const currentSort = prevState.sort[0];
            const newSort = sortingState();

            // Check if the same column is clicked
            if (currentSort && currentSort.id === newSort[0].id) {
                // Toggle the sort direction
                newSort[0].desc = !currentSort.desc;
            }

            return {
                ...prevState,
                sort: newSort,
            };
        });
    };

    const {
        data,
        isLoading,
        refetch,
        isError,
        isRefetching,
    } = useContentsList(query);

    const deleteContentMutation = useDeleteContent();

    const handleDelete = (contentId) => {
        MaterialSwal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                deleteContentMutation.mutate(contentId, {
                    onSuccess: () => {
                        MaterialSwal.fire({
                            title: 'Deleted!',
                            text: 'Content has been deleted.',
                            icon: 'success'
                        }).then(() => {
                            refetch()
                        });
                    },
                    onError: (error) => {
                        MaterialSwal.fire({
                            title: 'Error!',
                            text: error.response?.data?.message || 'Failed to delete content.',
                            icon: 'error'
                        });
                    }
                });
            }
        });
    };

    const columns = [
        {
            accessorKey: "writer_name",
            header: (header) => <div className="w-full">
                Consultant
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            id: 'auto_make',
            accessorKey: "make.name",
            header: (header) => <div className="w-full">
                Make
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            id: "auto_model",
            accessorKey: "model.name",
            header: (header) => <div className="w-full">
                Model
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "text",
            header: (header) => <div className="w-full truncate">
                Text
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "created_at",
            header: (header) => <div className={`inline-flex items-center justify-between gap-4`}>
                Created at
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            id: "actions",
            header: "Actions",
            cell: (info) => (
                <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-2">
                        <IconButton
                            onClick={() => handleEdit(info.row.original.id)}
                            color="blue"
                            variant="text"
                            size="sm"
                            title="Edit"
                            className="rounded-lg"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24"
                                 stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                            </svg>
                        </IconButton>
                        <IconButton
                            onClick={() => handleDelete(info.row.original.id)}
                            color="red"
                            variant="text"
                            size="sm"
                            title="Delete"
                            disabled={deleteContentMutation.isLoading && deleteContentMutation.variables === info.row.original.id}
                            className="rounded-lg"
                        >
                            {deleteContentMutation.isLoading && deleteContentMutation.variables === info.row.original.id ? (
                                <Spinner color="red" className="h-5 w-5"/>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                                     viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                                </svg>
                            )}
                        </IconButton>
                        <Link
                            href={`/novated-lease-calculator/novated-lease/${info.row.original.make.slug}/${info.row.original.model?.slug || ''}`}
                            target="_blank"
                            passHref
                        >
                            <IconButton
                                color="blue"
                                variant="text"
                                size="sm"
                                title="View"
                                className="rounded-lg"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                                     viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                                </svg>
                            </IconButton>
                        </Link>
                    </div>
                </div>
            ),
        }
    ];

    const setFilters = (newFilters) => {
        setQuery((prevState => ({
            ...prevState,
            filters: newFilters,
            page: 1
        })))
    }

    const contents = data?.data.contents || [];
    const totalPages = data?.data?.pages || 1;

    return (
        <div className={`flex flex-col md:gap-12 gap-8`}>
            <div className="flex flex-row gap-2 h-full">
                <ContentsFilters
                    query={query}
                    applyFilters={setFilters}
                >
                    <Button
                        className="flex items-center h-50px w-full my-0 gap-2 justify-center align-middle text-center text-lg bg-brandBlue text-brandWhite shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue"
                        onClick={openAddModal}
                    >
                        <Add className="mr-2 h-4 w-4"/>
                        Add Content
                    </Button>
                </ContentsFilters>
            </div>

            <div className="flex flex-col gap-20px lg:gap-30px">
                {
                    isLoading ? (
                        <div className="flex justify-center">
                            <LoadingResults/>
                        </div>
                    ) : isRefetching ? (
                        <div className="flex justify-center">
                            <LoadingResults/>
                        </div>
                    ) : (
                        <DataTableWithPaginationBar
                            data={contents}
                            sort={query.sort}
                            onSorting={submitSort}
                            columns={columns}
                            setQuery={setQuery}
                            currentPage={query.page}
                            totalPages={totalPages}
                            isReFetching={isRefetching}
                        />
                    )
                }
            </div>

            {/* Content Modal */}
            <ContentModal
                open={isModalOpen}
                onClose={handleModalClose}
                title={modalMode === "add" ? "Add New Content" : "Edit Content"}
            >
                {modalMode === "edit" && isLoadingContentDetails ? (
                    <div className="flex justify-center items-center py-10">
                        <Spinner className="h-12 w-12"/>
                        <Typography className="ml-4">Loading content details...</Typography>
                    </div>
                ) : (
                    <AddContentCard
                        mode={modalMode}
                        initialData={modalMode === "edit" ? contentDetails?.data?.content : null}
                        onSuccess={handleFormSuccess}
                    />
                )}
            </ContentModal>

            {
                isLoading || <Footer className="mb-40px"/>
            }
        </div>
    );
}

export default ManageContents;