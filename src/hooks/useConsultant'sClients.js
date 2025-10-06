import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useQuery} from "react-query";

export default function useConsultantClients(query) {


    const fetchClients = async () => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const filters = query.filters

        const sort = {}
        if (query.sort[0]){
            sort[query.sort[0].id] = query.sort[0].desc ? 'desc' : 'asc'
        }

        const response = await axios.get(`${back_url}/admin/get-consultant-clients-list`, {
            headers,
            params: {
                ...filters,
                sort: sort,
                page: query.page,
            },
        });

        return response.data;
    };

    return useQuery(
        ['my-clients', query],
        fetchClients,
        {
            refetchOnWindowFocus: false,
            keepPreviousData: true,
        }
    );
}