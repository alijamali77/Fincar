import axios from "axios";
import { back_url } from "@/src/enviroments";
import { useMutation } from "react-query";

export default function useAppSync() {
    const syncApp = async (connectionId) => {
        const token = localStorage.getItem("partner_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const response = await axios.post(
            `${back_url}/partner/marketplace/connected-apps/${connectionId}/sync`,
            {
                "job_type" : "employee_sync"
            },
            { headers }
        );

        return response.data;
    };

    return useMutation(syncApp);
}
