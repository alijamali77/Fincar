import {Button, Checkbox, Chip, Dialog, Typography} from "@material-tailwind/react";
import SortIcon from "@/components/Admin/table/SortIcon";
import Score from "@/components/Admin/Contacts/Score";
import {Close} from "@mui/icons-material";
import React, {useEffect, useMemo, useState} from "react";
import {Actions} from "@/pages/crm/lead-allocate";
import useFetchContacts from "@/src/hooks/fetchContacts";
import LoadingResults from "@/components/Common/LoadingResults";
import DataTableWithPaginationBar from "@/components/Admin/table/DataTableWithPaginationBar";
import FCStatusBadge from "@/components/Admin/FCStatusBadge";
import axios from 'axios';
import toast from 'react-hot-toast';
import {back_url} from "@/src/enviroments";

export default function AllocateFilterModal({
                                                closeModal,
                                                open,
                                                initFinanceType = '',
                                                selectedContacts,
                                                setSelectedContacts,
                                                onRefreshMainData
                                            }) {

    const [financeType, setFinanceType] = useState('')

    useEffect(() => {
        setFinanceType(initFinanceType)
    }, [initFinanceType]);

    const initialQuery = {
        page: 1,
        sort: {},
        filters: {
            allocating: 1
        }
    }

    const [query, setQuery] = useState(initialQuery)

    const submitSort = (sortingState) => {
        setQuery(prevState => ({
            ...prevState,
            sortingType: sortingState()
        }))
    };

    const setFilterBeforeSubmit = (filterValue) => {
        setFinanceType(filterValue)
    }

    useEffect(() => {
        if (financeType !== '') {
            setQuery((prevQuery) => ({
                ...prevQuery,
                filters: {
                    ...initialQuery.filters,
                    finance_type: financeType
                },
                page: 1,
            }));
        }else {
            setQuery((prevQuery) => ({
                ...prevQuery,
                filters: initialQuery.filters,
            }));
        }
    }, [financeType]);

    const {
        data,
        isLoading,
        refetch,
        isError,
        isRefetching,
    } = useFetchContacts(query);

    const [tempSelectedContacts, setTempSelectedContacts] = useState(selectedContacts);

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
            accessorKey: "enquiry_date",
            header: (header) => <div className={`inline-flex items-center justify-between gap-4`}>
                Enquiry Date
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div className={`w-[100px] whitespace-nowrap`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "name",
            header: (header) => <div className="inline-flex justify-between w-full">
                Name
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div
                className={`w-[100px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "finance_consultant",
            header: (header) => <div className="w-full">
                Consultant
                <SortIcon desc={header.column.getIsSorted()}/>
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
                <SortIcon desc={header.column.getIsSorted()}/>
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
            header: (header) => <div className="w-full">
                Delivery Date
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div
                className={`w-[50px] whitespace-break-spaces line-clamp-2 truncate`}>{info.getValue()}</div>,
        },
        {
            accessorKey: "score",
            header: (header) => <div className="w-full">
                Score
                <SortIcon desc={header.column.getIsSorted()}/>
            </div>,
            cell: (info) => <div
                className={`w-[50px] whitespace-break-spaces line-clamp-2 truncate`}>
                <Score score={info.getValue()}
                       isPinned={info.row.original.pinned}/>
            </div>,
        },
    ];

    const contacts = data?.data?.contacts || [];
    const totalPages = data?.data?.pages || 1;

    useEffect(() => {
        setTempSelectedContacts(selectedContacts)
    }, [closeModal]);

    const handleApplyFilter = () => {
        setSelectedContacts(tempSelectedContacts)
        closeModal()
    }

    const handleRemoveDuplicate = async () => {
        try {
            // Extract IDs from selected contacts
            const selectedIds = Object.keys(tempSelectedContacts).filter(id => tempSelectedContacts[id]);
            
            if (selectedIds.length === 0) {
                toast.warn('Please select records to mark as duplicate');
                return;
            }

            const token = localStorage.getItem("admin_token");
            const response = await axios.post(`${back_url}/admin/users/mark-as-duplicate`, {
                user_ids: selectedIds
            }, {
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": token ? `Bearer ${token}` : "",
                }
            });

            if (response.status === 200) {
                toast.success('Records marked as duplicate successfully');
                // Refresh the table contents
                await refetch();
                // Clear selections after successful operation
                setTempSelectedContacts({});
                // Refresh main page data
                if (onRefreshMainData) {
                    onRefreshMainData();
                }
            }
        } catch (error) {
            console.error('Error marking records as duplicate:', error);
            toast.error('Failed to mark records as duplicate');
        }
    }

    return (
        <Dialog
            size="xl"
            open={open}
            handler={closeModal}
            className={`z-50 pt-0 rounded-none bg-brandWhite shadow-light flex flex-col h-[90vh] max-h-[90vh]`}
        >
            {/* Header */}
            <div className="bg-brandBlue p-20px">
                <div className={'flex flex-row items-center justify-between'}>
                    <Typography variant={'h3'} className={'text-brandWhite'}>
                        Allocate based on filter
                    </Typography>
                    <button onClick={closeModal}>
                        <Close className={'text-white'}/>
                    </button>
                </div>
            </div>

            {/* Filter section */}
            <div className={'flex flex-col justify-between px-[20px] gap-4 py-4'}>
                <Typography variant={'h5'} className={'text-brandZinc-300 font-bold'}>Filter Finance Type</Typography>
                <div className={'flex flex-row items-center justify-start flex-wrap gap-4'}>
                    <Checkbox
                        checked={financeType === ''}
                        onClick={()=>setFilterBeforeSubmit('')}
                        containerProps={{className: `sm:w-full`}}
                        className={'checked:bg-brandBlue checked:border-brandBlue text-black font-bold'}
                        label={
                            <Typography className="text-black flex font-semibold">
                                All
                            </Typography>
                        }
                    />
                    <Checkbox
                        checked={financeType === 'Personal Finance'}
                        onChange={() => setFilterBeforeSubmit('Personal Finance')}
                        className={'checked:bg-brandBlue checked:border-brandBlue text-black font-bold'}
                        label={
                            <Typography className="text-black flex font-semibold">
                                Personal Finance
                            </Typography>
                        }
                    />
                    <Checkbox
                        disabled={true}
                        className={'checked:bg-brandBlue checked:border-brandBlue text-black font-bold'}
                        label={
                            <Typography className="text-black flex font-semibold">
                                Business Car Finance
                            </Typography>
                        }
                    />
                    <Checkbox
                        checked={financeType === 'Novated Lease'}
                        onChange={() => setFilterBeforeSubmit('Novated Lease')}
                        className={'checked:bg-brandBlue checked:border-brandBlue text-black font-bold'}
                        label={
                            <Typography className="text-black flex font-semibold">
                                Novated Lease
                            </Typography>
                        }
                    />
                    <Checkbox
                        disabled={true}
                        className={'checked:bg-brandBlue checked:border-brandBlue text-black font-bold'}
                        label={
                            <Typography className="text-black flex font-semibold">
                                Boat, Motorcycle & Equipment
                            </Typography>
                        }
                    />
                </div>
                <Typography variant={'h5'} className={'text-brandZinc-500 font-bold'}>Selected
                    Records: {Object.keys(tempSelectedContacts).length}</Typography>
            </div>

            {/* Content area with flex layout */}
            <div className="flex flex-col flex-grow overflow-hidden">
                {/* Table container with overflow */}
                <div className="flex-grow overflow-auto px-[20px]">
                    {
                        isLoading ? (
                            <div className="flex justify-center py-10">
                                <LoadingResults/>
                            </div>
                        ) : isRefetching ? (
                            <div className="flex justify-center py-10">
                                <LoadingResults/>
                            </div>
                        ) : (
                            <DataTableWithPaginationBar
                                data={contacts}
                                setQuery={setQuery}
                                columns={columns}
                                isReFetching={isRefetching}
                                currentPage={query.page}
                                totalPages={totalPages}
                                onPageChange={(page) => setQuery(prev => ({...prev, page}))}
                                selection={{
                                    setRowSelection: setTempSelectedContacts,
                                    rowSelection: tempSelectedContacts,
                                }}
                                hasPagination={true}
                            />
                        )
                    }
                </div>

                {/* Fixed footer with action button */}
                <div className="sticky bottom-0 bg-white border-t border-gray-200 px-[20px] py-4 mt-2">
                    <Actions>
                        <Button
                            onClick={handleRemoveDuplicate}
                            className={`w-full md:w-fit inline-flex justify-center items-center gap-2 text-center normal-case text-lg bg-red-500 shadow-sm rounded-md font-bold border-2 border-red-500 text-white py-3 px-9`}>
                            Remove Duplicate
                        </Button>
                        <Button
                            onClick={handleApplyFilter}
                            className={`w-full md:w-fit inline-flex justify-center items-center gap-2 text-center normal-case text-lg bg-brandBlue shadow-sm rounded-md font-bold border-2 border-brandBlue text-white py-3 px-9`}>
                            Apply Filter
                        </Button>
                    </Actions>
                </div>
            </div>
        </Dialog>
    )
}