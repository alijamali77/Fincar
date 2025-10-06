import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery, useMutation, useQuery, useQueryClient} from "react-query";
import toast from "react-hot-toast";

export default function useUpdateLeadCommission(leadId) {
    const queryClient = useQueryClient();

    const updateCommissionData = async ({ leadId, commission }) => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const { data } = await axios.post(
            `${back_url}/add-lead-commission/`,
            {
                ...commission,
                lead_id: leadId
            },
            { headers }
        );
        return data;
    };


    return useMutation({
        mutationFn: updateCommissionData,
        onMutate: async ({ leadId, commission }) => {
            await queryClient.cancelQueries(['lead-commission', leadId]);
            const previousCommission = queryClient.getQueryData(['lead-commission', leadId]);
            queryClient.setQueryData(['lead-commission', leadId], commission);
            return { previousCommission };
        },
        onError: (err, variables, context) => {
            queryClient.setQueryData(
                ['lead-commission', leadId],
                context.previousCommission
            );
            toast.error('Failed to update commission');
        },
        onSuccess: () => {
            toast.success('Commission updated successfully');
            queryClient.invalidateQueries(['lead-commission', leadId]);
        }
    });
}