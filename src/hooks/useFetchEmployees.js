import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery} from "react-query";

export default function useFetchEmployees(query) {


    const fetchEmployees = async ({pageParam = 1, queryKey}) => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const query = {
            ...queryKey[1],
            search: queryKey[1].search,
            sort: queryKey[1].sort,
        }

        const response = await axios.get(`${back_url}/admin/employees-list`, {
            headers,
            params: {
                ...query,
                page: pageParam,
            },
        });

        return response.data;
    };

    return useInfiniteQuery(
        ['employees', query],
        fetchEmployees,
        {
            refetchOnWindowFocus: false,
            getNextPageParam: (lastPage) => {
                const currentPage = lastPage.data.current_page;
                const totalPages = lastPage.data.pages;

                return currentPage < totalPages ? currentPage + 1 : undefined;
            },
        },
    );
}