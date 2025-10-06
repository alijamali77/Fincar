import {
    CallOutlined,
    InventorySharp,
    MailOutline,
    ArrowBackIos,
    ArrowForwardIos,
    Clear
} from "@mui/icons-material";
import React, { useEffect, useMemo, useState } from "react";
import {Button, IconButton, Tooltip, Dialog} from "@material-tailwind/react";
import useFetchCustomer from "@/src/hooks/useViewCustomer";
import { useRouter } from "next/router";
import ModalLoading from "@/components/Common/ModalLoading";
import ScheduleCallModal from "@/components/Admin/Contact/ScheduleCallModal";
import Activities from "@/components/Admin/Contact/Activities/Activities";
import EditCustomerForm from "@/components/Admin/Contacts/EditCustomerForm";
import UpdateActivityModal from "@/components/Admin/Contact/UpdateActivityModal";
import useContactActivities from "@/src/hooks/useContactActivities";
import EditQuoteForm from "@/components/Admin/Contacts/EditQuoteForm";
import AddQuoteForContactModal from "@/components/Admin/Contact/AddQuoteForContactModal";
import QuoteDetailsCard from "@/components/Admin/Contacts/quote/QuoteDetailsCard";
import SendSMSModal from "@/components/Admin/Contact/SendSMSModal";
import ContactDetailsCard from "@/components/Admin/Contacts/ContactDetailsCard";
import {useQueryClient} from "react-query";
import {useSearchParams} from "next/navigation";
import {paramsToQueryObject, queryObjectToParams} from "@/src/utils/convertQueryParam";
import axios from "axios";
import {back_url} from "@/src/enviroments";
import toast from "react-hot-toast";

export default function DetailsTab(props) {
    const [isEditingCustomer, setIsEditingCustomer] = useState(false)
    const [isScheduleCallModalOpen, setIsScheduleCallModalOpen] = useState(false)
    const [isSendSMSModalOpen, setIsSendSMSModalOpen] = useState(false)
    const [isAddQuoteModalOpen, setIsAddQuoteModalOpen] = useState(false)
    const [isUpdateActivityModalOpen, setIsUpdateActivityModalOpen] = useState(false)
    const [isClearingFollowUp, setIsClearingFollowUp] = useState(false)
    const [isClearFollowUpModalOpen, setIsClearFollowUpModalOpen] = useState(false)
    const [userNavigationIds, setUserNavigationIds] = useState({})

    const [id, setId] = useState(null);

    const router = useRouter()

    const searchParams = useSearchParams();
    const queryString = searchParams.toString();

    // Convert back to query object
    const queryObj = paramsToQueryObject(queryString);

    // Now you can use queryObj which has the same structure as your original query object
    console.log(queryObj); // Will have page, search, sort, and filters properties

    const {
        data,
        isFetching,
        refetch,
        error,
        isLoading
    } = useFetchCustomer({
        customer_id: id,
        listQuery: queryObj,
    });

    const query = useQueryClient()

    const [tempSort, setTempSort] = useState([
        {
            "id": "date",
            "desc": true
        }
    ])

    const [activityQuery, setActivityQuery] = useState({
        id: id,
        page: 1,
        sort: tempSort,
    })

    const activitiesQueryHook = useContactActivities(activityQuery);

    useEffect(() => {
        setId(router.query.id);
        setActivityQuery(prevState => ({
            ...prevState,
            id: router.query.id
        }))
    }, [router.query.id]);

    useEffect(() => {
        if (error) {
            router.push("/crm/contacts");
        }
    }, [error]);

    useEffect(() => {
        if (data?.user_navigation_ids)
            setUserNavigationIds(data?.user_navigation_ids)
    }, [data?.user_navigation_ids])

    const customer = useMemo(() => {
        if (data)
            return {
                first_name: data.contact.first_name,
                last_name: data.contact.last_name,
                email: data.contact.email,
                phone: data.contact.work_phone,
                post_code: data.contact.post_code,
                state: data.contact.state,
                follow_up_date: data.contact.follow_up_time,
                referer: data.contact.referral_source,
                fc_status: data.contact.fc_status,
                consultant: data.contact.finance_consultant,
                delivery_date: data.contact.delivery_date,
                assign_writer_role: data.contact.is_content_writer,
                is_important_customer: data.contact.is_important_customer,
                id: data.contact.id
            }
    }, [data]);

    const quotes = useMemo(() => {
        if (data)
            return data.queries
        return []
    }, [data])


    const submitSort = (sortingState) => {
        setTempSort(sortingState())
    };

    useEffect(() => {
        const a = {
            [tempSort[0]['id']]: tempSort[0]['desc'] ? 'desc' : 'asc'
        }
        setActivityQuery((prevQuery) => ({
            ...prevQuery,
            sort: a,
        }))
    }, [tempSort]);

    const [editingItemId, setEditingItemId] = useState(null);

    const handlePreviousContact = () => {
        if (userNavigationIds && userNavigationIds.previous_user_id) {
            router.push(`/crm/contacts/${userNavigationIds.previous_user_id}?${queryString}`);
        }
    };

    const handleNextContact = () => {
        if (userNavigationIds && userNavigationIds.next_user_id) {
            router.push(`/crm/contacts/${userNavigationIds.next_user_id}?${queryString}`);
        }
    };

    const handleClearFollowUpDate = async () => {
        setIsClearingFollowUp(true);
        try {
            const token = localStorage.getItem("admin_token");
            const headers = {
                "content-type": "application/json",
                accept: "application/json",
                authorization: token ? `Bearer ${token}` : "",
            };

            const response = await axios.post(`${back_url}/admin/clear-scheduled-calls`, {
                user_id: id
            }, {
                headers: headers,
            });

            toast.success("Follow up date cleared successfully");
            refetch();
            activitiesQueryHook.refetch();
            setIsClearFollowUpModalOpen(false);
        } catch (error) {
            console.error("Error clearing follow up date:", error);
            if (error.response?.data?.error) {
                toast.error(error.response.data.error);
            } else {
                toast.error("Failed to clear follow up date");
            }
        } finally {
            setIsClearingFollowUp(false);
        }
    };

    return (
        <>
            {/* Navigation buttons */}
            <div className="flex justify-between items-center mb-4">
                <Tooltip content="Previous Contact">
                    <IconButton
                        variant="outlined"
                        color="blue-gray"
                        className={`rounded-full ${!userNavigationIds?.previous_user_id ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={handlePreviousContact}
                        disabled={!userNavigationIds?.previous_user_id}
                    >
                        <ArrowForwardIos className="h-4 w-4 rotate-180" />
                    </IconButton>
                </Tooltip>

                <Tooltip content="Next Contact">
                    <IconButton
                        variant="outlined"
                        color="blue-gray"
                        className={`rounded-full ${!userNavigationIds?.next_user_id ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={handleNextContact}
                        disabled={!userNavigationIds?.next_user_id}
                    >
                        <ArrowForwardIos className="h-4 w-4" />
                    </IconButton>
                </Tooltip>
            </div>

            {!!data &&
                (<div className={'flex flex-col-reverse gap-10 justify-between lg:flex-row'}>
                        <div className={'w-full flex flex-col gap-5 lg:w-8/12'}>
                            {
                                isEditingCustomer ?
                                    <EditCustomerForm
                                        data={data.contact}
                                        callback={() => { setIsEditingCustomer(false); refetch() }}
                                    /> :
                                    <ContactDetailsCard
                                        customer={customer}
                                        isEditingCustomer={isEditingCustomer}
                                        setIsEditingCustomer={setIsEditingCustomer}
                                    />
                            }

                            <Activities
                                activityQueryHook={activitiesQueryHook}
                                setOpenUpdateActivityModal={setIsUpdateActivityModalOpen}
                                onSubmitSort={submitSort}
                                tempSort={tempSort}
                            />

                            {
                                quotes.map(quote => (
                                    editingItemId === quote.id ?
                                        <EditQuoteForm
                                            key={quote.id}
                                            data={quote}
                                            contactId={data.contact.id}
                                            setDisableUpade={editingItemId === quote.id}
                                            callback={() => {
                                                setEditingItemId(null);
                                                refetch();
                                            }}
                                        /> :
                                        <QuoteDetailsCard
                                            refetchContactData={refetch}
                                            quote={quote}
                                            editingItemId={editingItemId}
                                            setEditingItemId={setEditingItemId}
                                            contactId={customer.id}
                                            refetchContact={refetch}
                                        />

                                ))
                            }
                        </div>
                        <div className={'w-full flex flex-col lg:w-4/12'}>
                            <Button
                                onClick={(e) => {
                                    setIsScheduleCallModalOpen(true)
                                }}
                                className="flex items-center gap-2 w-full justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue p-2 mb-2">
                                <CallOutlined className={'mb-1'}/>
                                Schedule Call
                            </Button>
                            <Button
                                onClick={(e) => {
                                    setIsSendSMSModalOpen(true)
                                }}
                                className="flex items-center gap-2 w-full justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue p-2 my-2">
                                <MailOutline className={'mb-1'}/>
                                Send SMS
                            </Button>
                            <Button
                                onClick={(e) => {
                                    setIsAddQuoteModalOpen(true)
                                }}
                                className="flex items-center gap-2 w-full justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue p-2 my-2">
                                <InventorySharp className={'mb-1'}/>
                                Add Quote
                            </Button>
                            <Button
                                onClick={() => setIsClearFollowUpModalOpen(true)}
                                className="flex items-center gap-2 w-full justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-red-400 text-red-400 p-2 my-2">
                                <Clear className={'mb-1'}/>
                                Clear Follow Up Date
                            </Button>
                        </div>
                    </div>
                )}
            {
                id && <ScheduleCallModal
                    callback={() => {
                        refetch()
                        activitiesQueryHook.refetch()
                    }}
                    userId={id}
                    open={isScheduleCallModalOpen}
                    closeModal={() => {
                        setIsScheduleCallModalOpen(false)
                    }}
                />
            }
            {
                id && <SendSMSModal
                    callback={() => {
                        activitiesQueryHook.refetch()
                    }}
                    contactId={id}
                    open={isSendSMSModalOpen}
                    closeModal={() => {
                        setIsSendSMSModalOpen(false)
                    }}
                />
            }
            {
                id && <UpdateActivityModal
                    contactId={id}
                    open={isUpdateActivityModalOpen}
                    onSuccessfullyUpdatingActivity={() => {
                        activitiesQueryHook.refetch()
                        refetch()
                    }}
                    closeModal={() => {
                        setIsUpdateActivityModalOpen(false)
                    }}
                />
            }
            {
                id && isAddQuoteModalOpen && <AddQuoteForContactModal
                    contactId={id}
                    open={isAddQuoteModalOpen}
                    onSuccessfullyUpdatingActivity={() => refetch()}
                    closeModal={() => {
                        setIsAddQuoteModalOpen(false)
                    }}
                />
            }
            {
                id && <Dialog
                    size="xs"
                    open={isClearFollowUpModalOpen}
                    handler={() => setIsClearFollowUpModalOpen(false)}
                    className="z-50 p-6 bg-brandWhite rounded-8px shadow-light"
                >
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <Clear className="text-red-500 text-2xl" />
                            <h3 className="text-lg font-semibold text-gray-900">Clear Follow Up Date</h3>
                        </div>
                        <p className="text-gray-600">
                            Are you sure you want to clear the follow up date for this contact? This action cannot be undone.
                        </p>
                        <div className="flex gap-3 justify-end mt-4">
                            <Button
                                variant="outlined"
                                onClick={() => setIsClearFollowUpModalOpen(false)}
                                className="normal-case"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleClearFollowUpDate}
                                disabled={isClearingFollowUp}
                                className="bg-red-500 hover:bg-red-600 normal-case"
                            >
                                {isClearingFollowUp ? 'Clearing...' : 'Clear Follow Up Date'}
                            </Button>
                        </div>
                    </div>
                </Dialog>
            }
            <ModalLoading open={isFetching} close={isFetching}/>
        </>
    )
}