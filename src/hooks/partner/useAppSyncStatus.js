import axios from "axios";
import { back_url } from "@/src/enviroments";
import { useQuery } from "react-query";

export default function useAppSyncStatus(connectionId, enabled = false) {
    const fetchSyncStatus = async () => {
        const token = localStorage.getItem("partner_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const response = await axios.get(
            `${back_url}/partner/marketplace/connected-apps/${connectionId}/sync/status`,
            { headers }
        );

        return response.data;
    };

    return useQuery(
        ['app-sync-status', connectionId],
        fetchSyncStatus,
        {
            refetchOnWindowFocus: false,
            enabled: enabled && !!connectionId, // Only run when enabled and connectionId exists
            refetchInterval: enabled ? 3000 : false, // Poll every 3 seconds when enabled
            refetchIntervalInBackground: false,
        }
    );
}
