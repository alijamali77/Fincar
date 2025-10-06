import axios from "axios";
import { back_url } from "@/src/enviroments";
import { useMutation } from "react-query";

export default function useCreateCompanyProspect() {
  return useMutation(async (payload) => {
    const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;

    const headers = {
      "content-type": "application/json",
      accept: "application/json",
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    };

    // فقط فیلدهای پُر را بفرست
    const cleaned = Object.fromEntries(
      Object.entries(payload).filter(([, v]) => v !== "" && v !== null && v !== undefined)
    );

    const { data } = await axios.post(
      `${back_url}/admin/company-prospects/create`,
      cleaned,
      { headers }
    );

    return data; // { data: {...}, meta: {...} }
  });
}
