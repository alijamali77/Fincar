import axios from "axios";
import { back_url } from "@/src/enviroments";
import { useMutation, useQuery, useQueryClient } from "react-query";
import useCompanyProspectDetails, { companyProspectDetailsKey } from "./fetchCompanyProspectDetails";

/* ---------------- Helpers ---------------- */
function headers() {
  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;
  return {
    "content-type": "application/json",
    accept: "application/json",
    ...(token ? { authorization: `Bearer ${token}` } : {}),
  };
}

// 👇 کمکی برای بیرون کشیدن اولین خطای معتبر از پاسخ بک‌اند
export function pickFirstApiError(error) {
  const metaMsg = error?.response?.data?.meta?.msg;
  const dataNode = error?.response?.data?.data || error?.response?.data?.errors;
  if (dataNode && typeof dataNode === "object") {
    const firstKey = Object.keys(dataNode)[0];
    const arr = dataNode[firstKey];
    if (Array.isArray(arr) && arr[0]) return arr[0];
  }
  return metaMsg || error?.message || "Operation failed";
}

/* =========================
   NOTES
   ========================= */
export function useCompanyProspectNotes(id) {
  const fetchNotes = async () => {
    const res = await axios.get(`${back_url}/admin/company-prospects/${id}/notes-list`, {
      headers: headers(),
    });
    return res.data;
  };

  return useQuery(["company-prospect-notes", String(id)], fetchNotes, {
    enabled: !!id,
    refetchOnWindowFocus: false,
    keepPreviousData: false,
    staleTime: 0,
  });
}

export function useAddCompanyProspectNote(id) {
  return useMutation(async (note_body) => {
    const res = await axios.post(
      `${back_url}/admin/company-prospects/${id}/add-note`,
      { note_body },
      { headers: headers() }
    );
    return res.data;
  });
}

/* =========================
   PROSPECT: DELETE / UPDATE
   ========================= */
export function useDeleteCompanyProspect(id) {
  const qc = useQueryClient();
  const normId = String(id || "");
  return useMutation(
    async () => {
      const url = `${back_url}/admin/company-prospects/${normId}/delete`;
      const h = { headers: headers() };
      try {
        const res = await axios.delete(url, h);
        return res.data;
      } catch (err) {
        const code = err?.response?.status;
        if (code === 405 || code === 404) {
          const res = await axios.post(url, {}, h);
          return res.data;
        }
        throw err;
      }
    },
    {
      onSuccess: () => {
        qc.invalidateQueries("company-prospects");
        qc.removeQueries(companyProspectDetailsKey(normId), { exact: true });
      },
    }
  );
}

export function useUpdateCompanyProspect(id) {
  const qc = useQueryClient();
  const normId = String(id || "");

  return useMutation(
    async (payload) => {
      if (!normId) throw new Error("Missing prospect id");
      const url = `${back_url}/admin/company-prospects/${normId}/update`;
      const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;
      const res = await axios.post(url, payload, {
        headers: {
          accept: "application/json",
          "content-type": "application/json",
          ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
      });
      return res.data;
    },
    {
      onSuccess: () => {
        qc.invalidateQueries({
          predicate: (q) => Array.isArray(q.queryKey) && q.queryKey[0] === "company-prospects",
        });
        qc.invalidateQueries(companyProspectDetailsKey(normId), { exact: true });
      },
    }
  );
}

/* =========================
   FOLLOW-UP: SET / CLEAR
   ========================= */
// export function useSetFollowupDate(id) {
//   const qc = useQueryClient();
//   const normId = String(id || "");

//   return useMutation(
//     async (followup_date) => {
//       if (!normId) throw new Error("Missing prospect id");
//       const url = `${back_url}/admin/company-prospects/${normId}/set-followup-date`;
//       const body = { followup_date: (followup_date || "").slice(0, 10) };
//       const token =
//         typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;

//       const res = await axios.post(url, body, {
//         headers: {
//           accept: "application/json",
//           "content-type": "application/json",
//           ...(token ? { authorization: `Bearer ${token}` } : {}),
//         },
//       });
//       return res.data;
//     },
//     {
//       onSuccess: (res, argDate) => {
//         const nextDate =
//           res?.data?.company_prospect?.followup_date ||
//           res?.data?.followup_date ||
//           (argDate || "").slice(0, 10);

//         // Optimistic update
//         qc.setQueryData(companyProspectDetailsKey(normId), (old) =>
//           old ? { ...old, followup_date: nextDate } : old
//         );

//         // سپس refetch امن
//         qc.invalidateQueries(companyProspectDetailsKey(normId), { exact: true });
//       },
//     }
//   );
// }

// export function useClearFollowupDate(id) {
//   const qc = useQueryClient();
//   const normId = String(id || "");

//   return useMutation(
//     async () => {
//       if (!normId) throw new Error("Missing prospect id");
//       const url = `${back_url}/admin/company-prospects/${normId}/clear-followup-date`;
//       const h = { headers: headers() };

//       try {
//         const res = await axios.delete(url, h);
//         return res.data;
//       } catch (err) {
//         const msg = (err?.message || "").toLowerCase();
//         const status = err?.response?.status;
//         const looksLikeCors =
//           msg.includes("cors") ||
//           msg.includes("preflight") ||
//           msg.includes("blocked by cors") ||
//           (msg.includes("network error") && !status);
//         if (!looksLikeCors) throw err;

//         const token =
//           typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;

//         const form = new URLSearchParams();
//         form.set("_method", "DELETE");

//         const res2 = await axios.post(url, form.toString(), {
//           headers: {
//             accept: "application/json",
//             "content-type": "application/x-www-form-urlencoded",
//             ...(token ? { authorization: `Bearer ${token}` } : {}),
//           },
//         });
//         return res2.data;
//       }
//     },
//     {
//       onSuccess: () => {
//         // Optimistic update
//         qc.setQueryData(companyProspectDetailsKey(normId), (old) =>
//           old ? { ...old, followup_date: "" } : old
//         );
//         // سپس refetch امن
//         qc.invalidateQueries(companyProspectDetailsKey(normId), { exact: true });
//       },
//     }
//   );
// }
export function useSetFollowupDate() {
  const qc = useQueryClient();

  return useMutation(
    // vars = { id, followup_date }
    async (vars) => {
      const normId = String(vars?.id || "");
      if (!normId) throw new Error("Missing prospect id");

      const url = `${back_url}/admin/company-prospects/${normId}/set-followup-date`;
      const body = { followup_date: (vars?.followup_date || "").slice(0, 10) };

      const token =
        typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;

      const res = await axios.post(url, body, {
        headers: {
          accept: "application/json",
          "content-type": "application/json",
          ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
      });
      return res.data;
    },
    {
      // Optimistic + سپس refetch
      onSuccess: (res, vars) => {
        const normId = String(vars?.id || "");
        const nextDate =
          res?.data?.company_prospect?.followup_date ||
          res?.data?.followup_date ||
          (vars?.followup_date || "").slice(0, 10);

        // آپدیت خوش‌بینانه‌ی جزئیات
        qc.setQueryData(companyProspectDetailsKey(normId), (old) =>
          old ? { ...old, followup_date: nextDate } : old
        );

        // refetch تضمینی
        qc.invalidateQueries(companyProspectDetailsKey(normId), { exact: true });
      },
    }
  );
}

// --- FOLLOW-UP: CLEAR ---
export function useClearFollowupDate() {
  const qc = useQueryClient();

  return useMutation(
    // vars = { id }
    async (vars) => {
      const normId = String(vars?.id || "");
      if (!normId) throw new Error("Missing prospect id");

      const url = `${back_url}/admin/company-prospects/${normId}/clear-followup-date`;
      const h = {
        headers: (() => {
          const token =
            typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;
          return {
            "content-type": "application/json",
            accept: "application/json",
            ...(token ? { authorization: `Bearer ${token}` } : {}),
          };
        })(),
      };

      try {
        const res = await axios.delete(url, h);
        return res.data;
      } catch (err) {
        const msg = (err?.message || "").toLowerCase();
        const status = err?.response?.status;
        const looksLikeCors =
          msg.includes("cors") ||
          msg.includes("preflight") ||
          msg.includes("blocked by cors") ||
          (msg.includes("network error") && !status);
        if (!looksLikeCors) throw err;

        const token =
          typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;
        const form = new URLSearchParams();
        form.set("_method", "DELETE");

        const res2 = await axios.post(url, form.toString(), {
          headers: {
            accept: "application/json",
            "content-type": "application/x-www-form-urlencoded",
            ...(token ? { authorization: `Bearer ${token}` } : {}),
          },
        });
        return res2.data;
      }
    },
    {
      onSuccess: (res, vars) => {
        const normId = String(vars?.id || "");

        // Optimistic
        qc.setQueryData(companyProspectDetailsKey(normId), (old) =>
          old ? { ...old, followup_date: "" } : old
        );

        // refetch تضمینی
        qc.invalidateQueries(companyProspectDetailsKey(normId), { exact: true });
      },
    }
  );
}