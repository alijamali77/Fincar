import Button from "@/components/Common/Button";
import { useEffect, useMemo } from "react";
import ConfirmActionModal from "./ConfirmActionModal";
import { useDeleteCompanyProspect } from "@/src/hooks/companyProspectMutations";
import useCompanyProspectDetails from "@/src/hooks/fetchCompanyProspectDetails";
import { useRouter } from "next/router";
import toast from "react-hot-toast";

/**
 * props:
 * - prospectId: شناسهٔ پروسپکت
 * - initial: دیتا‌ی اولیه برای نمایش تا دیتیل لود شود (fallback)
 * - hideActions?: اگر true باشد دکمه‌های Edit/Delete نمایش داده نمی‌شود
 */
export default function ProspectSummaryCard({ prospectId, initial, hideActions = false }) {
  const router = useRouter();

  // دیتیل زنده از API
  const { data: details, isLoading, isFetching, refetch } =
    useCompanyProspectDetails(prospectId, { enabled: !!prospectId });

  // مرج دیتای اولیه با دیتیل (دیتیل اولویت دارد)
  const view = useMemo(() => ({ ...(initial || {}), ...(details || {}) }), [initial, details]);

  const del = useDeleteCompanyProspect(prospectId);

  // هر جا follow-up آپدیت/پاک شد، ری‌فچ
  useEffect(() => {
    const handler = (ev) => {
      const changedId = ev?.detail?.id;
      if (String(changedId || "") === String(prospectId || "")) {
        refetch();
      }
    };
    if (typeof window !== "undefined") {
      window.addEventListener("prospect-followup-updated", handler);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("prospect-followup-updated", handler);
      }
    };
  }, [prospectId, refetch]);

  const goEdit = () => {
    if (!view?.id) return;
    try { sessionStorage.setItem("selected_company_prospect", JSON.stringify(view)); } catch {}
    router.push(`/crm/company-prospects/${view.id}/edit`);
  };

  const handleDelete = () => {
    del.mutate(undefined, {
      onSuccess: () => {
        toast.success("Company prospect deleted successfully");
        router.push("/crm/company-prospects");
      },
      onError: (e) => {
        toast.error(e?.response?.data?.meta?.msg || e?.message || "Failed to delete");
      },
    });
  };

  const loading = isLoading || isFetching;

  return (
    <div className="bg-white border rounded-8px p-5 shadow-light">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-brandBlue">
          Prospect Details {loading ? "(loading...)" : ""}
        </h3>
        {!hideActions && (
          <div className="flex gap-2">
            <Button className="bg-white text-brandBlue border border-brandBlue" onClick={goEdit}>
              Edit Prospect
            </Button>
            <Button
              className="bg-white text-brandBlue border border-brandBlue"
              onClick={handleDelete}
              disabled={del.isLoading}
            >
              {del.isLoading ? "Deleting..." : "Delete"}
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <Field label="Company Name" value={view?.company_name} />
        <Field
          label="LinkedIn"
          value={
            view?.company_linkedin ? (
              <a
                className="text-brandBlue underline break-all"
                href={view.company_linkedin}
                target="_blank"
                rel="noreferrer"
              >Open</a>
            ) : "-"
          }
        />
        <Field label="Status" value={view?.prospect_status || "-"} />
        <Field label="Assigned Consultant" value={view?.assigned_consultant_name || "-"} />
        <Field label="Primary Contact" value={view?.primary_contact_name || "-"} />
        <Field label="Primary Number" value={view?.primary_contact_number || "-"} />
        <Field label="Primary Email" value={view?.primary_email_address || "-"} />
        <Field label="Secondary Contact" value={view?.secondary_contact_name || "-"} />
        <Field label="Secondary Number" value={view?.secondary_contact_number || "-"} />
        <Field label="Secondary Email" value={view?.secondary_email_address || "-"} />
        <Field label="Created At" value={view?.created_at || "-"} />
        <Field label="Follow Up Date" value={view?.followup_date || "-"} />
      </div>
    </div>
  );
}

function Field({ label, value }) {
  return (
    <p className="break-words">
      <span className="font-bold text-lg pe-2 text-gray-700">{label}</span>
      <span className="text-lg text-brandZinc break-all">{value ?? "-"}</span>
    </p>
  );
}
