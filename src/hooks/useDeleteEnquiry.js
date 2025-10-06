import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useMutation, useQueryClient} from "react-query";
import toast from "react-hot-toast";

export default function useDeleteEnquiry({leadId}, refetchcontactData) {
    const queryClient = useQueryClient();

    const deleteContactEnquiry = async (leadId) => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const { data } = await axios.post(
            `${back_url}/admin/delete-contact-quote/${leadId}`,
            {},
            { headers }
        );
        return data;
    };


    return useMutation({
        mutationFn: () => deleteContactEnquiry(leadId),
        onSuccess: () => {
            toast.success('Quote deleted successfully');
            if (refetchcontactData)
                refetchcontactData();
        },
        onError: (error) => {
            toast.error(error.message || 'Failed to delete quote');
        },
    });
}