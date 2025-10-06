import React, {useMemo} from 'react';
import {Close, PushPinOutlined} from "@mui/icons-material";
import {Checkbox, Chip, Dialog, Spinner} from "@material-tailwind/react";
import useFetchWorkLoadDetails from "@/src/hooks/useFetchWorkLoadDetails";
import SortIcon from "@/components/Admin/table/SortIcon";
import Score from "@/components/Admin/Contacts/Score";
import {PinContact} from "@/components/Admin/Contact/PinContact";
import LoadingResults from "@/components/Common/LoadingResults";
import DataTable from "@/components/Admin/table/DataTable";
import Link from "next/link";
import FCStatusBadge from "@/components/Admin/FCStatusBadge";

const WorkLoadModal = ({ modalInfo, isOpen, onClose, consultantId }) => {
    const {
        data,
        isLoading,
        error,
        isRefetching,
        isFetchingNextPage,
        hasNextPage,
        fetchNextPage
    } = modalInfo.api({consultantId});

    const columns = [
        {
            accessorKey: "enquiry_date",
            header: (header) => <div className={`inline-flex items-center justify-between gap-4`}>
                Enquiry Date
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => <div className={`w-[150px] whitespace-nowrap`}>{info.getValue()}</div>,
            enableSorting: false
        },
        {
            accessorKey: "car_make",
            header: () => <div className="w-full">Car Make</div>,
            cell: (info) => <div
                className={`w-[100px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
            enableSorting: false
        },
        {
            accessorKey: "model",
            header: () => <div className="w-full">Model</div>,
            cell: (info) => <div
                className={`w-[100px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
            enableSorting: false
        },
        {
            accessorKey: "work_phone",
            header: () => <div className="w-full">Work Phone</div>,
            cell: (info) => <Link href={`/crm/contacts/${info.row.original.id}`} className={`text-brandBlue underline font-extrabold`}>{info.getValue()}</Link>,
            enableSorting: false
        },
        {
            accessorKey: "email",
            header: () => <div className="w-full">Email</div>,
            cell: (info) => <Link href={`/crm/contacts/${info.row.original.id}`} className={`text-brandBlue underline font-extrabold`}>{info.getValue()}</Link>,
            enableSorting: false
        },
        {
            accessorKey: "comment",
            header: (header) => <div className="w-96">
                Comment
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => {
                // const isExpanded = expandedRows.has(info.row.id);

                return (
                    <div className={`${true ? '' : 'line-clamp-3'} w-96`}>
                        {info.getValue()}
                    </div>
                )
            },
            enableSorting: false,
        },
        {
            accessorKey: "pf_consultant",
            header: () => <div className="w-full">PF Consultant</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "state",
            header: () => <div className="w-full">State</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "pf_status",
            header: () => <div className="w-full">PF Status</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "fc_status",
            header: () => <div className="w-full">FC Status</div>,
            cell: (info) => <FCStatusBadge status={info.getValue()} />,
            enableSorting: false
        },
        {
            accessorKey: "fup",
            header: () => <div className="w-full">FUP</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "finance_type",
            header: () => <div className="w-full">Finance Type</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "source",
            header: () => <div className="w-full">Source</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
    ];

    const memoizedData = useMemo(() => (data ? data.pages.flatMap(page => page.contacts) : []), [data]);

    console.log(memoizedData)

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
                <div className="bg-white rounded-lg p-6 w-[90vw] max-h-[90vh] overflow-auto mx-4">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-brandBlue">{modalInfo.title}</h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-full"
                        >
                            <Close className="h-6 w-6" />
                        </button>
                    </div>

                    {/*<div className="min-h-[300px]">*/}
                    <div className="">
                        {
                            isLoading ? (
                                <div className="flex justify-center">
                                    <LoadingResults/>
                                </div>
                            ) : error ? (
                                <div className="flex justify-center items-center h-[300px] text-red-500">
                                    {error.message || 'Error loading workload details'}
                                </div>
                            ) : isRefetching && !isFetchingNextPage ? (
                                <div className="flex justify-center">
                                    <LoadingResults/>
                                </div>
                            ) : (
                                <DataTable
                                    data={memoizedData}
                                    columns={columns}
                                    manualSorting={false}
                                    hasNextPage={hasNextPage}
                                    nextPageCallback={fetchNextPage}
                                    isFetchingNextPage={isFetchingNextPage}
                                    isReFetching={isRefetching}
                                    hasPagination={true}
                                />
                            )
                        }
                    </div>
                </div>
            </div>
        </Dialog>
    );
};

export default WorkLoadModal;