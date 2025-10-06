import Head from "next/head";
import RedirectWrap from "@/components/Common/RedirectWrap";
import H2 from "@/components/Common/Typography/H2";
import React, {useState} from "react";
import Navbar from "@/components/Admin/Navbar/Navbar";
import {
    Input,
} from "@material-tailwind/react";
import LoadingResults from "@/components/Common/LoadingResults";
import Footer from "@/components/Admin/Footer";
import {ClearOutlined, SearchOutlined} from "@mui/icons-material";
import SortIcon from "@/components/Admin/table/SortIcon";
import Button from "@/components/Common/Button";
import withPermission from "@/src/hoc/withPermission";
import DataTableWithPaginationBar from "@/components/Admin/table/DataTableWithPaginationBar";
import useFetchPipelineReport from "@/src/hooks/fetchPipelineReport";
import {ExportPipelineReport} from "@/components/Admin/Reports/ExportPipelineReport";
import Link from "next/link";

function PipelineReport() {

    const [query, setQuery] = useState({
        page: 1,
        sort: [],
        filters: {
            from_date: '',
            to_date: ''
        }
    })

    const [localFilters, setLocalFilters] = useState({
            from_date: '',
            to_date: ''
        }
    )

    const {
        data,
        isLoading,
        refetch,
        isError,
        isRefetching,
    } = useFetchPipelineReport(query);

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

    const columns = [
        {
            accessorKey: "approval_date",
            header: (header) => <div className={`inline-flex items-center justify-between gap-4`}>
                Approval Date
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div className={`w-[150px] whitespace-nowrap`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "client_name",
            header: (header) => <div className="inline-flex justify-between w-full">
                Client Name
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <Link
                href={`/crm/contacts/${info.row.original.user_id}`}
                className={`
                text-brandBlue
                underline
                font-extrabold
                w-[100px]
                whitespace-break-spaces
                line-clamp-2
                truncate`}
            >
                {info.getValue()}
            </Link>,
        },
        {
            accessorKey: "make",
            header: (header) => <div className="w-full">
                Make
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div
                className={`w-[100px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "model",
            header: (header) => <div className="w-full">
                Model
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div
                className={`w-[100px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "fc_consultant_name",
            header: (header) => <div className="min-w-[100px] w-full">
                FC Consultant
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "est_commission",
            header: (header) => <div className="min-w-[100px] w-full">
                Est Commission
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "delivery_date",
            header: (header) => <div className="min-w-[100px] w-full">
                Delivery Date
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => info.getValue(),
        },
    ];

    const submitFilters = () => {
        setQuery((prevQuery) => ({
            ...prevQuery,
            page: 1, // reset page number when user applies filter on data
            filters: localFilters, // Use cleaned filters
        }));
    };

    const resetAllFiltersBeforeSubmit = () => {
        setQuery(prevState => ({
            ...prevState,
            filters: {
                from_date: '',
                to_date: ''
            }
        }))
        setLocalFilters({
            from_date: '',
            to_date: ''
        })
    }

    const unsettled_clients = data?.unsettled_clients || [];
    const totalPages = data?.pages || 1;

    return (
        <>
            <Head>
                <title>Pipeline Report</title>
                <meta name="description" content="FinCar"/>
            </Head>
            <Navbar/>
            <main className=" min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">

                <div className="container">
                    <div className="flex items-center justify-between">
                        <H2 className="text-brandBlue mb-30px">Pipeline Report</H2>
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
                                            value={localFilters.from_date || ""}
                                            onChange={(e) => setLocalFilters((prevState) => ({
                                                ...prevState,
                                                from_date: e.target.value
                                            }))}
                                        />
                                        <Input
                                            size={'lg'}
                                            type={'date'}
                                            className={'h-[52px]'}
                                            name={'end_date'}
                                            label={'To Date'}
                                            placeholder={'End date'}
                                            value={localFilters.to_date || ""}
                                            onChange={(e) => setLocalFilters((prevState) => ({
                                                ...prevState,
                                                to_date: e.target.value
                                            }))}
                                        />
                                    </div>
                                    <div className={'inline-flex gap-1'}>
                                        <Button
                                            onClick={submitFilters}
                                            size={'sm'}
                                            title={'Search'}
                                            className="flex items-center h-full my-0 gap-2 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue"
                                        >
                                            <SearchOutlined/>
                                            Search
                                        </Button>
                                        <Button
                                            onClick={resetAllFiltersBeforeSubmit}
                                            size={'sm'}
                                            title={'Clear'}
                                            className="flex items-center h-full my-0 gap-2 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue"
                                        >
                                            <ClearOutlined/>
                                            Clear
                                        </Button>
                                        <ExportPipelineReport query={query}/>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-20px lg:gap-30px">
                                {
                                    isLoading ? (
                                        <div className="flex justify-center">
                                            <LoadingResults/> {/* Optional: Add a loading spinner */}
                                        </div>
                                    ) : isRefetching ? (
                                        <div className="flex justify-center">
                                            <LoadingResults/>
                                        </div>
                                    ) : (
                                        <DataTableWithPaginationBar
                                            data={unsettled_clients}
                                            setQuery={setQuery}
                                            columns={columns}
                                            onSorting={submitSort}
                                            sort={query.sort}
                                            isReFetching={isRefetching}
                                            manualSorting={true}
                                            // onClick={clickOnRowEvent}
                                            // specificRowCondition={(pinned) => pinned}
                                            currentPage={query.page}
                                            totalPages={totalPages}
                                            onPageChange={(page) => setQuery(prev => ({...prev, page}))}

                                        />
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
    );
}

export default withPermission(PipelineReport, 'view all contacts');