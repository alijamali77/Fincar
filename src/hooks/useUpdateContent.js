import {useMutation, useQueryClient} from "react-query";
import axios from "axios";
import {back_url} from "@/src/enviroments";

const updateContent = async ({contentId, data}) => {
    const token = localStorage.getItem("admin_token");
    const headers = {
        "content-type": "application/json",
        accept: "application/json",
        authorization: token ? `Bearer ${token}` : "",
        "Content-Type": "multipart/form-data",
    };
    const response = await axios.post(`${back_url}/admin/content/${contentId}/edit`, data, {
        headers,
    });
    return response.data;
};

export default function useUpdateContent({contentId, onSuccess, onError}) {

    return useMutation(
        (data) => updateContent({contentId, data}),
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