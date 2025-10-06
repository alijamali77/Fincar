import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery, useQuery} from "react-query";

export default function useFetchAdminPermissions(query) {


    const fetchAdminPermissions = async () => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const response = await axios.get(`${back_url}/admin/get-admin-permissions-list`, {
            headers,
        });

        return response.data;
    };

    return useQuery(
        ['admin-permissions', query],
        fetchAdminPermissions,
        {
            refetchOnWindowFocus: false,
        },
    );
}