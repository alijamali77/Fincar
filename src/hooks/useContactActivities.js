import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery} from "react-query";

export default function useContactActivities(query) {

    const fetchContactActivities = async ({pageParam = 1, queryKey}) => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const response = await axios.get(`${back_url}/admin/activities/${queryKey[1].id}`, {
            headers,
            params: {
                sort: queryKey[1].sort,
                page: pageParam,
            },
        });

        return response.data;
    };

    return useInfiniteQuery(
        ['contact-activities', query],
        fetchContactActivities,
        {
            enabled: !!query.id,
            refetchOnWindowFocus: false,
            getNextPageParam: (lastPage) => {
                const currentPage = lastPage.data.current_page;
                const totalPages = lastPage.data.pages;

                return currentPage < totalPages ? currentPage + 1 : undefined;
            },
        },
    );
}