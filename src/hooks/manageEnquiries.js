import { useInfiniteQuery, useQuery } from "react-query";

function manageEnquiries(currentPage) {
  const pageNumbers = [];

  const fetchEnquiries = async (page) => {
    const token = localStorage.getItem("admin_token");
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/manage-enquiries?page=${page}`,
      {
        method: "GET",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
          authorization: "Bearer " + token,
        },
      }
    );

    const data = await res.json();

    for (let i = 1; i <= data.data.pages; i++) {
      pageNumbers.push(i);
    }

    return { data, pageNumbers };
  };

  return useQuery(
    ["enquiries", currentPage],
    () => fetchEnquiries(currentPage),
    {
      keepPreviousData: true,
      staleTime: Infinity,
    }
  );
}

export default manageEnquiries;
