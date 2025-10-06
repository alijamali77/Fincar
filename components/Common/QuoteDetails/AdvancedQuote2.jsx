import Text3 from "@/components/Common/Typography/Text3";
import Field from "../Field/Field";
import separateNumber from "@/src/func/separateNumber";

function AdvancedQuote2({ className, data, isResponsive }) {
  return (
    <div className={`flex flex-col gap-30px ${className}`}>
      <Text3 className={isResponsive ? "text-brandBlue" : "text-black"}>
        Advanced quote fields
      </Text3>
      <div
        className={`flex gap-x-10px gap-y-30px  flex-wrap justify-between w-full ${
          isResponsive ? "flex-col lg:flex-row" : "flex-row"
        }`}
      >
        <Field name="Term of lease">{data?.term_of_lease}</Field>
        <Field name="Employer">{data?.employer}</Field>
        <Field name="Employer Type">{data?.employer_type}</Field>
        <Field name="Length Employment">{data?.length_employment}</Field>
      </div>
      <div
        className={`flex gap-x-10px gap-y-30px  flex-wrap justify-between w-full ${
          isResponsive ? "flex-col lg:flex-row" : "flex-row"
        }`}
      >
        <Field name="Fuel Cost (per litre/kwh)">${separateNumber(data?.fuel_cost)}</Field>
        <Field name="Servicing/Maintenance cost (annual)">
          ${separateNumber(data?.servicing_maintenance_cost)}
        </Field>
        <Field name="Tyres Cost (per set)">
          ${separateNumber(data?.annual_tires_cost)}
        </Field>
        <Field name="Comprehensive Insurance Cost">
          ${separateNumber(data?.comprehensive_insurance_cost)}
        </Field>
      </div>
      <div
        className={`flex gap-x-10px gap-y-30px  flex-wrap justify-between w-full ${
          isResponsive ? "flex-col lg:flex-row" : "flex-row"
        }`}
      >
        <Field name="Roadside Assistance">
          ${separateNumber(data?.roadside_assistance)}
        </Field>
        <Field name="Registration/CTP costs (annual)">
          ${separateNumber(data?.registration_ctp_cost)}
        </Field>
        <Field name="Interest Rate">
          %{separateNumber(data?.interest_rate)}
        </Field>
        <Field name="Residual Value">
          ${separateNumber(data?.residual_value)}
        </Field>
      </div>
    </div>
  );
}

export default AdvancedQuote2;
