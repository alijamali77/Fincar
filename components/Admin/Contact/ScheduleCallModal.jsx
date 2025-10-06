import React, {useState} from "react";
import {CallOutlined} from "@mui/icons-material";
import Title4 from "@/components/Common/Typography/Title4";
import {Button, Dialog, Input, Option, Select, Typography} from "@material-tailwind/react";
import axios from "axios";
import {back_url} from "@/src/enviroments";
import ScheduleCallForm from "@/components/Admin/Contact/ScheduleCallForm";


function ScheduleCallModal({closeModal, open, userId, callback}) {

    const [loading, setLoading] = useState(false);
    const [scheduleCall, setScheduleCall] = useState({
        user_id: userId,
        call_date: null,
        call_time: '09:00',
        alert_before: 'No Alert',
    })

    const initialValidationErrors = {
        user_id: userId,
        call_date: [],
        call_time: [],
        alert_before: [],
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

            const response = await axios.post(`${back_url}/admin/add-scheduled-call`, {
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
                closeModal()
                callback()
            })
            .catch(error => {
                setValidationErrors(prevState => ({
                    ...prevState,
                    ...error.response.data.errors
                }))
            })
            .finally(() => {
                setLoading(false);
            })
    }

    return (
        <Dialog
            size="xs"
            open={open}
            handler={closeModal}
            className={`z-50 p-20px bg-brandWhite w-7/12 max-w-[900px] rounded-8px shadow-light gap-30px flex flex-col`}
        >

            <ScheduleCallForm
                userId={userId}
                save={save}
                loading={loading}
                validationErrors={validationErrors}
                scheduleCall={scheduleCall}
                setScheduleCall={setScheduleCall}
            />

        </Dialog>
    );
}

export default ScheduleCallModal;
