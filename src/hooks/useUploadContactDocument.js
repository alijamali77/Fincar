import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useMutation, useQueryClient} from "react-query";
import toast from "react-hot-toast";

export default function UseUploadContactDocument({contactId, onError, onSuccess}) {
    const queryClient = useQueryClient();

    const uploadContactDocument = async (formData) => {
        console.log(formData)
        const token = localStorage.getItem("admin_token");
        const headers = {
            "accept": "application/json",
            "authorization": token ? `Bearer ${token}` : "",
            // Don't set content-type here, it will be set automatically with FormData
        };

        // Create FormData object
        const form = new FormData();
        form.append('type_id', formData.type);
        form.append('name', formData.name);
        if (formData.file) {
            form.append('file', formData.file);
        }

        const { data } = await axios.post(
            `${back_url}/admin/add-contact-document/${contactId}`,
            form,
            { headers }
        );
        return data;
    };

    return useMutation({
        mutationFn: (formData) => uploadContactDocument(formData),
        onSuccess: (data) => {
            toast.success('Document uploaded successfully');
            onSuccess?.(data);
        },
        onError: (error) => {
            onError?.(error);
        },
    });
}
