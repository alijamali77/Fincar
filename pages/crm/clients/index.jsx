import withPermission from "@/src/hoc/withPermission";
import useAllClients from "@/src/hooks/useAllClients";
import React, {useState} from "react";
import Head from "next/head";
import Navbar from "@/components/Admin/Navbar/Navbar";
import H2 from "@/components/Common/Typography/H2";
import RedirectWrap from "@/components/Common/RedirectWrap";
import LoadingResults from "@/components/Common/LoadingResults";
import Footer from "@/components/Admin/Footer";
import ClientFilters from "@/components/Admin/Client/ClientFilters";
import ExportAllClients from "@/components/Admin/Client/ExportAllClients";
import SortIcon from "@/components/Admin/table/SortIcon";
import Link from "next/link";
import DataTableWithPaginationBar from "@/components/Admin/table/DataTableWithPaginationBar";
import LeadFinanceFilterPanel from "@/components/Admin/Lead/LeadFinanceFilterPanel";
import ClientFilterButton from "@/components/Common/ClientsFilterButton";
import {queryObjectToParams} from "@/src/utils/convertQueryParam";

function ManageAllClients() {
    const [query, setQuery] = useState({
        page: 1,
        sort: [
            {
                "id": "approval_date",
                "desc": true
            }
        ],
        filters: {}
    })

    let [userDetailsQuery, detailsSetQuery] = useState({
        page: 1,
        sort:{approval_date: "desc"},
        filters: {}
    })

    const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false)

    // State restoration from sessionStorage
    React.useEffect(() => {
        const savedState = sessionStorage.getItem('listingState_all_clients');
        if (savedState) {
            try {
                const parsedState = JSON.parse(savedState);
                // Restore main query state
                setQuery({
                    ...parsedState,
                    sort: parsedState.sort ? [
                        {
                            id: Object.keys(parsedState.sort)[0],
                            desc: parsedState.sort[Object.keys(parsedState.sort)[0]] === 'desc'
                        }
                    ] : [{ id: "approval_date", desc: true }]
                });
                // Restore userDetailsQuery state 
                detailsSetQuery(parsedState);
                
                // Clear the stored state after restoring
                sessionStorage.removeItem('listingState_all_clients');
            } catch (error) {
                console.error('Error restoring listing state:', error);
                sessionStorage.removeItem('listingState_all_clients');
            }
        }
    }, []);

    const toggleFilterPanel = () => {
        setIsFilterPanelOpen((prevState) => (!prevState));
    }

    const submitSort = (sortingState) => {
        setQuery((prevState) => {
            const currentSort = prevState.sort[0];
            const newSort = sortingState();

            // Check if the same column is clicked
            if (currentSort && currentSort.id === newSort[0].id) {
                // Toggle the sort direction
                newSort[0].desc = !currentSort.desc;
            }

            const a = {
                [sortingState()[0]['id']]: sortingState()[0]['desc'] ? 'desc' : 'asc'
            }
            detailsSetQuery((prevQuery) => ({
                ...prevQuery,
                sort: a,
            }))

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
    } = useAllClients(query);

    const columns = [
        {
            accessorKey: "client_name",
            header: (header) => <div className="inline-flex justify-between w-full">
                Client Name
            </div>,
            cell: (info) => {
                const queryParams = queryObjectToParams({
                    ...userDetailsQuery,
                    listing_ref: "all_clients"
                });
                return (
                    <Link
                        href={`/crm/contacts/${info.row.original.client_id}?${queryParams}`}
                        className={`w-[200px]h-full whitespace-break-spaces line-clamp-2 truncate font-extrabold underline text-brandBlue hover:text-brandBlue-600 cursor-pointer`}
                    >
                        <span className={`${info.row.original.is_important_customer ? 'bg-yellow-200' : ''}`}>
                            {info.getValue()}
                        </span>
                    </Link>
                )
            },
            enableSorting: false
        },
        {
            accessorKey: "consultant_name",
            header: () => <div className="w-full">Consultant</div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "make",
            header: () => <div className="w-full">Make</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "model",
            header: () => <div className="w-full">Model</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "delivery_date",
            header: (header) => <div className={`inline-flex items-center justify-between gap-4`}>
                Delivery<br/>Date
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "financier",
            header: () => <div className="w-full">Financier</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "approval_date",
            header: (header) => <div className={`inline-flex items-center justify-between gap-4`}>
                Approval<br/>Date
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "estimated_commission",
            header: () => <div className="w-full">Es.<br/>Commission</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "settlement_date",
            header: (header) => <div className={`inline-flex items-center justify-between gap-4`}>
                Settlement<br/>Date
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "total_deal_commission",
            header: () => <div className="w-full">Total Deal<br/>Commission</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "amount_financed",
            header: () => <div className="w-full">Amount<br/>Financed</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
    ];

    const setFilters = (newFilters) => {
        setIsFilterPanelOpen(false);
        setQuery((prevState => ({
            ...prevState,
            filters: newFilters,
            page: 1
        })))
    }

    const clients = data?.data || [];
    const totalPages = data?.meta?.last_page || 1;

    return (
        <>
            <Head>
                <title>All Clients</title>
                <meta name="description" content="FinCar"/>
            </Head>
            <Navbar/>
            <main className=" min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">

                <div className="container">
                    <div className="flex items-center justify-between">
                        <H2 className="text-brandBlue mb-30px">All Clients</H2>
                    </div>


                    <RedirectWrap admin>
                        <div className={`flex flex-col md:gap-12 gap-8`}>
                            <div className="flex gap-2 flex-wrap h-full">
                                <ClientFilters
                                    query={query}
                                    applyFilters={setFilters}
                                >
                                    <ExportAllClients query={query}/>
                                    <ClientFilterButton
                                        filtersNumber={Object.keys(query.filters).length}
                                        onClick={toggleFilterPanel}
                                    >
                                        Filter
                                    </ClientFilterButton>
                                    <div
                                        className="absolute z-50 top-full end-0 mt-2 bg-white shadow-md rounded-md border border-gray-200">
                                        <LeadFinanceFilterPanel
                                            isOpen={isFilterPanelOpen}
                                            setIsOpen={setIsFilterPanelOpen}
                                            submitCallback={setFilters}
                                            filters={query.filters}
                                        />
                                    </div>
                                </ClientFilters>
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
                                            data={clients}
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
                            {
                                isLoading || <Footer className="mb-40px"/>
                            }
                        </div>
                    </RedirectWrap>
                </div>
            </main>
        </>
    );
}

export default withPermission(ManageAllClients, 'view all clients');