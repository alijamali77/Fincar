import React, {useEffect, useState} from "react";
import {CallOutlined, FeedbackOutlined} from "@mui/icons-material";
import Title4 from "@/components/Common/Typography/Title4";
import {Button, Dialog, Input, Option, Select, Textarea, Typography} from "@material-tailwind/react";
import axios from "axios";
import {back_url} from "@/src/enviroments";
import ScheduleCallForm from "@/components/Admin/Contact/ScheduleCallForm";


function UpdateActivityModal({closeModal, onSuccessfullyUpdatingActivity, open, contactId}) {

    const [loading, setLoading] = useState(false);

    const initialActivity = {
        contact_id: contactId,
        type: '',
        notes: '',
    }

    const [activity, setActivity] = useState(initialActivity)

    const initialValidationErrors = {
        contact_id: contactId,
        type: [],
        notes: [],
    }

    const [validationErrors, setValidationErrors] = useState(initialValidationErrors)

    const save = (isTomorrow = 0) => {
        const sendRequest = async () => {
            const token = localStorage.getItem("admin_token");
            const headers = {
                "content-type": "application/json",
                accept: "application/json",
                authorization: token ? `Bearer ${token}` : "",
            };

            const response = await axios.post(`${back_url}/admin/update-user-activity/${activity.contact_id}`, {
                ...activity,
                ...scheduleCall,
                is_tomorrow: isTomorrow,
            }, {
                headers: headers,
            });

            return response.data;
        };

        setLoading(true)
        sendRequest()
            .then(data => {
                setValidationErrors(initialValidationErrors)
                setScheduleCallValidationErrors(initialScheduleCallValidationErrors)
                setActivity({
                    contact_id: contactId,
                    type: null,
                    notes: null,
                })
                setScheduleCall(initialScheduleCall)
                closeModal()
                onSuccessfullyUpdatingActivity()
            })
            .catch(error => {
                setValidationErrors(prevState => ({
                    ...prevState,
                    ...error.response.data.errors
                }))
                setScheduleCallValidationErrors(prevState => ({
                    ...prevState,
                    ...error.response.data.errors
                }))
            })
            .finally(() => {
                setLoading(false);
            })
    }

    const initialScheduleCall = {
        user_id: contactId,
        call_date: null,
        call_time: '09:00',
        alert_before: 'No Alert',
    }
    const [scheduleCall, setScheduleCall] = useState(initialScheduleCall)

    const initialScheduleCallValidationErrors = {
        user_id: [],
        call_date: [],
        call_time: [],
        alert_before: [],
    }

    const [scheduleCallValidationErrors, setScheduleCallValidationErrors] = useState(initialScheduleCallValidationErrors)

    return (
        <Dialog
            size="sm"
            open={open}
            handler={closeModal}
            className={`z-50 p-20px bg-brandWhite rounded-8px shadow-light gap-30px flex flex-col`}
        >

            <div className="flex flex-wrap justify-center md:flex-nowrap md:justify-between gap-10px">
                <div className="flex items-center gap-10px">
                    <FeedbackOutlined style={{fontSize: 40}} className={'text-brandBlue'}/>
                    <Title4 className="text-brandBlue">Update Activity</Title4>
                </div>
                {/*<div className="flex flex-row items-center gap-10px">*/}
                {/*    <Button*/}
                {/*        onClick={() => {*/}
                {/*            save()*/}
                {/*        }}*/}
                {/*        loading={loading}*/}
                {/*        disabled={loading}*/}

                {/*        className="h-12 px-5 justify-center align-middle text-center text-base bg-white shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-brandBlue"*/}
                {/*    >*/}
                {/*        Save*/}
                {/*    </Button>*/}
                {/*</div>*/}
            </div>
            <div className={`flex flex-col justify-between gap-3`}>

                <div>
                    <Select
                        name={'type'}
                        size={'lg'}
                        value={activity.type}
                        onChange={(e) => {
                            setActivity((prevState) => ({
                                ...prevState,
                                type: e,
                            }))
                        }}
                        containerProps={{className: `w-full`}}
                        variant="outlined"
                        label="Activity"
                    >
                        <Option value={'Called Left Message'}>Called Left Message</Option>
                        <Option value={'Engaged'}>Engaged</Option>
                        <Option value={'No Answer'}>No Answer</Option>
                        <Option value={'Spoke'}>Spoke</Option>
                        <Option value={'Notes'}>Notes</Option>
                        <Option value={'OCM Call'}>OCM Call</Option>
                        <Option value={'Confirmation Call Attempt'}>Confirmation Call Attempt</Option>
                    </Select>
                    <Typography color="red"
                                className="mt-2 text-xs font-normal">{validationErrors.type?.at(0)}</Typography>
                </div>

                <div className={`flex flex-row justify-between sm:flex-wrap lg:flex-nowrap gap-3`}>
                    <div className={`w-full sm:w-full`}>
                        <Textarea
                            error={!!validationErrors.notes?.length}
                            size={'lg'}
                            name={'notes'}
                            label={'Notes'}
                            value={activity.notes}
                            onChange={(e) => {
                                setActivity((prevState) => ({
                                    ...prevState,
                                    notes: e.target.value,
                                }))
                            }}
                        />
                        <Typography color="red"
                                    className="mt-2 text-xs font-normal">{validationErrors.notes?.at(0)}</Typography>
                    </div>
                </div>
            </div>
            <ScheduleCallForm
                scheduleCall={scheduleCall}
                loading={loading}
                save={save}
                validationErrors={scheduleCallValidationErrors}
                setScheduleCall={setScheduleCall}
            />
        </Dialog>
    );
}

export default UpdateActivityModal;
