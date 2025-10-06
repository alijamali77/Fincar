import { useState, useMemo } from "react";
import ModalLoading from "@/components/Common/ModalLoading";
import Button from "@/components/Common/Button";
import Title from "@/components/Common/Typography/Title";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import useConsultants from "@/src/hooks/useConsultants";
import useCreateCompanyProspect from "@/src/hooks/createCompanyProspect";
import { emailRegex, phoneRegex } from "@/src/regex/Regexes";

const STATUS_OPTIONS = [
  "Outreach",
  "Pitch Provided",
  "Meeting Booked",
  "Presentation",
  "Terms Issued",
  "On Boarded",
];

export default function CreateCompanyProspectForm() {
  const router = useRouter();
  const { query } = useRouter();
  const redirectUrl = query?.redirect_url;


  const { data: consultantsData } = useConsultants();
  const consultantOptions = useMemo(() => {
    const list = consultantsData?.data?.consultants || [];
    return list.map((c) => ({
      id: String(c.id),
      name: `${c.first_name} ${c.last_name}`,
    }));
  }, [consultantsData]);

  // ⬇️ فیلدهای Secondary هم اضافه شدند (اختیاری)
  const [form, setForm] = useState({
    company_name: "",
    company_linkedin: "",
    primary_contact_name: "",
    primary_contact_number: "",
    primary_email_address: "",
    secondary_contact_name: "",
    secondary_contact_number: "",
    secondary_email_address: "",
    prospect_status: "Outreach",
    consultant_assign_id: "",
  });

  const [errors, setErrors] = useState({});
  const { mutate, isLoading } = useCreateCompanyProspect();

  const onChange = (key) => (e) => setForm((s) => ({ ...s, [key]: e.target.value }));

  const validate = () => {
    const e = {};

    // Requiredها
    if (!form.company_name?.trim()) e.company_name = "Company name is required.";
    if (!form.prospect_status?.trim()) e.prospect_status = "Prospect status is required.";
    if (!form.consultant_assign_id?.trim()) e.consultant_assign_id = "Consultant is required.";

    // اعتبارسنجی‌های اختیاری (اگر کاربر پر کرد)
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

  const handleSubmit = () => {
    if (!validate()) return;

    // همه فیلدها پاس داده می‌شن؛ هوک POST فیلدهای خالی رو خودش حذف می‌کنه
    mutate(
      {
        company_name: form.company_name,
        company_linkedin: form.company_linkedin,
        primary_contact_name: form.primary_contact_name,
        primary_contact_number: form.primary_contact_number,
        primary_email_address: form.primary_email_address,
        secondary_contact_name: form.secondary_contact_name,
        secondary_contact_number: form.secondary_contact_number,
        secondary_email_address: form.secondary_email_address,
        prospect_status: form.prospect_status,             // دقت به casing (Outreach و ...)
        consultant_assign_id: form.consultant_assign_id,   // string/number → ما string می‌فرستیم
      },
      {
        onSuccess: (res) => {
          toast.success(res?.data?.message || "Company prospect created successfully");
          const to = redirectUrl || "/crm/company-prospects";
          router.push(to);
        },
        onError: (err) => {
          const apiErrors = err?.response?.data?.errors;
          if (apiErrors && typeof apiErrors === "object") {
            setErrors(apiErrors);
          } else {
            toast.error(err?.response?.data?.meta?.msg || "Failed to create company prospect");
          }
        },
      }
    );
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <Title className="text-brandBlue !text-left text-4xl">Add Company Prospect</Title>
        <Button className="text-white bg-brandBlue w-max min-w-[200px]" onClick={handleSubmit}>
          Add Prospect
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {/* Company Name (required) */}
        <div>
          <label className="block text-sm font-medium mb-1">Company Name *</label>
          <input
            className="w-full border rounded-md p-2"
            value={form.company_name}
            onChange={onChange("company_name")}
            placeholder="Acme Pty Ltd"
          />
          {errors.company_name && <p className="text-red-600 text-xs mt-1">{errors.company_name}</p>}
        </div>

        {/* Company LinkedIn (optional) */}
        <div>
          <label className="block text-sm font-medium mb-1">Company LinkedIn</label>
          <input
            className="w-full border rounded-md p-2"
            value={form.company_linkedin}
            onChange={onChange("company_linkedin")}
            placeholder="https://www.linkedin.com/company/acme"
          />
        </div>

        {/* Primary Contact Name (optional) */}
        <div>
          <label className="block text-sm font-medium mb-1">Primary Contact Name</label>
          <input
            className="w-full border rounded-md p-2"
            value={form.primary_contact_name}
            onChange={onChange("primary_contact_name")}
            placeholder="John Smith"
          />
        </div>

        {/* Primary Contact Number (optional + validate if present) */}
        <div>
          <label className="block text-sm font-medium mb-1">Primary Contact Number</label>
          <input
            className="w-full border rounded-md p-2"
            value={form.primary_contact_number}
            onChange={onChange("primary_contact_number")}
            placeholder="04xxxxxxxx"
          />
          {errors.primary_contact_number && (
            <p className="text-red-600 text-xs mt-1">{errors.primary_contact_number}</p>
          )}
        </div>

        {/* Primary Email Address (optional + validate if present) */}
        <div>
          <label className="block text-sm font-medium mb-1">Primary Email Address</label>
          <input
            className="w-full border rounded-md p-2"
            value={form.primary_email_address}
            onChange={onChange("primary_email_address")}
            placeholder="name@company.com"
          />
          {errors.primary_email_address && (
            <p className="text-red-600 text-xs mt-1">{errors.primary_email_address}</p>
          )}
        </div>

        {/* Prospect Status (required) */}
        <div>
          <label className="block text-sm font-medium mb-1">Prospect Status *</label>
          <select
            className="w-full border rounded-md p-2"
            value={form.prospect_status}
            onChange={onChange("prospect_status")}
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.prospect_status && (
            <p className="text-red-600 text-xs mt-1">{errors.prospect_status}</p>
          )}
        </div>

        {/* Consultant (required) */}
        <div>
          <label className="block text-sm font-medium mb-1">Consultant *</label>
          <select
            className="w-full border rounded-md p-2"
            value={form.consultant_assign_id}
            onChange={onChange("consultant_assign_id")}
          >
            <option value="">-- Select --</option>
            {consultantOptions.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          {errors.consultant_assign_id && (
            <p className="text-red-600 text-xs mt-1">{errors.consultant_assign_id}</p>
          )}
        </div>

        {/* Secondary Contact Name (optional) */}
        <div>
          <label className="block text-sm font-medium mb-1">Secondary Contact Name</label>
          <input
            className="w-full border rounded-md p-2"
            value={form.secondary_contact_name}
            onChange={onChange("secondary_contact_name")}
            placeholder="Jane Doe"
          />
        </div>

        {/* Secondary Contact Number (optional + validate if present) */}
        <div>
          <label className="block text-sm font-medium mb-1">Secondary Contact Number</label>
          <input
            className="w-full border rounded-md p-2"
            value={form.secondary_contact_number}
            onChange={onChange("secondary_contact_number")}
            placeholder="04xxxxxxxx"
          />
          {errors.secondary_contact_number && (
            <p className="text-red-600 text-xs mt-1">{errors.secondary_contact_number}</p>
          )}
        </div>

        {/* Secondary Email Address (optional + validate if present) */}
        <div>
          <label className="block text-sm font-medium mb-1">Secondary Email Address</label>
          <input
            className="w-full border rounded-md p-2"
            value={form.secondary_email_address}
            onChange={onChange("secondary_email_address")}
            placeholder="secondary@company.com"
          />
          {errors.secondary_email_address && (
            <p className="text-red-600 text-xs mt-1">{errors.secondary_email_address}</p>
          )}
        </div>
      </div>

      <ModalLoading open={isLoading} close={isLoading} />
    </>
  );
}
