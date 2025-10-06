import {flexRender, getCoreRowModel, getSortedRowModel, useReactTable} from "@tanstack/react-table";
import React, {useState} from "react";
import {Button} from "@material-tailwind/react";
import NoSearchResult from "@/components/Common/NoSearchResult";

export default function DataTable(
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
        selection,
        specificRowKey='pinned',
        specificRowCondition= (field) => false,
        specificRowClass='bg-brandBlue-100'
    }) {

    // Separate regular rows and total row
    const regularRows = data.filter(row => row.id !== null);
    const totalRow = data.find(row => row.id === null);

    const tableInstance = useReactTable({
        data,
        columns,
        onRowSelectionChange: selection?.setRowSelection,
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
            <div className={`overflow-x-auto max-h-[800px] overflow-y-auto pe-2 border-gray-300 relative`}>
                {
                    isTableEmpty ? (
                            <>
                                <NoSearchResult/>
                                <div
                                    className="flex flex-row items-center justify-center bg-white sticky bottom-0 z-20">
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
                            {/* Regular rows */}
                            {tableInstance.getRowModel().rows
                                .filter(row => row.original.id !== null)
                                .map((row) => (
                                    <tr
                                        key={row.id}
                                        className={`${
                                            specificRowCondition(row.original[specificRowKey]) ? specificRowClass : "hover:bg-gray-100"
                                        } ${onClick ? 'cursor-pointer' : ''}`}
                                        onClick={() => onClick && onClick(row.original.id)}
                                    >
                                        {row.getVisibleCells().map((cell) => (
                                            <td
                                                key={cell.id}
                                                className="font-normal text-base py-2 px-3 border-b-[1px] border-[#DDE3EA] break-words whitespace-normal"
                                            >
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                            {/* Total row - sticky at the bottom */}
                            {totalRow && (
                                <tfoot className="sticky bottom-0 bg-white shadow-[0_-2px_4px_rgba(0,0,0,0.1)]">
                                {tableInstance.getRowModel().rows
                                    .filter(row => row.original.id === null)
                                    .map((row) => (
                                        <tr
                                            key={row.id}
                                            className="font-bold bg-gray-50"
                                        >
                                            {row.getVisibleCells().map((cell) => (
                                                <td
                                                    key={cell.id}
                                                    className="font-bold text-base py-2 px-4 border-t-[1px] border-[#DDE3EA]"
                                                >
                                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tfoot>
                            )}
                        </table>
                }
            </div>

            {(hasPagination && hasNextPage) &&
                <div className="flex flex-row items-center justify-center bg-white sticky bottom-0 z-20">
                    <Button
                        hidden={isTableEmpty}
                        onClick={(e) => nextPageCallback()}
                        loading={isFetchingNextPage}
                        disabled={!hasNextPage || isFetchingNextPage}
                        className="w-1/3 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-brandBlue p-2 my-2">
                        Show more
                    </Button>
                </div>
            }
        </>
    );
}