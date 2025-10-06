import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useQuery} from "react-query"; // Change to useQuery instead of useInfiniteQuery

export default function useFetchPipelineReport(query) {

    console.log(query)


    const fetchReport = async () => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };


        const sortingType = {}
        if (query.sort[0]){
            sortingType[query.sort[0]?.id] = query.sort[0]?.desc ? 'desc' : 'asc'
        }
        const newQuery = {
            page: query.page,
            search: query.search,
            ...query.filters,
            sort: sortingType,
        }

        const response = await axios.get(`${back_url}/admin/current-pipeline-report`, {
            headers,
            params: newQuery,
        });

        return response.data;
    };

    return useQuery(
        ['pipeline-report', query],
        fetchReport,
        {
            refetchOnWindowFocus: false,
            keepPreviousData: true,
        }
    );
}