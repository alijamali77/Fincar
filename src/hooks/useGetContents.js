import axios from "axios";
import { back_url } from "@/src/enviroments";
import { useQuery } from "react-query";

export default function useGetContents({ make, model }) {
    const fetchContents = async () => {
        const token = localStorage.getItem("access_token");
        const headers = {
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        let url = `${back_url}/writer-content/${make}/${model || ''}`;


        const { data } = await axios.get(url, { headers });
        return data;
    };

    return useQuery(
        ["contents", make, model],
        fetchContents,
        {
            enabled: !!make,
            refetchOnWindowFocus: false,
        }
    );
}
