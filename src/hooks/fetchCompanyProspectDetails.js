import { useQuery } from "react-query";
import axios from "axios";
import { back_url } from "@/src/enviroments";

// ✅ همیشه رشته تا mismatch پیش نیاد
export const companyProspectDetailsKey = (id) => ["company-prospect-details", String(id || "")];

export default function useCompanyProspectDetails(id, { enabled = !!id } = {}) {
  const normId = String(id || "");

  return useQuery(
    companyProspectDetailsKey(normId),
    async () => {
      const token = localStorage.getItem("admin_token");
      const headers = {
        "content-type": "application/json",
        accept: "application/json",
        authorization: token ? `Bearer ${token}` : "",
        "cache-control": "no-cache",
        pragma: "no-cache",
      };

      // پارام ضدکش برای CDN/Proxy
      const res = await axios.get(
        `${back_url}/admin/company-prospects/${normId}/details?ts=${Date.now()}`,
        { headers }
      );

      const cp =
        res?.data?.data?.company_prospect ||
        res?.data?.company_prospect ||
        res?.data?.data ||
        res?.data ||
        {};
      return cp;
    },
    {
      enabled: !!normId,
      staleTime: 0,
      refetchOnMount: "always",
      refetchOnReconnect: "always",
      refetchOnWindowFocus: false,
    }
  );
}
