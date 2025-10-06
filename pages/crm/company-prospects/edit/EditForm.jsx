import { useEffect, useState } from "react";
import Button from "@/components/Common/Button";
import { useRouter } from "next/router";
import { useUpdateCompanyProspect } from "@/src/hooks/companyProspectMutations";

export default function EditForm({ id, initial }) {
  const router = useRouter();
  const update = useUpdateCompanyProspect(id);

  const [form, setForm] = useState({
    company_name: "",
    company_linkedin: "",
    primary_contact_name: "",
    primary_contact_number: "",
    primary_email_address: "",
    secondary_contact_name: "",
    secondary_contact_number: "",
    secondary_email_address: "",
    prospect_status: "",
    consultant_assign_id: "",
  });
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!initial) return;
    setForm({
      company_name: initial.company_name || "",
      company_linkedin: initial.company_linkedin || "",
      primary_contact_name: initial.primary_contact_name || "",
      primary_contact_number: initial.primary_contact_number || "",
      primary_email_address: initial.primary_email_address || "",
      secondary_contact_name: initial.secondary_contact_name || "",
      secondary_contact_number: initial.secondary_contact_number || "",
      secondary_email_address: initial.secondary_email_address || "",
      prospect_status: initial.prospect_status || "",
      consultant_assign_id: initial.consultant_assign_id || "",
    });
  }, [initial]);

  const onChange = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const onSubmit = () => {
    setErr("");
    if (!form.company_name?.trim()) return setErr("Company name is required.");
    if (!form.consultant_assign_id?.toString().trim()) return setErr("Consultant assign id is required.");

    update.mutate(form, {
      onSuccess: () => router.push("/crm/company-prospects"),
      onError: (e) => setErr(e?.response?.data?.meta?.msg || e?.message || "Error updating prospect"),
    });
  };

  return (
    <div className="bg-white border rounded-md p-4 max-w-3xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-brandBlue">Edit Prospect</h3>
        <Button className="bg-brandBlue text-white min-w-[160px]" onClick={onSubmit} disabled={update.isLoading}>
          Save changes
        </Button>
      </div>

      {err && <div className="text-red-600 text-sm mb-3">{err}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field label="Company Name *" value={form.company_name} onChange={(v) => onChange("company_name", v)} />
        <Field label="Company LinkedIn" value={form.company_linkedin} onChange={(v) => onChange("company_linkedin", v)} />
        <Field label="Primary Contact Name" value={form.primary_contact_name} onChange={(v) => onChange("primary_contact_name", v)} />
        <Field label="Primary Contact Number" value={form.primary_contact_number} onChange={(v) => onChange("primary_contact_number", v)} />
        <Field label="Primary Email Address" value={form.primary_email_address} onChange={(v) => onChange("primary_email_address", v)} />
        <Field label="Secondary Contact Name" value={form.secondary_contact_name} onChange={(v) => onChange("secondary_contact_name", v)} />
        <Field label="Secondary Contact Number" value={form.secondary_contact_number} onChange={(v) => onChange("secondary_contact_number", v)} />
        <Field label="Secondary Email Address" value={form.secondary_email_address} onChange={(v) => onChange("secondary_email_address", v)} />
        <div className="flex flex-col">
          <label className="text-sm text-brandZinc-500 mb-1">Prospect Status</label>
          <input className="border rounded-md p-2" value={form.prospect_status} onChange={(e) => onChange("prospect_status", e.target.value)} />
        </div>
        <Field label="Consultant Assign ID *" value={form.consultant_assign_id} onChange={(v) => onChange("consultant_assign_id", v)} />
      </div>
    </div>
  );
}

function Field({ label, value, onChange }) {
  return (
    <div className="flex flex-col">
      <label className="text-sm text-brandZinc-500 mb-1">{label}</label>
      <input className="border rounded-md p-2" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
