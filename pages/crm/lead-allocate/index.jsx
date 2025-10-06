import DataTable from "@/components/Admin/table/DataTable";
import SortIcon from "@/components/Admin/table/SortIcon";
import {Button, Checkbox, Typography} from "@material-tailwind/react";
import React, {useEffect, useState} from "react";
import Head from "next/head";
import Navbar from "@/components/Admin/Navbar/Navbar";
import H2 from "@/components/Common/Typography/H2";
import RedirectWrap from "@/components/Common/RedirectWrap";
import {GroupAddOutlined} from "@mui/icons-material";
import Footer from "@/components/Admin/Footer";
import AllocateFilterModal from "@/components/Admin/Lead/Allocate/AllocateFilterModal";
import axios from "axios";
import {back_url} from "@/src/enviroments";
import useFetchConsultants from "@/src/hooks/usefetchConsultants";
import LoadingResults from "@/components/Common/LoadingResults";
import useAllocateLeads from "@/src/hooks/useAllocateLeads";
import withPermission from "@/src/hoc/withPermission";
import WorkLoadModal from "@/components/Admin/Lead/Allocate/WorkLoadModal";
import {
    useFetchAssignedContacts,
    useFetchNotYetCalledDetails,
    useFetchWorkLoadDetails
} from "@/src/hooks/useFetchWorkLoadDetails";
import usefetchConsultantsStats from "@/src/hooks/usefetchConsultantsStats";

function LeadAllocate() {

    const [totalAllocatedLeads, setTotalAllocatedLeads] = useState(0);

    const [fetchStats, setFetchStats] = useState(true);

    const modalTypes = {
        assignedContacts : {
            title: "Assigned Contacts",
            api: useFetchAssignedContacts
        },
        workLoad : {
            title: "Current Work Load Details",
            api: useFetchWorkLoadDetails
        },
        notYetCalled : {
            title: "Not Yet Called Details",
            api: useFetchNotYetCalledDetails
        },
    }

    const [modalInfo, setModalInfo] = useState(null);

    const [selectedConsultantId, setSelectedConsultantId] = useState(null);

    const [stats, setStats] = useState({
        "unassigned_users_count": '',
        "unassigned_novated_lease_contacts_count": '',
        "unassigned_personal_finance_contacts_count": '',
        "unassigned_sold_contacts_count": ''
    });

    useEffect(() => {
        if (fetchStats) {
            const token = localStorage.getItem("admin_token");
            const headers = {
                "content-type": "application/json",
                accept: "application/json",
                authorization: token ? `Bearer ${token}` : "",
            };

            axios.get(`${back_url}/admin/get-finance-types-count`, {
                headers: headers
            })
                .then(({data}) => {
                    if (!data.meta.error) {
                        setStats(data.data)
                        setFetchStats(false)
                    } else {

                    }
                });
        }
    }, [fetchStats])

    const [query, setQuery] = useState({
        sortingType: []
    });

    const submitSort = (sortingState) => {
        setQuery(prevState => ({
            ...prevState,
            sortingType: sortingState()
        }))
    };

    const {
        data,
        isLoading,
        refetch,
        isFetchingNextPage,
        isRefetching
    } = usefetchConsultantsStats(query);

    const handleInputChange = React.useCallback((id, value) => {
        setLeadAllocations((prev) => ({
            ...prev,
            [id]: Math.max(0, parseInt(value) || 0), // Ensure only valid numbers
        }));
    }, []);

    const LeadsInputCell = React.memo(({id, value, onChange}) => {
        return (
            <input
                key={id}
                type="number"
                value={value}
                onChange={(e) => onChange(id, e.target.value)}
                className={
                    "h-50px border-2 font-bold border-brandBlue px-4 ps-4 rounded-lg w-[100px] text-brandZinc-500"
                }
            />
        );
    });

    const columns = [
        {
            id: 'select-col',
            header: ({table}) => (
                <Checkbox
                    className={'checked:bg-brandBlue'}
                    checked={table.getIsAllRowsSelected()}
                    indeterminate={table.getIsSomeRowsSelected()}
                    onChange={table.getToggleAllRowsSelectedHandler()}
                />
            ),
            cell: ({row}) => (
                <Checkbox
                    className={'checked:bg-brandBlue'}
                    checked={row.getIsSelected()}
                    disabled={!row.getCanSelect()}
                    onChange={row.getToggleSelectedHandler()}
                />
            ),
        },
        {
            accessorKey: "name",
            header: (header) => <div className="inline-flex justify-between w-full">
                Name
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) =>
                <div className="flex justify-between items-center w-full">
                    <button
                        onClick={() => {
                            setSelectedConsultantId(info.row.original.id);
                            setModalInfo(modalTypes.assignedContacts);
                        }}
                        className={`text-left whitespace-break-spaces line-clamp-2 truncate font-extrabold underline text-brandBlue hover:text-brandBlue-600 cursor-pointer`}
                    >
                        {info.getValue()}
                    </button>
                    {info.row.original.last_active_ago && (
                        <span className="text-black text-xs font-bold">
                            {info.row.original.last_active_ago}
                        </span>
                    )}
                </div>
        },
        {
            accessorKey: "today",
            header: (header) => <div className="inline-flex justify-between w-full">
                Today
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div
                className={`w-[50px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "24_hrs",
            header: (header) => <div className="w-full">
                24_hrs
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div
                className={`w-[50px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "this_week",
            header: (header) => <div className="w-full">
                This week
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div
                className={`w-[70px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "last_30",
            header: (header) => <div className="w-full">
                Last 30
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div
                className={`w-[70px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "this_month",
            header: (header) => <div className="w-full">
                This month
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div
                className={`w-[70px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "current_work_load",
            header: () => <div className="w-full">
                Curr. Work<br/>Load
            </div>,
            cell: (info) => (
                <button
                    onClick={() => {
                        setSelectedConsultantId(info.row.original.id);
                        setModalInfo(modalTypes.workLoad);
                    }}
                    className={`w-[70px] h-full whitespace-break-spaces line-clamp-2 truncate font-extrabold underline text-brandBlue hover:text-brandBlue-600 cursor-pointer`}
                >
                    {info.getValue()}
                </button>
            ),
            enableSorting: false
        },
        {
            accessorKey: "diarised",
            header: (header) => <div className="w-full">
                Diarised%
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div
                className={`w-[50px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "not_yet_called",
            header: (header) => <div className="w-full">
                Not Yet Called
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) =>
                <button
                    onClick={() => {
                        setSelectedConsultantId(info.row.original.id);
                        setModalInfo(modalTypes.notYetCalled);
                    }}
                    className={`w-[70px] h-full whitespace-break-spaces line-clamp-2 truncate font-extrabold underline text-brandBlue hover:text-brandBlue-600 cursor-pointer`}
                >
                    {info.getValue()}
                </button>,
            enableSorting: false
        },
        {
            accessorKey: "leads",
            header: () => <div className="w-full">Leads</div>,
            cell: ({row}) => {
                const id = row.original.id;
                const value = leadAllocations[id] || 0;
                return (
                    <LeadsInputCell
                        key={id}
                        id={id}
                        value={value}
                        onChange={handleInputChange}
                    />
                );
            },
            enableSorting: false,
        },
    ];

    const [rowSelection, setRowSelection] = useState({})

    const [leadAllocations, setLeadAllocations] = useState({});

    const [filteredContacts, setFilteredContacts] = useState({});

    const allocateMutation = useAllocateLeads(leadAllocations)

    const handleEvenlyDistribute = () => {
        const selectedConsultants = Object.keys(rowSelection).filter((id) => rowSelection[id]); // Get selected consultants
        const totalUnassigned = Object.keys(filteredContacts).length > 0 ? Object.keys(filteredContacts).length : stats.unassigned_users_count;
        const sortedConsultants = selectedConsultants.sort((a, b) => {
            const consultantA = data.find((consultant) => consultant.id === Number(a));
            const consultantB = data.find((consultant) => consultant.id === Number(b));
            return consultantA.not_yet_called - consultantB.not_yet_called;
        });

        const allocation = Math.floor(totalUnassigned / sortedConsultants.length);
        const remainder = totalUnassigned % sortedConsultants.length;

        const newLeadAllocations = {}; // Initialize a new object for all consultants

        // Set leads for all consultants, resetting unchecked ones to 0
        data.forEach((consultant) => {
            if (selectedConsultants.includes(String(consultant.id))) {
                const index = sortedConsultants.indexOf(String(consultant.id));
                newLeadAllocations[consultant.id] =
                    allocation + (index < remainder ? 1 : 0); // Distribute leads
            } else {
                newLeadAllocations[consultant.id] = 0; // Reset unchecked consultants
            }
        });

        setLeadAllocations(newLeadAllocations); // Update state
    };

    useEffect(() => {
        // Calculate the total of all allocated leads
        const total = Object.values(leadAllocations).reduce((sum, val) => sum + val, 0);
        setTotalAllocatedLeads(total);
    }, [leadAllocations]);

    const handleAllocate = () => {
        allocateMutation.mutate({leadAllocations, contacts: filteredContacts}, {
            onSuccess: (data => {
                setFetchStats(true)
                setLeadAllocations({})
                setTotalAllocatedLeads(0)
                setRowSelection({})
                setFilteredContacts({})
                refetch()
                alert(data.data.message)
            }),
            onError: (error) => {
                console.log(error);
            }
        })
    };

    const [isAllocateFilterModalOpen, setIsAllocateFilterModalOpen] = useState(false)

    const [allocateFilterFinanceType, setAllocateFilterFinanceType] = useState('')

    const handleRefreshMainData = () => {
        setFetchStats(true); // Refetch finance types count
        refetch(); // Refetch consultants stats
    };

    function Stat({number, title, typeValue}) {
        return (
            <div className={'w-full flex flex-row gap-5 items-center bg-brandGray-50 p-5'}>
                <div
                    className={'underline text-brandBlue font-bold text-3xl cursor-pointer'}
                    onClick={() => {
                        setAllocateFilterFinanceType(typeValue)
                        setIsAllocateFilterModalOpen(true)
                    }}
                >{number}</div>
                <p className={'font-bold text-brandZinc-500'}>{title}</p>
            </div>
        )
    }

    function Stats({children}) {
        return (
            <div className={'flex flex-row gap-5 justify-between md:flex-nowrap flex-wrap'}>
                {children}
            </div>
        )
    }

    return (
        <>
            <Head>
                <title>Lead Allocation</title>
                <meta name="description" content="FinCar"/>
            </Head>
            <Navbar/>
            <main className="min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">
                <div className="container flex flex-col h-full">
                    <H2 className="text-brandBlue mb-30px">Lead Allocation</H2>
                    <RedirectWrap admin>
                        <div className="flex flex-col gap-10 h-full relative">
                            <Stats>
                                <Stat
                                    number={stats.unassigned_users_count}
                                    title={'Unassigned Contact'}
                                    typeValue={''}
                                />
                                <Stat
                                    number={stats.unassigned_novated_lease_contacts_count}
                                    title={'Novated Lease'}
                                    typeValue={'Novated Lease'}
                                />
                                <Stat
                                    number={stats.unassigned_personal_finance_contacts_count}
                                    title={'Personal Finance'}
                                    typeValue={'Personal Finance'}
                                />
                                <Stat
                                    number={stats.unassigned_sold_contacts_count}
                                    title={'Sold'}
                                    typeValue={'Sold'}
                                />
                            </Stats>

                            {/* Table container with overflow */}
                            <div className="flex-grow overflow-auto mb-24">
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
                                            data={data}
                                            columns={columns}
                                            manualSorting={true}
                                            sort={query.sortingType}
                                            onSorting={submitSort}
                                            hasPagination={false}
                                            selection={{
                                                rowSelection,
                                                setRowSelection
                                            }}
                                            specificRowKey={'not_yet_called'}
                                            specificRowCondition={(field) => field === 0}
                                            specificRowClass={'bg-[#FFDAD7]'}
                                        />
                                    )
                                }
                            </div>

                            {/* Fixed action bar at bottom */}
                            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-4 z-10">
                                <div className="container">
                                    <Actions>
                                        <div className={`flex flex-row items-center gap-2`}>
                                            <Button
                                                onClick={() => setIsAllocateFilterModalOpen(true)}
                                                className={`text-center normal-case text-base bg-white shadow-sm rounded-md font-bold border-2 border-brandBlue text-brandBlue py-3 px-9`}>
                                                Allocate based on filter
                                            </Button>
                                            {
                                                Object.keys(filteredContacts).length > 0 &&
                                                <Typography variant={'lead'} className={'text-brandBrown'}>
                                                    <b>{Object.keys(filteredContacts).length} Enquiries</b> to allocate
                                                </Typography>
                                            }
                                        </div>
                                        <div className={`flex flex-row gap-2`}>
                                            <Button
                                                onClick={handleEvenlyDistribute}
                                                disabled={Object.keys(rowSelection).length === 0}
                                                className={`text-center normal-case text-lg bg-white shadow-sm rounded-md font-bold border-2 border-brandBlue text-brandBlue py-3 px-9`}>
                                                Evenly Distribute
                                            </Button>
                                            <Button
                                                onClick={handleAllocate}
                                                disabled={totalAllocatedLeads <= 0 || stats.unassigned_users_count < totalAllocatedLeads || (Object.keys(filteredContacts).length !== 0 && Object.keys(filteredContacts).length < totalAllocatedLeads)}
                                                className={`inline-flex items-center gap-2 text-center normal-case text-lg bg-brandBlue shadow-sm rounded-md font-bold border-2 border-brandBlue text-white py-3 px-9`}>
                                                <GroupAddOutlined/>
                                                Allocate
                                            </Button>
                                        </div>
                                    </Actions>
                                </div>
                            </div>
                        </div>
                        {
                            isAllocateFilterModalOpen &&
                            <AllocateFilterModal
                                open={isAllocateFilterModalOpen}
                                closeModal={() => {
                                    setIsAllocateFilterModalOpen(false)
                                    setAllocateFilterFinanceType('')
                                }}
                                initFinanceType={allocateFilterFinanceType}
                                selectedContacts={filteredContacts}
                                setSelectedContacts={setFilteredContacts}
                                onRefreshMainData={handleRefreshMainData}
                            />
                        }
                        {
                            modalInfo &&
                            <WorkLoadModal
                                modalInfo={modalInfo}
                                isOpen={modalInfo !== null}
                                onClose={() => {
                                    setModalInfo(null);
                                    setSelectedConsultantId(null);
                                }}
                                consultantId={selectedConsultantId}
                            />
                        }
                    </RedirectWrap>
                </div>
            </main>
            <Footer className="mb-40px"/>
        </>
    )
}

export default withPermission(LeadAllocate, 'lead allocation');

export function Actions({children}) {
    return (
        <div className={'flex flex-row gap-5 justify-between flex-wrap'}>
            {children}
        </div>
    )
}