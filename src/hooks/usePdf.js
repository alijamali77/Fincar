import { useQuery } from "react-query";

function usePdf(data, noFetch, isPreliminaryPage) {
  // Since PDF is generated on frontend, we just return the data that's passed in
  // No need for backend API calls to export-temporary-quote-pdf-info or export-quote-pdf-info
  const fetchData = async () => {
    if (data) {
      // Format the data structure to match what the PDF components expect
      return {
        data: {
          lead: data,
          last_updated: new Date().toLocaleDateString(),
          profile: null // Will be null for preliminary quotes without user accounts
        }
      };
    }
    return null;
  };

  return useQuery(["fetch-pdf", data?.id, data?.auto_make_id, data?.auto_model_id, data?.auto_variant_id, data?.price], fetchData, {
    staleTime: 0,
    enabled: !!data && !noFetch
  });
}

export default usePdf;
