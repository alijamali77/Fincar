import axios from "axios";
import { back_url } from "@/src/enviroments";
import { useQuery } from "react-query";

export function useFetchCompanyProspectNotes(prospectId) {
  const fetchNotes = async () => {
    if (!prospectId) return { data: { notes: [] } };
    const token = localStorage.getItem("admin_token");
    const headers = {
      "content-type": "application/json",
      accept: "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    };
    const { data } = await axios.get(
      `${back_url}/admin/company-prospects/${prospectId}/notes-list`,
      { headers }
    );
    return data;
  };

  return useQuery(["company-prospect-notes", prospectId], fetchNotes, {
    enabled: !!prospectId,
    refetchOnWindowFocus: false,
  });
}
