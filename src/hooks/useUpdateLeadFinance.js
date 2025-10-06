import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery, useMutation, useQuery, useQueryClient} from "react-query";
import toast from "react-hot-toast";

export default function useUpdateLeadFinance({leadId, refetchContact}) {
    const queryClient = useQueryClient();

    const updateFinanceData = async ({ leadId, finance }) => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const { data } = await axios.post(
            `${back_url}/add-lead-finance/`,
            {
                ...finance,
                lead_id: leadId
            },
            { headers }
        );
        return data;
    };


    return useMutation({
        mutationFn: updateFinanceData,
        onMutate: async ({ leadId, finance }) => {
            await queryClient.cancelQueries(['lead-finance', leadId]);
            const previousFinance = queryClient.getQueryData(['lead-finance', leadId]);
            queryClient.setQueryData(['lead-finance', leadId], finance);
            return { previousFinance };
        },
        onError: (err, variables, context) => {
            queryClient.setQueryData(
                ['lead-finance', leadId],
                context.previousFinance
            );
            toast.error(err.response.data.message);
        },
        onSuccess: () => {
            toast.success('Finance updated successfully');
            queryClient.invalidateQueries(['lead-finance', leadId]);
            refetchContact()
        }
    });
}