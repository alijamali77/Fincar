import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery} from "react-query";

export function useFetchWorkLoadDetails({consultantId}) {

    const fetchWorkLoads = async ({pageParam = 1, queryKey}) => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const response = await axios.get(`${back_url}/admin/get-current-work-leads/${consultantId}`, {
            headers,
            params: {
                page: pageParam,
            },
        });

        return response.data.data;
    };

    return useInfiniteQuery(
        ['consultant-work-loads', {consultantId}],
        fetchWorkLoads,
        {
            enabled: !!consultantId,
            refetchOnWindowFocus: false,
            getNextPageParam: (lastPage) => {
                const currentPage = lastPage.current_page;
                const totalPages = lastPage.pages;

                return currentPage < totalPages ? currentPage + 1 : undefined;
            },
        },
    );
}

export function useFetchNotYetCalledDetails({consultantId}) {

    const fetchNotYetCalled = async ({pageParam = 1, queryKey}) => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const response = await axios.get(`${back_url}/admin/get-not-yet-called-leads/${consultantId}`, {
            headers,
            params: {
                page: pageParam,
            },
        });

        return response.data.data;
    };

    return useInfiniteQuery(
        ['consultant-not-yet-calls-leads', {consultantId}],
        fetchNotYetCalled,
        {
            enabled: !!consultantId,
            refetchOnWindowFocus: false,
            getNextPageParam: (lastPage) => {
                const currentPage = lastPage.current_page;
                const totalPages = lastPage.pages;

                return currentPage < totalPages ? currentPage + 1 : undefined;
            },
        },
    );
}

export function useFetchAssignedContacts({consultantId}) {

    const fetchAssignedContacts = async ({pageParam = 1, queryKey}) => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const response = await axios.get(`${back_url}/admin/get-consultant-contacts/${consultantId}`, {
            headers,
            params: {
                page: pageParam,
            },
        });

        return response.data.data;
    };

    return useInfiniteQuery(
        ['consultant-assigned-contacts', {consultantId}],
        fetchAssignedContacts,
        {
            enabled: !!consultantId,
            refetchOnWindowFocus: false,
            getNextPageParam: (lastPage) => {
                const currentPage = lastPage.current_page;
                const totalPages = lastPage.pages;

                return currentPage < totalPages ? currentPage + 1 : undefined;
            },
        },
    );
}