import Head from "next/head";
import Navbar from "@/components/Admin/Navbar/Navbar";
import H2 from "@/components/Common/Typography/H2";
import RedirectWrap from "@/components/Common/RedirectWrap";
import LoadingResults from "@/components/Common/LoadingResults";
import DataTable from "@/components/Admin/table/DataTable";
import Footer from "@/components/Admin/Footer";
import React, {useEffect, useMemo, useState} from "react";
import SortIcon from "@/components/Admin/table/SortIcon";
import {Button, Input} from "@material-tailwind/react";
import {CalendarMonthOutlined, ClearOutlined, DownloadOutlined, SearchOutlined} from "@mui/icons-material";
import useFetchSalesReport from "@/src/hooks/useFetchSalesReport";
import {ExportSalesReport} from "@/components/Admin/Reports/ExportSalesReport";
import {flexRender, getCoreRowModel, getSortedRowModel, useReactTable} from "@tanstack/react-table";
import NoSearchResult from "@/components/Common/NoSearchResult";

function SalesReport() {

    const [shouldSubmit, setShouldSubmit] = useState(false);

    const initialLastMonth = {
        from_date: new Date(new Date().setDate(1)).toISOString().split('T')[0],
        to_date: new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0))
    }

    const [tempFilters, setTempFilters] = useState(initialLastMonth)

    const [query, setQuery] = useState({
        page: 1,
        sort: {},
        filters: tempFilters
    })

    const {
        data,
        isLoading,
        refetch,
        isError,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isRefetching
    } = useFetchSalesReport(query);

    const setFilterBeforeSubmit = (filterName, filterValue) => {
        setTempFilters((prevTempFilters) => ({
            ...prevTempFilters,
            [filterName]: filterValue,
        }));
    }

    const resetAllFiltersBeforeSubmit = () => {
        setTempFilters({
            from_date: '',
            to_date: ''
        });
        setShouldSubmit(true);
    }


    const setLastMonth = () => {
        setTempFilters(initialLastMonth);
        setShouldSubmit(true);
    }

    useEffect(() => {
        if (shouldSubmit) {
            const cleanedFilters = Object.entries(tempFilters)
                .filter(([key, value]) => value !== '' && value !== null && value !== undefined)
                .reduce((acc, [key, value]) => {
                    acc[key] = value;
                    return acc;
                }, {});

            setQuery((prevQuery) => ({
                ...prevQuery,
                filters: cleanedFilters,
            }));
            setShouldSubmit(false);
        }
    }, [tempFilters, shouldSubmit]);

    const submitFilters = () => {
        setShouldSubmit(true);
    };


    const [tempSort, setTempSort] = useState([
        {
            "id": "consultant_name",
            "desc": true
        }
    ])

    const columns = [
        {
            accessorKey: "consultant_name",
            header: (header) => <div className="w-full">
                Consultant Name
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
            meta: {
                // This will make the Total row sticky at the bottom
                footer: (props, rows) => {
                    const row = rows.find(row => row.original.id === null);
                    return row ? row.original.consultant_name : null;
                }
            }
        },
        // Approvals columns
        {
            accessorKey: "leads_count",
            header: (header) => <div className="w-full">
                Leads
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "approvals",
            header: (header) => <div className="w-full">
                Approvals
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "est_commission",
            header: (header) => <div className="w-full">
                Est. Commission
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
        },
        // Settlements columns
        {
            accessorKey: "settlements",
            header: (header) => <div className="w-full">
                Settlements
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "commission",
            header: (header) => <div className="w-full">
                Commission
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "projected",
            header: (header) => <div className="w-full">
                Projected
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "aftermarket_margin",
            header: (header) => <div className="w-full">
                Aftermarket Margin
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
        },
    ];

    const submitSort = (sortingState) => {
        setTempSort(sortingState())
    };

    const memoizedData = useMemo(() => (data ? data.pages.flatMap(page => page.data) : []), [data]);

    // Custom table component with grouped headers
    const CustomTable = () => {
        // Separate regular rows and total row
        const regularRows = memoizedData.filter(row => row.id !== null);
        const totalRow = memoizedData.find(row => row.id === null);

        const tableInstance = useReactTable({
            data: memoizedData,
            columns,
            state: {
                sorting: tempSort,
                enableSortingRemoval: false,
            },
            manualSorting: false,
            onSortingChange: submitSort,
            getCoreRowModel: getCoreRowModel(),
            getSortedRowModel: getSortedRowModel(),
        });

        const isTableEmpty = tableInstance.getRowModel().rows.length === 0;

        if (isTableEmpty) {
            return <NoSearchResult />;
        }

        return (
            <div className="overflow-x-auto max-h-[800px] overflow-y-auto pe-2 border-gray-300 relative">
                <table className="min-w-full table-auto border-collapse">
                    <thead>
                        {/* Group headers row - white background with gray text */}
                        <tr className="bg-white">
                            <th className="py-2 px-2 text-left text-lg sm:text-xl text-gray-600 font-bold border-r-4 border-gray-300"></th>
                            <th colSpan="3" className="py-2 px-2 text-center text-lg sm:text-xl text-gray-600 font-bold border-r-4 border-gray-300">
                                Approvals
                            </th>
                            <th colSpan="4" className="py-2 px-2 text-center text-lg sm:text-xl text-gray-600 font-bold">
                                Settlements
                            </th>
                        </tr>
                        {/* Column headers row */}
                        {tableInstance.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id} className="bg-brandBlack-50">
                                {headerGroup.headers.map((header, index) => (
                                    <th
                                        key={header.id}
                                        onClick={header.column.getToggleSortingHandler()}
                                        className={`py-3 px-2 text-left text-base sm:text-lg cursor-pointer text-white font-bold ${
                                            index === 1 ? 'border-l-4 border-gray-300' : 
                                            index === 4 ? 'border-l-4 border-gray-300' : ''
                                        }`}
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
                                    className="hover:bg-gray-100"
                                >
                                    {row.getVisibleCells().map((cell, index) => (
                                        <td
                                            key={cell.id}
                                            className={`font-bold text-base sm:text-lg py-2 px-3 border-b-[1px] border-[#DDE3EA] ${
                                                index === 1 ? 'border-l-4 border-gray-300' : 
                                                index === 4 ? 'border-l-4 border-gray-300' : ''
                                            }`}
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
                                        {row.getVisibleCells().map((cell, index) => (
                                            <td
                                                key={cell.id}
                                                className={`font-bold text-lg sm:text-xl py-2 px-3 border-t-[1px] border-[#DDE3EA] ${
                                                    index === 1 ? 'border-l-4 border-gray-300' : 
                                                    index === 4 ? 'border-l-4 border-gray-300' : ''
                                                }`}
                                            >
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                        </tfoot>
                    )}
                </table>
                {(hasNextPage) && (
                    <div className="flex flex-row items-center justify-center bg-white sticky bottom-0 z-20">
                        <Button
                            onClick={() => fetchNextPage()}
                            loading={isFetchingNextPage}
                            disabled={!hasNextPage || isFetchingNextPage}
                            className="w-1/3 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-brandBlue p-2 my-2"
                        >
                            Show more
                        </Button>
                    </div>
                )}
            </div>
        );
    };

    return (
        <>
            <Head>
                <title>Sales Report</title>
                <meta name="description" content="FinCar"/>
            </Head>
            <Navbar/>
            <main className=" min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">

                <div className="container">
                    <div className="flex items-center justify-between">
                        <H2 className="text-brandBlue mb-30px">Sales Report</H2>
                    </div>


                    <RedirectWrap admin>
                        <div className={`flex flex-col md:gap-12 gap-8`}>
                            <div className="flex gap-2 flex-wrap h-full">
                                <div className={`flex flex-row justify-between gap-1 w-full`}>
                                    <div className={'inline-flex gap-1'}>
                                        <Input
                                            size={'lg'}
                                            type={'date'}
                                            className={'h-[52px]'}
                                            name={'start_date'}
                                            label={'From Date'}
                                            value={tempFilters.from_date}
                                            onChange={(e) => setFilterBeforeSubmit('from_date', e.target.value)}
                                        />
                                        <Input
                                            size={'lg'}
                                            type={'date'}
                                            className={'h-[52px]'}
                                            name={'end_date'}
                                            label={'To Date'}
                                            placeholder={'End date'}
                                            value={tempFilters.to_date}
                                           onChange={(e) => setFilterBeforeSubmit('to_date', e.target.value)}
                                        />
                                    </div>
                                    <div className={'inline-flex gap-1'}>
                                        <Button
                                            onClick={submitFilters}
                                            size={'sm'}
                                            title={'Search'}
                                            className="flex items-center h-fit my-0 gap-2 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue"
                                        >
                                            <SearchOutlined/>
                                            Search
                                        </Button>
                                        <Button
                                            onClick={resetAllFiltersBeforeSubmit}
                                            size={'sm'}
                                            title={'Clear'}
                                            className="flex items-center h-fit my-0 gap-2 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue"
                                        >
                                            <ClearOutlined/>
                                            Clear
                                        </Button>
                                        <Button
                                            onClick={setLastMonth}
                                            size={"sm"}
                                            title={'Last Month'}
                                            className="flex items-center h-fit my-0 gap-2 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue"
                                        >
                                            <CalendarMonthOutlined/>
                                            Last Month
                                        </Button>
                                        <ExportSalesReport query={query} />
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-20px lg:gap-30px">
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
                                        <CustomTable />
                                    )
                                }
                            </div>
                            {
                                isLoading || <Footer className="mb-40px"/>
                            }
                        </div>
                    </RedirectWrap>
                </div>
            </main>
            {/*<ModalLoading open={isLoading} close={isLoading}/>*/}
        </>
    )
}

export default SalesReport;