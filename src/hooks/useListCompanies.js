import { useInfiniteQuery, useQuery } from "react-query";
import { back_url } from "../enviroments";

function useListCompanies(page=1,search="") {
    

  const fetchCompanies = async (page) => {

    const url = search ? `${back_url}/admin/companies?name=${search}` : `${back_url}/admin/companies?page=${page}`;

    const token = "Bearer " + localStorage.getItem("admin_token");

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        accept: "application/json",
        Authorization: token,
      },
    });

    if (!response.ok) throw new Error("Network response was not ok");

    return response.json();
  };

  const query = useQuery(["list-companies",page,search],() => fetchCompanies(page), {
    staleTime: Infinity,
  });


  return query;
}

export default useListCompanies;
