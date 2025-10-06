import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useMutation, useQueryClient} from "react-query";
import toast from "react-hot-toast";

export default function UseUpdateContactDocument({contactId, document_id, onSuccess, onError}) {
    const queryClient = useQueryClient();

    const updateContactDocument = async (formData) => {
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
            `${back_url}/admin/edit-contact-document/${contactId}/${document_id}`,
            form,
            { headers }
        );
        return data;
    };

    return useMutation({
        mutationFn: (formData) => updateContactDocument(formData),
        onSuccess: (resp) => {
            toast.success(resp.data.message);
            onSuccess?.(resp);
            queryClient.invalidateQueries(['contact-documents', contactId]);
        },
        onError: (error) => {
            onError?.(error);
        },
    });
}
