import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery} from "react-query";

export default function useFetchSalesReport(query) {


    const fetchSalesReport = async ({pageParam = 1, queryKey}) => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const query = {
            sort: queryKey[1].sort,
            ...queryKey[1].filters
        }

        const response = await axios.get(`${back_url}/admin/get-consultants-reports`, {
            headers,
            params: {
                ...query,
                page: pageParam,
            },
        });

        return response.data;
    };

    return useInfiniteQuery(
        ['sales-report', query],
        fetchSalesReport,
        {
            refetchOnWindowFocus: false,
            // todo: add pagination
            // getNextPageParam: (lastPage) => {
            //     const currentPage = lastPage.data.current_page;
            //     const totalPages = lastPage.data.pages;
            //
            //     return currentPage < totalPages ? currentPage + 1 : undefined;
            // },
        },
    );
}