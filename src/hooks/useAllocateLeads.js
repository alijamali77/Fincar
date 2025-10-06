import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useInfiniteQuery, useMutation, useQuery} from "react-query";

export default function useAllocateLeads() {

    const allocateLeads = async ({leadAllocations, contacts}) => {

        const preprocessedAllocations = []
        const preprocessedContacts = Object.keys(contacts)

        for (let [key, val] of Object.entries(leadAllocations)) {
            preprocessedAllocations.push({
                consultant_id: key,
                leads: val,
            })
        }

        const token = localStorage.getItem("admin_token");
        const headers = {
            "content-type": "application/json",
            accept: "application/json",
            authorization: token ? `Bearer ${token}` : "",
        };

        const response = await axios.post(`${back_url}/admin/allocating-consultant`, {
            allocation: preprocessedAllocations,
            contacts: preprocessedContacts
        },{
            headers,
        });

        return response.data;

    };

    return useMutation((allocations) => allocateLeads(allocations));
}