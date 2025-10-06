import { useQuery } from "react-query";
import { back_url } from "../enviroments";
import useFetchFromBackend from "./useFetchFromBackend";

function useLandingCompany(company) {
  const url = `${back_url}/companies/${company}`;
  return useQuery("landing-company", () => useFetchFromBackend(url, "GET"), {
    staleTime: Infinity,
    enabled: !!company,
  });
}

export default useLandingCompany;
