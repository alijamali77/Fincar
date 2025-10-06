import { useEffect, useMemo, useState } from "react";
import Button from "@/components/Common/Button";
import Title from "@/components/Common/Typography/Title";
import { useRouter } from "next/router";
import { useUpdateCompanyProspect } from "@/src/hooks/companyProspectMutations";
import useConsultants from "@/src/hooks/useConsultants";
import { emailRegex, phoneRegex } from "@/src/regex/Regexes";
import toast from "react-hot-toast";

// ⬅️ EXACT values that backend expects
const STATUS_OPTIONS = [
  "Outreach",
  "Pitch Provided",
  "Meeting Booked",
  "Presentation",
  "Terms Issued",
  "On Boarded",
];

export default function EditForm({ id, initial }) {
  const router = useRouter();
  const update = useUpdateCompanyProspect(id);

  const { data: consultantsData } = useConsultants();
  const consultantOptions = useMemo(() => {
    const list = consultantsData?.data?.consultants || [];
    return list.map((c) => ({
      id: String(c.id),
      name: `${c.first_name} ${c.last_name}`,
    }));
  }, [consultantsData]);

  const [form, setForm] = useState({
    company_name: "",
    company_linkedin: "",
    primary_contact_name: "",
    primary_contact_number: "",
    primary_email_address: "",
    secondary_contact_name: "",
    secondary_contact_number: "",
    secondary_email_address: "",
    prospect_status: "",          // ⬅️ keep exact label, no lowercase
    consultant_assign_id: "",
  });
  const [errors, setErrors] = useState({});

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
      // ⬇️ DO NOT lowercase; backend wants exact enum like "Outreach"
      prospect_status: initial.prospect_status || "Outreach",
      consultant_assign_id: initial.consultant_assign_id ? String(initial.consultant_assign_id) : "",
    });
  }, [initial]);

  const onChange = (key) => (e) => setForm((s) => ({ ...s, [key]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.company_name?.trim()) e.company_name = "Company name is required.";
    if (!form.prospect_status?.trim()) e.prospect_status = "Prospect status is required.";
    if (!form.consultant_assign_id?.trim()) e.consultant_assign_id = "Consultant is required.";

    if (form.primary_email_address && !emailRegex.test(form.primary_email_address)) {
      e.primary_email_address = "Invalid email.";
    }
    if (form.primary_contact_number && !phoneRegex.test(form.primary_contact_number)) {
      e.primary_contact_number = "Invalid phone number.";
    }
    if (form.secondary_email_address && !emailRegex.test(form.secondary_email_address)) {
      e.secondary_email_address = "Invalid email.";
    }
    if (form.secondary_contact_number && !phoneRegex.test(form.secondary_contact_number)) {
      e.secondary_contact_number = "Invalid phone number.";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = () => {
    if (!validate()) return;

    // ⬅️ send exact label (e.g., "Outreach"), NOT lowercase
    const payload = {
      company_name: form.company_name,
      company_linkedin: form.company_linkedin,
      primary_contact_name: form.primary_contact_name,
      primary_contact_number: form.primary_contact_number,
      primary_email_address: form.primary_email_address,
      secondary_contact_name: form.secondary_contact_name,
      secondary_contact_number: form.secondary_contact_number,
      secondary_email_address: form.secondary_email_address,
      prospect_status: form.prospect_status, // exact
      // optional: send as number (backend shows number in response)
      consultant_assign_id: form.consultant_assign_id ? Number(form.consultant_assign_id) : "",
    };

    update.mutate(payload, {
      onSuccess: (res) => {
        const updated =
          res?.data?.company_prospect ||
          res?.data?.prospect ||
          res?.data ||
          null;

        if (updated?.id) {
          try { sessionStorage.setItem("selected_company_prospect", JSON.stringify(updated)); } catch {}
        }

        toast.success(res?.data?.message || "Company prospect updated successfully");
        router.push("/crm/company-prospects");
      },
      onError: (err) => {
        handleError(err);

       
      },
    });
  };

    const handleError = (error) => {
    const errorData = error?.response?.data;
    if (errorData?.data) {
      // بررسی خطای note_body در داده‌ها
      const noteError = errorData?.data?.note_body || errorData?.data?.[Object.keys(errorData?.data)[0]];
      if (noteError) {
        // در اینجا noteError خطاهای دریافت شده رو نمایش می‌ده
        toast.error(noteError[0]);
      } else {
        toast.error("An error occurred!");
      }
    } else {
      toast.error("Unknown error");
    }
  };



  return (
    <>
      <div className="flex items-center justify-between">
        <Title className="text-brandBlue !text-left text-4xl">Edit Company Prospect</Title>
        <Button className="text-white bg-brandBlue w-max min-w-[200px]" onClick={onSubmit} disabled={update.isLoading}>
          Save changes
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div>
          <label className="block text-sm font-medium mb-1">Company Name *</label>
          <input className="w-full border rounded-md p-2" value={form.company_name} onChange={onChange("company_name")} />
          {errors.company_name && <p className="text-red-600 text-xs mt-1">{errors.company_name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Company LinkedIn</label>
          <input className="w-full border rounded-md p-2" value={form.company_linkedin} onChange={onChange("company_linkedin")} />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Primary Contact Name</label>
          <input className="w-full border rounded-md p-2" value={form.primary_contact_name} onChange={onChange("primary_contact_name")} />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Primary Contact Number</label>
          <input className="w-full border rounded-md p-2" value={form.primary_contact_number} onChange={onChange("primary_contact_number")} />
          {errors.primary_contact_number && <p className="text-red-600 text-xs mt-1">{errors.primary_contact_number}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Primary Email Address</label>
          <input className="w-full border rounded-md p-2" value={form.primary_email_address} onChange={onChange("primary_email_address")} />
          {errors.primary_email_address && <p className="text-red-600 text-xs mt-1">{errors.primary_email_address}</p>}
        </div>

        {/* Prospect Status (exact options) */}
        <div>
          <label className="block text-sm font-medium mb-1">Prospect Status *</label>
          <select className="w-full border rounded-md p-2" value={form.prospect_status} onChange={onChange("prospect_status")}>
            <option value="">-- Select --</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.prospect_status && <p className="text-red-600 text-xs mt-1">{errors.prospect_status}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Consultant *</label>
          <select className="w-full border rounded-md p-2" value={form.consultant_assign_id} onChange={onChange("consultant_assign_id")}>
            <option value="">-- Select --</option>
            {consultantOptions.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          {errors.consultant_assign_id && <p className="text-red-600 text-xs mt-1">{errors.consultant_assign_id}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Secondary Contact Name</label>
          <input className="w-full border rounded-md p-2" value={form.secondary_contact_name} onChange={onChange("secondary_contact_name")} />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Secondary Contact Number</label>
          <input className="w-full border rounded-md p-2" value={form.secondary_contact_number} onChange={onChange("secondary_contact_number")} />
          {errors.secondary_contact_number && <p className="text-red-600 text-xs mt-1">{errors.secondary_contact_number}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Secondary Email Address</label>
          <input className="w-full border rounded-md p-2" value={form.secondary_email_address} onChange={onChange("secondary_email_address")} />
          {errors.secondary_email_address && <p className="text-red-600 text-xs mt-1">{errors.secondary_email_address}</p>}
        </div>
      </div>
    </>
  );
}
