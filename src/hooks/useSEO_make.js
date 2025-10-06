import { useRouter } from "next/router";
import { useState } from "react";
import { useInfiniteQuery, useMutation } from "react-query";
import { back_url } from "../enviroments";
import useFetchFromBackend from "./useFetchFromBackend";

function useSEO_models(make,method="GET") {


  const url = `${back_url}/seo/${make}`

  const fetchVariants = async ({ pageParam = 1, queryKey }) => {
    const response = await fetch(
      `${url}/?page=${pageParam}`);
    const models = await response.json();

    return models;
  };

  if(method === "POST") {
    return useMutation((sendData) => useFetchFromBackend(url,method,sendData))
  }

  return useInfiniteQuery("SEO_make_quotes", fetchVariants, {
    getNextPageParam: (lastPage, allPages) => {
      if (allPages.length >= lastPage?.data?.total_pages) {
        return undefined;
      }
      return allPages.length + 1;
    },
    staleTime: Infinity,
    enabled:!!make,
  });
}

export default useSEO_models;
