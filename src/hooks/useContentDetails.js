import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useQuery} from "react-query";

export default function useConsultantClients(contentId) {
    const fetchContent = async () => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const response = await axios.get(`${back_url}/admin/content/${contentId}/details`, {
            headers,
        });

        return response.data;
    };

    return useQuery(
        ['contents-details', contentId],
        fetchContent,
        {
            enabled: !!contentId,
            refetchOnWindowFocus: false,
            keepPreviousData: true,
        }
    );
}