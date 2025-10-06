import Head from "next/head";
import RedirectWrap from "@/components/Common/RedirectWrap";
import H2 from "@/components/Common/Typography/H2";
import React, {useState} from "react";
import Navbar from "@/components/Admin/Navbar/Navbar";
import FilterButton from "@/components/Common/FilterButton";
import {
    Chip,
} from "@material-tailwind/react";
import LoadingResults from "@/components/Common/LoadingResults";
import useFetchContacts from "@/src/hooks/fetchContacts";
import SearchBar from "@/components/Common/SearchBar";
import Footer from "@/components/Admin/Footer";
import { PushPinOutlined, MailOutlined } from "@mui/icons-material";
import { PinContact } from "@/components/Admin/Contact/PinContact";
import SortIcon from "@/components/Admin/table/SortIcon";
import FilterContactPanel from "@/components/Admin/Contact/FilterPanel";
import { ExportAllContacts } from "@/components/Admin/Contact/ExportAllContacts";
import { useRouter } from "next/navigation";
import Button from "@/components/Common/Button";
import Score from "@/components/Admin/Contacts/Score";
import withPermission from "@/src/hoc/withPermission";
import PermissionWrapper from "@/components/Common/PermissionWrapper";
import DataTableWithPaginationBar from "@/components/Admin/table/DataTableWithPaginationBar";
import FCStatusBadge from "@/components/Admin/FCStatusBadge";
import {queryObjectToParams} from "@/src/utils/convertQueryParam";
import ErroMessage from "@/components/Common/ErrorMessage";
import {IconButton} from "@material-tailwind/react";
import SendEmailModal from "@/components/Admin/Contact/SendEmailModal";
import RoleWrapper from "@/components/Common/RoleWrapper";

function ManageAllContacts() {

    const [query, setQuery] = useState({
        page: 1,
        search: '',
        sort: {enquiry_date: "desc"},
        filters: {}
    })

    // Store previous query state for error recovery
    const [previousQuery, setPreviousQuery] = useState({
        page: 1,
        search: '',
        sort: {enquiry_date: "desc"},
        filters: {}
    })

    // Error state management
    const [filterError, setFilterError] = useState(null)
    const [errorKey, setErrorKey] = useState(0) // Used to force re-render of error messages

    // Email modal state
    const [isEmailModalOpen, setIsEmailModalOpen] = useState(false)



    const {
        data,
        isLoading,
        refetch,
        isError,
        error,
        isRefetching,
    } = useFetchContacts(query);

    const columns = [
        {
            accessorKey: "enquiry_date",
            header: (header) => <div className={`inline-flex items-center justify-between gap-4`}>
                Enquiry Date
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => <div className={`w-[150px] whitespace-nowrap`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "name",
            header: (header) => <div className="inline-flex justify-between w-full">
                Name
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => <div className={`w-[100px] whitespace-break-spaces line-clamp-2 truncate`}>
                <span className={`${info.row.original.is_important_customer ? 'bg-yellow-200' : ''}`}>
                    {info.getValue()}
                </span>
            </div>,
        },
        {
            accessorKey: "finance_consultant",
            header: (header) => <div className="w-full">
                Consultant
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "car_make",
            header: () => <div className="w-full">Car Make</div>,
            cell: (info) => <div
                className={`w-[100px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
            enableSorting: false
        },
        {
            accessorKey: "car_model",
            header: () => <div className="w-full">Model</div>,
            cell: (info) => <div
                className={`w-[100px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
            enableSorting: false
        },
        {
            accessorKey: "state",
            header: () => <div className="w-full">State</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "work_phone",
            header: () => <div className="w-full">Work Phone</div>,
            cell: (info) => <div className={`text-brandBlue underline font-extrabold`}>{info.getValue()}</div>,
            enableSorting: false
        },
        {
            accessorKey: "fc_status",
            header: () => <div className="w-full">FC Status</div>,
            cell: (info) => <FCStatusBadge status={info.getValue()} />,
            enableSorting: false
        },
        {
            accessorKey: "follow_up_time",
            header: (header) => <div className="min-w-[100px] w-full">
                Follow Up Date
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "finance_type",
            header: () => <div className="w-full">Finance Type</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "delivery_date",
            header: (header) => <div className="min-w-[100px] w-full">
                Delivery Date
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "score",
            header: (header) => <div className="w-full">
                Score
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => <div
                className={`w-[50px] whitespace-break-spaces line-clamp-2 truncate`}>
                <Score score={info.getValue()}
                       isPinned={info.row.original.pinned} />
            </div>,
        },
        {
            id: 'pin',
            accessorKey: "id",
            header: () =>
                <div className="flex flex-row justify-center text-center">
                    <PushPinOutlined />
                </div>
            ,
            cell: (info) => {
                return <PinContact
                    isPinned={info.row.original.pinned} id={info.row.original.id}
                    reFetchData={refetch}
                />
            }
            ,
            enableSorting: false
        },
    ];

    const [searchedValue, setSearchedValue] = useState('')

    const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false)

    const [tempSort, setTempSort] = useState([
        {
            "id": "enquiry_date",
            "desc": true
        }
    ])

    // State restoration from sessionStorage
    React.useEffect(() => {
        const savedState = sessionStorage.getItem('listingState_all_contacts');
        if (savedState) {
            try {
                const parsedState = JSON.parse(savedState);
                setQuery(parsedState);
                setSearchedValue(parsedState.search || '');
                
                // Set tempSort for UI consistency
                if (parsedState.sort) {
                    const sortKey = Object.keys(parsedState.sort)[0];
                    const sortDesc = parsedState.sort[sortKey] === 'desc';
                    setTempSort([{
                        id: sortKey,
                        desc: sortDesc
                    }]);
                }
                
                // Clear the stored state after restoring
                sessionStorage.removeItem('listingState_all_contacts');
            } catch (error) {
                console.error('Error restoring listing state:', error);
                sessionStorage.removeItem('listingState_all_contacts');
            }
        }
    }, []);

    const toggleFilterPanel = () => {
        setIsFilterPanelOpen((prevState) => (!prevState));
    }

    const search = (searchedString) => {
        setSearchedValue(searchedString)
    };

    const submitSort = (sortingState) => {
        const a = {
            [sortingState()[0]['id']]: sortingState()[0]['desc'] ? 'desc' : 'asc'
        }
        setQuery((prevQuery) => ({
            ...prevQuery,
            sort: a,
        }))
        setTempSort(sortingState())
    };

    const submitFilters = (cleanedFilters) => {
        // Store the current query state as previous before applying new filters
        setPreviousQuery({...query});
        
        // Clear any existing filter errors
        setFilterError(null);
        
        // Close the filter panel
        setIsFilterPanelOpen(false);

        // Apply the new filters
        setQuery((prevQuery) => ({
            ...prevQuery,
            page: 1, // reset page number when user applies filter on data
            filters: cleanedFilters,
        }));
    };

    // Function to manually clear the error
    const clearFilterError = () => {
        setFilterError(null);
    };

    // Handle filter errors when they occur
    React.useEffect(() => {
        if (isError && error) {
            // Check if this is a validation error from filters
            if (error.response && error.response.status === 400 && error.response.data.meta?.error) {
                const validationErrors = error.response.data.data || {};
                
                // Format error messages
                const errorMessages = Object.entries(validationErrors).map(([field, messages]) => {
                    const fieldMessages = Array.isArray(messages) ? messages : [messages];
                    return `${field}: ${fieldMessages.join(', ')}`;
                });
                
                // Set the filter error - don't reset query to avoid triggering new API call
                setFilterError(errorMessages.join('; '));
                
                // Force a key change to trigger re-render of error message
                setErrorKey(prev => prev + 1);
                
                // Optionally auto-hide the error after some time
                setTimeout(() => {
                    setFilterError(null);
                }, 20000); // Hide after 20 seconds
            } else {
                // Handle other types of errors (network, server errors, etc.)
                setFilterError('An error occurred while loading contacts. Please try again.');
                
                setTimeout(() => {
                    setFilterError(null);
                }, 20000); // Hide after 20 seconds
            }
        }
    }, [isError, error]);

    // Clear error when successful data is loaded
    React.useEffect(() => {
        if (data && !isError) {
            setFilterError(null);
        }
    }, [data, isError]);

    const submitSearch = () => {
        setQuery((prevQuery) => ({
            ...prevQuery,
            page: 1, // reset page number when user performs search
            search: searchedValue,
        }))
    }

    const router = useRouter();

    const clickOnRowEvent = (id) => {
        const queryParams = queryObjectToParams({
            ...query,
            listing_ref: "all_contacts"
        });
        router.push(`/crm/contacts/${id}?${queryParams}`);
    }

    const contacts = data?.data?.contacts || [];
    const totalPages = data?.data?.pages || 1;

    return (
        <>
            <Head>
                <title>All Contacts</title>
                <meta name="description" content="FinCar" />
            </Head>
            <Navbar />
            <main className=" min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">

                <div className="container">
                    <div className="flex items-center justify-between">
                        <H2 className="text-brandBlue mb-30px">All Contacts</H2>
                        <PermissionWrapper permission={'create contacts'}>
                            <Button className="text-white bg-brandBlue w-max min-w-[200px]" onClick={()=>{router.push('/crm/contacts/create?redirect_url=/crm/contacts')}}>
                                Add Contact
                            </Button>
                        </PermissionWrapper>
                    </div>

                    <RedirectWrap admin>
                        <div className={`flex flex-col md:gap-12 gap-8`}>
                            {/* Display filter error message */}
                            {filterError && (
                                <div key={errorKey} className="bg-red-50 border border-red-200 rounded-md p-3 mb-4">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0">
                                                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                            <div className="ml-3">
                                                <h3 className="text-sm font-medium text-red-800">Filter Validation Error</h3>
                                                <div className="mt-2 text-sm text-red-700">
                                                    <ErroMessage>{filterError}</ErroMessage>
                                                </div>
                                                <p className="mt-1 text-xs text-red-600">
                                                    Please correct the filter values and try again.
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={clearFilterError}
                                            className="flex-shrink-0 ml-3 text-red-400 hover:text-red-600"
                                            aria-label="Dismiss error"
                                        >
                                            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="flex gap-2 flex-wrap h-full">
                                <SearchBar
                                    placeholder={`Search for name, phone number, email`}
                                    onChange={search}
                                    search={submitSearch}
                                    searchedValue={searchedValue}
                                />
                                <div className="flex items-center gap-2 relative">
                                    {/* Filter Button with Dropdown */}
                                    <div className="relative">
                                        <FilterButton
                                            filtersNumber={Object.keys(query.filters).length}
                                            onClick={toggleFilterPanel}
                                        >
                                            Filter
                                        </FilterButton>
                                        <div
                                            className="absolute z-50 top-full end-0 mt-2 bg-white shadow-md rounded-md border border-gray-200 w-full md:w-[500px]">
                                            <FilterContactPanel
                                                isOpen={isFilterPanelOpen}
                                                filters={query.filters}
                                                submitCallback={submitFilters}
                                                setIsOpen={setIsFilterPanelOpen}
                                            />
                                        </div>
                                    </div>
                                    <ExportAllContacts query={query} />
                                    <RoleWrapper role="super-admin">
                                        <IconButton
                                            onClick={() => {
                                                setIsEmailModalOpen(true);
                                            }}
                                            variant={'text'}
                                            size={'lg'}
                                            title={'Send Email'}
                                            className="flex items-center max-h-full h-full my-0 gap-2 w-20 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue p-2"
                                        >
                                            <MailOutlined />
                                        </IconButton>
                                    </RoleWrapper>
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
                                            data={contacts}
                                            setQuery={setQuery}
                                            columns={columns}
                                            onSorting={submitSort}
                                            sort={tempSort} // Controlled sorting state
                                            isReFetching={isRefetching}
                                            manualSorting={true}
                                            onClick={clickOnRowEvent}
                                            specificRowCondition={(pinned) => pinned}
                                            currentPage={query.page}
                                            totalPages={totalPages}
                                            onPageChange={(page) => setQuery(prev => ({...prev, page}))}

                                        />
                                    )
                                }
                            </div>
                            {
                                isLoading || <Footer className="mb-40px" />
                            }
                        </div>
                    </RedirectWrap>
                </div>
            </main>
            {/*<ModalLoading open={isLoading} close={isLoading}/>*/}
            
            {/* Email Modal */}
            <SendEmailModal 
                open={isEmailModalOpen}
                closeModal={() => setIsEmailModalOpen(false)}
                callback={() => {
                    // Optional: Add any callback functionality after email is sent
                    console.log('Email sent successfully');
                }}
            />
        </>
    );
}

export default withPermission(ManageAllContacts, 'view all contacts');