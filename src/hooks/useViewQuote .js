// src/hooks/useViewQuote.js
import { useQuery } from "react-query";

export default function useViewQuote(id, method, sendData) {
  const fetchData = async () => {
    let access_token = localStorage.getItem("access_token");
    let token = `Bearer ${access_token}`;

    if (token) {
      if (method === "get") {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/user-quotes/${id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              accept: "application/json",
              authorization: token,
            },
          }
        );

        return res.json();
      } else if (method === "post") {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/user-quotes/${id}`,
          {
            method: "POST",
            headers: {
              "content-type": "application/json",
              accept: "application/json",
              authorization: token,
            },
            body: JSON.stringify(sendData),
          }
        );
        return res.json();
      }
    }
  };
  return useQuery(["view_quote", id], fetchData, {
    staleTime: Infinity,
    enabled: !!id,
  });
}
