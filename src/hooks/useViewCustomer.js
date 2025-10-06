import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useQuery} from "react-query";

export default function useFetchCustomer({customer_id, listQuery}) {


    const fetchCustomer = async (customerId) => {

        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const { filters, ...restListQuery } = listQuery;

        const response = await axios.get(`${back_url}/admin/contact/${customerId}`, {
            headers,
            params: {
                ...restListQuery,
                ...filters
            }
        });

        return response.data.data;
    };

    return useQuery({
            queryKey: ['view-contact', +customer_id],
            queryFn: () => fetchCustomer(+customer_id),
            enabled: !!customer_id,
            staleTime: 0,
            cacheTime: 0,
            refetchOnMount: true,
            refetchOnWindowFocus: false,
        },
    );
}
