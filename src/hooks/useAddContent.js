import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useMutation} from "react-query";

export default function UseAddContent({onSuccess, onError}) {

    const addContent = async ({data}) => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "accept": "application/json",
            "authorization": token ? `Bearer ${token}` : "",
            "Content-Type": "multipart/form-data",
        };

        const response = await axios.post(`${back_url}/admin/content/add-content`, data, {
            headers,
        });

        return response.data;
    };

    return useMutation(
        (data) => addContent({data}),
        {
            onSuccess: (data) => {
                if (onSuccess) onSuccess(data);
            },
            onError: (error) => {
                if (onError) onError(error);
            },
        }
    );
}
