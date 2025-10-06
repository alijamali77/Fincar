import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery, useQuery} from "react-query";

export default function usefetchConsultantsStats(query) {


    const fetchConsultants = async ({pageParam = 1, queryKey}) => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const sortingType = {}
        if (queryKey[1].sortingType[0]){
            sortingType[queryKey[1].sortingType[0].id] = queryKey[1].sortingType[0].desc ? 'desc' : 'asc'
        }

        const response = await axios.get(`${back_url}/admin/consultants-allocate-stats`, {
            headers,
            params: {
                sortingType: sortingType,
            },
        });

        return response.data.data.consultants;

    };

    return useQuery(
        ['consultants-stats', query],
        fetchConsultants,
        {
            refetchOnWindowFocus: false,
        },
    );
}