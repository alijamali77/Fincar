import { useQuery } from "react-query";

function useShowContact(id) {
  const fetchData = async () => {
    let access_token = localStorage.getItem("admin_token");
    let lodge_token = localStorage.getItem("lodge_token");
    let token = `Bearer ${access_token || lodge_token}`;

    if (token) {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/contact/${id}`,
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
  return useQuery(["admin-show-contact", id], fetchData, {enabled: !!id});
}

export default useShowContact;
