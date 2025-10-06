import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useQuery} from "react-query";

export default function useViewEmployee(query) {


    const fetchEmployee = async ({ queryKey }) => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
    };

        const response = await axios.get(`${back_url}/admin/employee/${queryKey[1]['employee_id']}`, {
            headers,
        });

        return response.data.data;
    };

    return useQuery(
        ['view-employee', query],
        fetchEmployee,
        {
            enabled: !!query.employee_id,
            refetchOnWindowFocus: false,
        },
    );
}