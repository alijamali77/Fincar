import {flexRender, getCoreRowModel, getSortedRowModel, useReactTable} from "@tanstack/react-table";
import React, {useState} from "react";
import {Button} from "@material-tailwind/react";
import NoSearchResult from "@/components/Common/NoSearchResult";

export default function MinimalDataTable(
    {
        data,
        hasNextPage,
        manualSorting = true,
        columns,
        nextPageCallback,
        isFetchingNextPage,
        onSorting,
        sort,
        isReFetching,
        hasPagination = true,
        onClick,
        selection
    }) {


    const tableInstance = useReactTable({
        data,
        columns,
        onRowSelectionChange: selection?.setRowSelection, //hoist up the row selection state to your own scope
        getRowId: row => row.id,

        state: {
            sorting: sort,
            rowSelection: selection?.rowSelection, //pass the row selection state back to the table instance
            enableSortingRemoval: false, // Disable cycling back to "none"
        },
        manualSorting,
        onSortingChange: onSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    const isTableEmpty = tableInstance.getRowModel().rows.length === 0

    return (
        <>
            <div className={`overflow-x-auto max-h-[450px] overflow-y-auto pe-2 border-gray-300`}>
                {
                    isTableEmpty ? (
                            <>
                                <NoSearchResult/>
                                <div
                                    className="flex flex-row items-center justify-center bg-white sticky bottom-0 z-20">
                                    {/*<Button*/}
                                    {/*    className="w-1/3 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-brandBlue p-2 my-2">*/}
                                    {/*    Back to My Contacts*/}
                                    {/*</Button>*/}
                                </div>
                            </>
                        ) :
                        <table className="min-w-full table-auto border-collapse">
                            <thead className="bg-brandBlack-50 sticky top-0 z-10">
                            {tableInstance.getHeaderGroups().map((headerGroup) => (
                                <tr key={headerGroup.id}>
                                    {headerGroup.headers.map((header) => (
                                        <th
                                            key={header.id}
                                            onClick={header.column.getToggleSortingHandler()}
                                            className="py-3 px-2 text-left text-xs sm:text-base cursor-pointer text-white font-bold bg-brandBlack-50"
                                        >
                                            {flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                        </th>
                                    ))}
                                </tr>
                            ))}
                            </thead>
                            <tbody>
                            {tableInstance.getRowModel().rows.map((row) => (
                                <tr
                                    key={row.id}
                                    className={`"hover:bg-gray-100" ${onClick ? 'cursor-pointer' : ''}`}
                                    onClick={() => onClick && onClick(row.original.id)}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <td
                                            key={cell.id}
                                            className="font-normal text-base py-2 px-2 border-b-[1px] border-[#DDE3EA]"
                                        >
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                            </tbody>
                        </table>
                }
            </div>

            {hasPagination &&
                <div className="flex flex-row items-center justify-center bg-white sticky bottom-0 z-20">
                    <Button
                        hidden={isTableEmpty}
                        onClick={(e) => {
                            nextPageCallback()
                        }}
                        loading={isFetchingNextPage}
                        disabled={!hasNextPage || isFetchingNextPage}
                        className="w-1/3 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-brandBlue p-2 my-2">
                        Show 20 more
                    </Button>
                </div>
            }
        </>
    );
}