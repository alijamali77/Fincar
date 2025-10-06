import { useMutation, useQuery } from "react-query";

const fetchFromBackend = async (url, method, body) => {
  const options = {
    method,
    headers: {
      "Content-type": "application/json",
      accept: "application/json",
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
};

// this function is used in SEO landing page for fetch and send data

function useDeleteQuote(id) {
  const url = `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/delete-quote/${id}`;

  const token = localStorage.getItem("access_token");

  const fetchData = async () => {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json",
        authorization: "Bearer " + token,
      },
    });

    if (!res.ok) {
      throw new Error("Network response was not ok");
    }

    return res.json();
  };

  const mutation = useMutation(fetchData);

  return mutation;
}

export default useDeleteQuote;
