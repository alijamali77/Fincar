import { useQuery } from "react-query";

function compareQuote() {
  const fetchData = async () => {
    const token = localStorage.getItem("access_token");

    if (token) {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/compare-quotes`,
        {
          method: "GET",
          headers: {
            "content-type": "appliction/json",
            accept: "appliction/json",
            authorization: "Bearer " + token,
          },
        }
      );

      if (!res.ok) {
        throw new Error("Network response was not ok");
      }

      return res.json();
    }
  };
  return useQuery("compare-quotes", fetchData,{staleTime:Infinity});
}

export default compareQuote;
