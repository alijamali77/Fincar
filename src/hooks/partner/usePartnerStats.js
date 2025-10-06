import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery, useQuery} from "react-query";

export default function usePartnerStats() {


    const fetchStats = async () => {
        const token = localStorage.getItem("partner_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const response = await axios.get(`${back_url}/partner/landing`, {
            headers,
        });

        return response.data;
    };

    return useQuery(
        ['partner-stats'],
        fetchStats,
        {
            refetchOnWindowFocus: false,
        },
    );
}