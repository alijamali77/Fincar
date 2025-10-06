import { useQuery } from "react-query";
import { back_url } from "../enviroments";

import useFetchAdmin from "./useFetchAdmin";

function useViewQuery(id) {
  const url = `${back_url}/admin/enquiry-details/${id}`;
  return useQuery(["view-query", id], () => useFetchAdmin(url, "GET"), {
    staleTime: Infinity,
    enabled: !!id,
  });
}

export default useViewQuery;
