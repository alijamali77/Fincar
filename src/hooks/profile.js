import { useQuery } from "react-query";

function profile() {
    
  const fetchData = async () => {
    let access_token = localStorage.getItem("access_token");
    let token = `Bearer ${access_token}`;
    if (token) {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/profile`,
        {
          method: "GET",
          headers: {
            "content-type": "application/json", 
            accept: "application/json", 
            authorization: token,
          },
        }
      );

      if (!res.ok) {
        throw new Error("Network response was not ok");
      }

      return res.json();
    }
  };
  return useQuery("profile", fetchData,{staleTime:Infinity});
}

export default profile;
