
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

function useSEO_landing_page(make, model, method = "get") {
  
  const getURL = `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/seo/${make}/${model}`;
  const postURL = `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/seo/${make}/${model}`;

  const mutation = useMutation((sendData) => fetchFromBackend(postURL, "POST", sendData));

  const fetchData = async () => {
    if (make && model) {
      return fetchFromBackend(getURL, "GET");
    }
  };

  return method === "post" ? mutation : useQuery(["SEO_landing_page", make, model], fetchData, { staleTime: Infinity });
}

export default useSEO_landing_page;

