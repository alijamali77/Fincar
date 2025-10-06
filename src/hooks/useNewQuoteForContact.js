import { useMutation, useQuery } from "react-query";
import { back_url } from "../enviroments";
import useFetchWithToken from "./useFetchWithToken";

function useNewQuoteForContact() {
  const url = `${back_url}/admin/create-contact-quote`;

  const fetchData = async (senData) => {

    const token = localStorage.getItem("admin_token");


    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        accept: "application/json",
        authorization: "Bearer " + token,
      },
      body: JSON.stringify(senData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message)
    }
  
    return response.json();

  };

  return useMutation((senData) => fetchData(senData));
}

export default useNewQuoteForContact;
