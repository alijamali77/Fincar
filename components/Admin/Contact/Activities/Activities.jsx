import DataTable from "@/components/Admin/table/DataTable";
import React, {useMemo, useState} from "react";
import SortIcon from "@/components/Admin/table/SortIcon";
import {CheckBoxOutlined, PollOutlined, PushPinOutlined} from "@mui/icons-material";
import Title4 from "@/components/Common/Typography/Title4";
import LoadingResults from "@/components/Common/LoadingResults";
import {PinActivity} from "@/components/Admin/Contact/Activities/PinActivity";

export default function Activities(
    {
        activityQueryHook,
        onSubmitSort,
        tempSort,
        setOpenUpdateActivityModal,
    }) {
    const data = activityQueryHook.data
    const isLoading = activityQueryHook.isLoading
    const isRefetching = activityQueryHook.isRefetching
    const hasNextPage = activityQueryHook.hasNextPage
    const fetchNextPage = activityQueryHook.fetchNextPage
    const isFetchingNextPage = activityQueryHook.isFetchingNextPage
    const refetch = activityQueryHook.refetch

    const [expandedRows, setExpandedRows] = useState(new Set());

    const toggleRowExpansion = (rowId) => {
        setExpandedRows((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(rowId)) {
                newSet.delete(rowId); // Collapse row
            } else {
                newSet.add(rowId); // Expand row
            }
            return newSet;
        });
    };


    const columns = [
        {
            accessorKey: "date",
            header: (header) => <div className={`inline-flex items-center justify-between gap-4`}>
                Date
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "activity_type",
            header: (header) => <div className={`inline-flex items-center justify-between gap-4`}>
                Type
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "consultant",
            header: (header) => <div className="inline-flex justify-between w-full">
                Consultant
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div
                className={`w-[100px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "notes",
            header: (header) => <div className="w-96">
                Notes
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => {
                const isExpanded = expandedRows.has(info.row.id);

                return (
                    <div className={`${isExpanded ? '' : 'line-clamp-3'} w-96`}>
                        {info.getValue()}
                    </div>
                )
            },
            enableSorting: false,
        },
        {
            accessorKey: "id",
            id: 'expand',
            header: () => <div className="w-full">Expand</div>,
            cell: (info) => {
                const isExpanded = expandedRows.has(info.row.id);

                return (
                    <button onClick={() => toggleRowExpansion(info.row.id)}
                            className={`w-[100px] whitespace-break-spaces line-clamp-2 font-bold underline text-brandBlue truncate`}>
                        {isExpanded ? 'Show Less' : 'Show More'}
                    </button>
                )
            },
            enableSorting: false
        },
        {
            id: 'pin',
            accessorKey: "id",
            header: () =>
                <div className="flex flex-row justify-center text-center">
                    <PushPinOutlined/>
                </div>
            ,
            cell: (info) => {
                return <PinActivity
                    isPinned={info.row.original.pinned} id={info.row.original.id}
                    reFetchData={refetch}
                />
            }
            ,
            enableSorting: false
        },
    ];

    const memoizedData = useMemo(() => (data ? data.pages.flatMap(page => page.data.activities) : []), [data]);

    return (
        <div
            className="p-20px rounded-8px shadow-light gap-30px flex flex-col"
            id="quoteDetails"
        >
            <div className="flex md:flex-row flex-col justify-between gap-10px">
                <div className="flex items-center gap-10px">
                    <PollOutlined style={{fontSize: 40}} className={'text-brandBlue'}/>
                    <Title4 className="text-brandBlue">Activity Status</Title4>
                </div>
                <div className="flex flex-row items-center gap-10px">
                    <button
                        onClick={() => setOpenUpdateActivityModal(true)}
                        className="flex flex-row w-full md:w-fit items-center gap-2 h-10 px-5 justify-center align-middle text-center text-base bg-white shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-brandBlue"
                    >
                        <CheckBoxOutlined/>
                        Update Activity
                    </button>
                </div>
            </div>
            {
                isLoading ? (
                    <div className="flex justify-center">
                        <LoadingResults/>
                    </div>
                ) : isRefetching && !isFetchingNextPage ? (
                    <div className="flex justify-center">
                        <LoadingResults/>
                    </div>
                ) : (
                    <DataTable
                        data={memoizedData}
                        columns={columns}
                        hasNextPage={hasNextPage}
                        onSorting={onSubmitSort}
                        sort={tempSort} // Controlled sorting state
                        nextPageCallback={fetchNextPage}
                        isFetchingNextPage={isFetchingNextPage}
                        isReFetching={isRefetching}
                        manualSorting={true}
                        specificRowCondition={(pinned) => pinned}
                    />
                )
            }
        </div>
    )
}