import axios from "axios";
import { back_url } from "@/src/enviroments";
import { useQuery } from "react-query";
import toast from "react-hot-toast";

export default function useFetchCompanyProspects(query) {
  const fetchProspects = async () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;

 

    const headers = {
      "content-type": "application/json",
      accept: "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    };

    const newQuery = {
      page: query.page,
      search: query.search,
      sort: query.sort,
      ...query.filters,
    };
    const response = await axios.get(`${back_url}/admin/company-prospects/list`, {
      headers,
      params: newQuery,
    });


    return response.data;
  };

  return useQuery(["company-prospects", query], fetchProspects, {
    refetchOnWindowFocus: false,
    keepPreviousData: true,
    retry: (failureCount, error) => {
      if (error?.response && error.response.status >= 400 && error.response.status < 500) {
        return false;
      }
      return failureCount < 2;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    onError: (err) => {
      toast.error("Error fetching company prospects:", err);
    },
    useErrorBoundary: false,
  });
}
