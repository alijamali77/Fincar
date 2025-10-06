// hooks/useMarketplaceApps.js
import axios from "axios";
import { back_url } from "@/src/enviroments";
import { useQueries } from "react-query";
import { useEffect, useState } from "react";

export default function useMarketplaceApps() {
    const [headers, setHeaders] = useState({
        "content-type": "application/json",
        accept: "application/json",
    });

    // Set up headers after component mounts (client-side only)
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem("partner_token");
            if (token) {
                setHeaders(prev => ({
                    ...prev,
                    authorization: `Bearer ${token}`
                }));
            }
        }
    }, []);

    const results = useQueries([
        {
            queryKey: ['connected-apps'],
            queryFn: async () => {
                const response = await axios.get(`${back_url}/partner/marketplace/connected-apps`, {
                    headers,
                });
                return response.data;
            },
            refetchOnWindowFocus: false,
            // Don't run the query until we have headers with auth token
            enabled: !!headers.authorization,
        },
        {
            queryKey: ['all-apps'],
            queryFn: async () => {
                const response = await axios.get(`${back_url}/partner/marketplace/apps`, {
                    headers,
                });
                return response.data;
            },
            refetchOnWindowFocus: false,
            // Don't run the query until we have headers with auth token
            enabled: !!headers.authorization,
        }
    ]);

    const [connectedAppsQuery, allAppsQuery] = results;

    const isLoading = connectedAppsQuery.isFetching || allAppsQuery.isFetching;
    const isError = connectedAppsQuery.isError || allAppsQuery.isError;
    const error = connectedAppsQuery.error || allAppsQuery.error;

    // Process data when both queries are successful
    let connectedApps = [];
    let availableApps = [];

    if (connectedAppsQuery.data && allAppsQuery.data) {
        // Extract connected apps from the response
        connectedApps = connectedAppsQuery.data.success ?
            connectedAppsQuery.data.data.map(connection => ({
                ...connection.provider,
                connection_id: connection.connection_id,
                status: connection.status,
                connected_at: connection.connected_at
            })) : [];

        // Get all apps
        const allApps = allAppsQuery.data.success ? allAppsQuery.data.data : [];

        // Filter to get only available apps (not connected)
        availableApps = allApps.filter(app => !app.is_connected);
    }

    return {
        connectedApps,
        availableApps,
        isLoading: !headers.authorization || isLoading,
        isError,
        error,
        refetch: () => {
            connectedAppsQuery.refetch();
            allAppsQuery.refetch();
        }
    };
}
