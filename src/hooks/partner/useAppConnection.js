import axios from "axios";
import { back_url } from "@/src/enviroments";
import { useQuery } from "react-query";

export default function useAppConnection(appId) {
    const fetchAppConnection = async () => {
        const token = localStorage.getItem("partner_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const response = await axios.get(`${back_url}/partner/marketplace/connected-apps/${appId}`, {
            headers,
        });

        return response.data;
    };

    return useQuery(
        ['app-connection', appId],
        fetchAppConnection,
        {
            refetchOnWindowFocus: false,
            enabled: !!appId, // Only run query if appId exists
        },
    );
}
