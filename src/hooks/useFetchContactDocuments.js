import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery, useQuery} from "react-query";

export default function useFetchContactDocuments({contactId, shouldFetchData}) {
    // API functions
    const fetchContactDocuments = async (contactId) => {
        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };
        const {data} = await axios.get(`${back_url}/admin/get-contact-documents-list/${contactId}`, {
            headers
        });

        return data.data;
    };

    return useQuery(
        ['contact-documents', contactId],
        () => {
            return fetchContactDocuments(contactId);
        },
        {
            enabled: !!contactId && shouldFetchData,
            staleTime: 0,
            cacheTime: 0,
            refetchOnWindowFocus: false,
        }
    );
}