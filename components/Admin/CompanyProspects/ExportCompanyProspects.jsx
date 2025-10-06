import React, { useState } from "react";
import { DownloadOutlined } from "@mui/icons-material";
import { Spinner } from "@material-tailwind/react";
import axios from "axios";
import { back_url } from "@/src/enviroments";

function headers() {
  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;
  return {
    "content-type": "application/json",
    accept: "application/json",
    ...(token ? { authorization: `Bearer ${token}` } : {}),
  };
}

/**
 * ✅ اینجا هرطور دوست داری "عنوان ستون"ها رو تغییر بده
 * key = کلید واقعی توی آبجکت دیتا
 * label = عنوانی که توی CSV دیده می‌شه
 * (اختیاری) get = تابع سفارشی برای تبدیل مقدار (اگر لازم داشتی)
 */
const COLUMNS = [
  { key: "created_at",                label: "Created Data" },
  { key: "company_name",              label: "Company" },
  { key: "company_linkedin",          label: "LinkedIn" },
  { key: "primary_contact_name",      label: "Primary Contact" },
  { key: "primary_contact_number",    label: "Primary Number" },
  { key: "primary_email_address",     label: "Primary Email" },
  { key: "secondary_contact_name",    label: "Secondary Contact" },
  { key: "secondary_contact_number",  label: "Secondary Number" },
  { key: "secondary_email_address",   label: "Secondary Email" },
  { key: "prospect_status",           label: "Status" },
  { key: "assigned_consultant_name",  label: "Assigned Consultant" },
  { key: "followup_date",             label: "Follow-up Date" },
];

/** ساخت CSV با هدرِ سفارشی و مپ درست به کلیدهای دیتا */
function toCSV(rows) {
  const header = COLUMNS.map((c) => c.label).join(",");

  const escape = (val) => {
    if (val === null || val === undefined) return "";
    const s = String(val);
    const quoted = s.replace(/"/g, '""');
    return /[,"\n]/.test(quoted) ? `"${quoted}"` : quoted;
  };

  if (!rows || !rows.length) return header + "\n";

  const lines = rows.map((r) =>
    COLUMNS.map((c) => {
      const raw = typeof c.get === "function" ? c.get(r) : r?.[c.key];
      return escape(raw);
    }).join(",")
  );

  return [header, ...lines].join("\n");
}

export default function ExportCompanyProspects({ rows, query }) {
  const [isDownloading, setIsDownloading] = useState(false);

  const triggerDownload = (csv) => {
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    const dateStr = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.setAttribute("download", `company_prospects_${dateStr}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  };

  const download = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      // حالت ۱: اگر rows پاس شده، همان را خروجی بگیر
      if (Array.isArray(rows)) {
        const csv = toCSV(rows);
        triggerDownload(csv);
        return;
      }

      // حالت ۲: از سرور کل لیست را طبق query بگیر
      const baseParams = {
        search: query?.search || "",
        sort: query?.sort || { created_at: "desc" },
        ...(query?.filters || {}),
      };

      const first = await axios.get(`${back_url}/admin/company-prospects/list`, {
        headers: headers(),
        params: { page: 1, ...baseParams },
      });

      const pages = first?.data?.data?.pages || 1;
      let all = first?.data?.data?.company_prospects || [];

      for (let p = 2; p <= pages; p++) {
        const res = await axios.get(`${back_url}/admin/company-prospects/list`, {
          headers: headers(),
          params: { page: p, ...baseParams },
        });
        all = all.concat(res?.data?.data?.company_prospects || []);
      }

      const csv = toCSV(all);
      triggerDownload(csv);
    } catch (error) {
      alert(error?.response?.data?.meta?.msg || error?.message || "Failed to export CSV");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <button
      title="Export as CSV"
      type="button"
      onClick={download}
      disabled={isDownloading}
      aria-label="Export as CSV"
      className="relative select-none font-sans transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none max-w-[48px] hover:bg-gray-900/10 active:bg-gray-900/20 flex items-center max-h-full h-full my-0 gap-2 w-20 justify-center align-middle text-center text-lg bg-white shadow-sm rounded-md normal-case font-extrabold border-[1px] border-brandBlue text-brandBlue p-2"
      style={{ position: "relative", overflow: "hidden" }}
    >
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform">
        {isDownloading ? <Spinner className="h-5 w-5" /> : <DownloadOutlined />}
      </span>
    </button>
  );
}
