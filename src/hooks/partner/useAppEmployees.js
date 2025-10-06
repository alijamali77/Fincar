import axios from "axios";
import { back_url } from "@/src/enviroments";
import { useQuery } from "react-query";

export default function useAppEmployees(connectionId, query) {
    const fetchAppEmployees = async () => {
        const token = localStorage.getItem("partner_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const response = await axios.get(`${back_url}/partner/marketplace/connected-apps/${connectionId}/employees`, {
            headers,
            params: query,
        });

        return response.data;
    };

    return useQuery(
        ['app-employees', connectionId, query],
        fetchAppEmployees,
        {
            refetchOnWindowFocus: false,
            enabled: !!connectionId, // Only run query if connectionId exists
        },
    );
}
