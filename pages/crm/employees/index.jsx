import Head from "next/head";
import RedirectWrap from "@/components/Common/RedirectWrap";
import H2 from "@/components/Common/Typography/H2";
import React, {useEffect, useMemo, useState} from "react";
import Navbar from "@/components/Admin/Navbar/Navbar";
import DataTable from "@/components/Admin/table/DataTable";
import LoadingResults from "@/components/Common/LoadingResults";
import SearchBar from "@/components/Common/SearchBar";
import Footer from "@/components/Admin/Footer";
import SortIcon from "@/components/Admin/table/SortIcon";
import { useRouter } from "next/navigation";
import Button from "@/components/Common/Button";
import useFetchConsultants from "@/src/hooks/usefetchConsultants";
import useFetchEmployees from "@/src/hooks/useFetchEmployees";
import {Chip} from "@material-tailwind/react";
import Score from "@/components/Admin/Contacts/Score";
import {PushPinOutlined} from "@mui/icons-material";
import {PinContact} from "@/components/Admin/Contact/PinContact";
import withPermission from "@/src/hoc/withPermission";

function Employees() {

    const [query, setQuery] = useState({
        page: 1,
        search: '',
        sort: [],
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
    } = useFetchEmployees(query);

    const columns = [
        {
            accessorKey: "first_name",
            header: (header) => <div className={`inline-flex items-center justify-between gap-4`}>
                First Name
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => <div className={`w-[150px] whitespace-nowrap`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "last_name",
            header: (header) => <div className="inline-flex justify-between w-full">
                Last Name
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => <div className={`w-[100px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "email",
            header: (header) => <div className="w-full">
                Email
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "mobile_number",
            header: () => <div className="w-full">Mobile Number</div>,
            cell: (info) => info.getValue(),
            enableSorting: false
        },
        {
            accessorKey: "role",
            header: () => <div className="w-full">Role</div>,
            cell: (info) => info.getValue(),
        },
        {
            accessorKey: "active",
            header: () => <div className="w-full">Status</div>,
            cell: (info) => <Chip
                variant="ghost"
                color={info.getValue() === 1 ? 'green' : 'red'}
                size="sm"
                className={`inline-flex rounded-xl normal-case font-medium text-sm`}
                value={<span>{info.getValue() === 1 ? 'Active' : 'Inactive'}</span>}
            />,
        },
        {
            accessorKey: "last_login",
            header: (header) => <div className="w-full">
                Last Login
                <SortIcon desc={header.column.getIsSorted()} />
            </div>,
            cell: (info) => info.getValue(),
        },
    ];

    const [searchedValue, setSearchedValue] = useState('')

    const search = (searchedString) => {
        setSearchedValue(searchedString)
    };

    const submitSearch = () => {
        setQuery((prevQuery) => ({
            ...prevQuery,
            search: searchedValue,
        }))
    }

    const [tempSort, setTempSort] = useState([
        {
            id: "last_login",
            desc: true
        }
    ])

    useEffect(() => {
        const a = {
            [tempSort[0]['id']]: tempSort[0]['desc'] ? 'desc' : 'asc'
        }
        setQuery((prevQuery) => ({
            ...prevQuery,
            sort: a,
        }))
    }, [tempSort]);

    const submitSort = (sortingState) => {
        setTempSort(sortingState())
    };

    const router = useRouter();

    const clickOnRowEvent = (id) => {
        router.push(`/crm/employees/${id}`);
    }

    const memoizedData = useMemo(() => (data ? data.pages.flatMap(page => page.data.employees) : []), [data]);

    return (
        <>
            <Head>
                <title>Manage Employees</title>
                <meta name="description" content="FinCar" />
            </Head>
            <Navbar />
            <main className=" min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">

                <div className="container">
                    <div className="flex items-center justify-between">
                        <H2 className="text-brandBlue mb-30px">Manage Employees</H2>
                        <Button className="text-white bg-brandBlue w-max min-w-[200px]" onClick={()=>{router.push('/crm/employees/create')}}>
                            Add Employee
                        </Button>
                    </div>


                    <RedirectWrap admin>
                        <div className={`flex flex-col md:gap-12 gap-8`}>
                            <div className="flex gap-2 flex-wrap h-full">
                                <SearchBar
                                    placeholder={`Search for name, phone number, email`}
                                    onChange={search}
                                    search={submitSearch}
                                    searchedValue={searchedValue}
                                />
                            </div>

                            <div className="flex flex-col gap-20px lg:gap-30px">
                                {
                                    isLoading ? (
                                        <div className="flex justify-center">
                                            <LoadingResults/> {/* Optional: Add a loading spinner */}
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
                                            onSorting={submitSort}
                                            sort={tempSort} // Controlled sorting state
                                            nextPageCallback={fetchNextPage}
                                            isFetchingNextPage={isFetchingNextPage}
                                            isReFetching={isRefetching}
                                            manualSorting={true}
                                            onClick={clickOnRowEvent}
                                            specificRowCondition={(pinned) => pinned}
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
        </>
    );
}
export default withPermission(Employees, 'manage employees')