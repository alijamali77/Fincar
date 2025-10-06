import axios from "axios";
import {back_url} from "@/src/enviroments";
import {useQuery} from "react-query";

const useReferralSources = (options) => {
  const endpointSuffix =
    typeof options === "string"
      ? options
      : options?.endpointSuffix || "referral-sources-options";

  const fetchReferralSources = async () => {
    const token = localStorage.getItem("admin_token");
    const headers = {
      "content-type": "application/json",
      accept: "application/json",
      authorization: token ? `Bearer ${token}` : "",
    };

    const response = await axios.get(`${back_url}/admin/${endpointSuffix}`, {
      headers,
    });

    // Normalize to { data: { referral_resources: string[] } }
    const payload = response?.data;
    const listCandidate = Array.isArray(payload?.data)
      ? payload.data
      : Array.isArray(payload)
      ? payload
      : payload?.data?.referral_sources || payload?.referral_sources || payload?.data?.referral_resources || payload?.referral_resources || payload?.data?.options || payload?.options || [];

    return { data: { referral_resources: listCandidate } };
  };

  return useQuery(["referral-sources", endpointSuffix], fetchReferralSources, {
    staleTime: Infinity,
  });
};

export default useReferralSources;