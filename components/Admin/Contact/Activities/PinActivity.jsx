import {PushPinOutlined} from "@mui/icons-material";
import {IconButton, Spinner} from "@material-tailwind/react";
import React, {useState} from "react";
import axios from "axios";
import {back_url} from "@/src/enviroments";

export function PinActivity({id, isPinned, reFetchData}) {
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

        axios.post(`${back_url}/admin/pin-activity/${id}`, {}, {
            headers: headers
        })
            .then(({data}) => {
                if (!data.meta.error) {
                    setIsPinnedState((prevIsPinnedState) => (!prevIsPinnedState))
                    reFetchData()
                }else {

                }
                // alert(data.data.message)
            }).finally(() => {
                setUpdating(false)
            })
        ;
    }

    return (
        <IconButton
            onClick={() => togglePinButton()}
            variant={'text'}
            size={'md'}
            disabled={updating}
            className={`cursor-pointer ${isPinnedState ? 'text-brandBlue' : 'text-brandZinc-500'}`}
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