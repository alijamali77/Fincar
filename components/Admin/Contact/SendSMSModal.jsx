import React, {useState} from "react";
import {CallOutlined} from "@mui/icons-material";
import Title4 from "@/components/Common/Typography/Title4";
import {Button, Dialog, Input, Option, Select, Textarea, Typography} from "@material-tailwind/react";
import axios from "axios";
import {back_url} from "@/src/enviroments";
import toast from "react-hot-toast";


function SendSMSModal({closeModal, open, contactId, callback}) {

    const [loading, setLoading] = useState(false);
    const [sms, setSms] = useState({
        contact_id: contactId,
        message: '',
    })

    const initialValidationErrors = {
        contact_id: [],
        message: [],
    }

    const [validationErrors, setValidationErrors] = useState(initialValidationErrors)

    const send = () => {
        const sendRequest = async () => {
            const token = localStorage.getItem("admin_token");
            const headers = {
                "content-type": "application/json",
                accept: "application/json",
                authorization: token ? `Bearer ${token}` : "",
            };

            const response = await axios.post(`${back_url}/admin/send-sms`, sms, {
                headers: headers,
            });

            return response.data;
        };

        setLoading(true)
        setValidationErrors(initialValidationErrors)
        sendRequest()
            .then(data => {
                closeModal()
                callback()
                toast.success(data.success);
            })
            .catch(error => {
                setValidationErrors(prevState => ({
                    ...prevState,
                    ...error.response.data.errors
                }))
                if (error.response.data.error){
                    closeModal()
                    toast.error(error.response.data.error);
                }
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

            <div className="flex flex-wrap justify-center md:flex-nowrap md:justify-between gap-10px">
                <div className="flex items-center gap-10px">
                    <CallOutlined style={{fontSize: 40}} className={'text-brandBlue'}/>
                    <Title4 className="text-brandBlue">Send SMS</Title4>
                </div>
                <div className="flex flex-row items-center gap-10px">
                    <button
                        onClick={() => {
                            send()
                        }}
                        disabled={loading}

                        className="h-12 px-5 justify-center align-middle text-center text-base bg-white shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-brandBlue"
                    >
                        Send SMS
                    </button>
                </div>
            </div>
            <div className={`flex flex-col justify-between gap-3`}>

                <div className={`flex flex-row justify-between sm:flex-wrap lg:flex-nowrap gap-3`}>
                    <div className={`w-full sm:w-full lg:w-full`}>
                        <Textarea
                            error={validationErrors.message?.length}
                            size={'lg'}
                            name={'message'}
                            label={'Message'}
                            value={sms.message}
                            onChange={(e) => {
                                setSms((prevState) => ({
                                    ...prevState,
                                    message: e.target.value,
                                }))
                            }}
                        />
                        <Typography color="red"
                                    className="mt-2 text-xs font-normal">{validationErrors.message?.at(0)}</Typography>
                    </div>
                </div>
            </div>

        </Dialog>
    );
}

export default SendSMSModal;
