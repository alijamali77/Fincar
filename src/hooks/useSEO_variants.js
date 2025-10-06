import { useRouter } from "next/router";
import { useState } from "react";
import { useInfiniteQuery } from "react-query";

function useSEO_variants(make,model) {
  // const router = useRouter();

  // const [pages, setPages] = useState();

  const fetchVariants = async ({ pageParam = 1, queryKey }) => {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/seo/variants/all/${queryKey[1]}/${queryKey[2]}`,
      {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({ page: pageParam }),
      }
    );
    const variants = await response.json();

    return variants;
  };

  return useInfiniteQuery(["SEO_variant", make, model], fetchVariants, {
    getNextPageParam: (lastPage, allPages) => {
      if (allPages.length >= lastPage?.data?.total_pages) {
        return undefined;
      }
      return allPages.length + 1;
    },
    staleTime: Infinity,
    enabled:!!model && !!make,
  });
}

export default useSEO_variants;
