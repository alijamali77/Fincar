import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery, useQuery} from "react-query";

export default function useConsultantSContacts(query) {


    const fetchContacts = async () => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const newQuery = {
            page: query.page,
            search: query.search,
            sort: query.sort,
            ...query.filters
        }

        const response = await axios.get(`${back_url}/admin/consultant-contacts`, {
            headers,
            params: newQuery,
        });

        return response.data;
    };

    return useQuery(
        ['contacts', query],
        fetchContacts,
        {
            refetchOnWindowFocus: false,
            keepPreviousData: true, // This helps maintain previous data during refetching
            retry: (failureCount, error) => {
                // Don't retry on validation errors (400) or client errors (4xx)
                if (error.response && error.response.status >= 400 && error.response.status < 500) {
                    return false;
                }
                // Retry on server errors (5xx) and network errors up to 2 times
                return failureCount < 2;
            },
            retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff
            onError: (error) => {
                // Log errors for debugging
                console.error('Error fetching consultant contacts:', error);
            },
            // Ensure we get the error object properly
            useErrorBoundary: false, // Handle errors manually rather than throwing to error boundary
        },
    );
}