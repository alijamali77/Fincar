import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery, useQuery} from "react-query";

export default function useFetchLeadDocumentTypes({shouldFetchData}) {
    // API functions
    const fetchLeadDocumentTypes = async () => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };
        const {data} = await axios.get(`${back_url}/admin/get-document-types-list`, {
            headers
        });

        return data;
    };

    return useQuery({
        queryKey: ['lead-document-types'],
        queryFn: () => fetchLeadDocumentTypes(),
        enabled: shouldFetchData,
        refetchOnWindowFocus: false
    });
}