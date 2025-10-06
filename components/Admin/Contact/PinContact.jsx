import {PushPinOutlined} from "@mui/icons-material";
import {IconButton, Spinner} from "@material-tailwind/react";
import React, {useState} from "react";
import axios from "axios";
import {back_url} from "@/src/enviroments";

export function PinContact({id, isPinned, reFetchData}) {
    const [isPinnedState, setIsPinnedState] = useState(isPinned)
    const [updating, setUpdating] = useState(false)

    const togglePinButton = () => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        setUpdating(true)

        axios.post(`${back_url}/admin/pin-contact/${id}`, {}, {
            headers: headers
        })
            .then(({data}) => {
                if (!data.meta.error) {
                    setIsPinnedState((prevIsPinnedState) => (!prevIsPinnedState))
                    reFetchData()
                }else {

                }
                alert(data.data.message)
            }).finally(() => {
                setUpdating(false)
            })
        ;
    }

    return (
        <IconButton
            onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                togglePinButton()
            }}
            variant={'text'}
            size={'md'}
            disabled={updating}
            className={`cursor-pointer z-50 ${isPinnedState ? 'text-brandBlue' : 'text-brandZinc-500'}`}
        >
            {
                updating ?
                    <Spinner color={'white'} className={'text-brandBlue'}></Spinner>
                    :
                    <PushPinOutlined/>
            }
        </IconButton>
    )
}