import separateNumber from "@/src/func/separateNumber";
import Field2 from "../Field/Field2";

function AdvancedQuote3({ className, data }) {
  // const seprateNumber = (num) => {
  //   return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  // };
  return (
    <div className={`flex flex-col gap-[2vw] ${className}`}>
      <h5 className="text-[1vw] h-[2vw] flex items-center font-semibold tracking-0.15 leading-24px text-black">
        Advanced quote fields
      </h5>
      <div className="flex flex-wrap gap-y-[2vw] gap-x-[1vw]  justify-between w-full">
        <Field2 name="Term of lease (years)">{data?.term_of_lease}</Field2>
        <Field2 name="Employer">{data?.employer}</Field2>
        <Field2 name="Employer Type">{data?.employer_type}</Field2>
        <Field2 name="Length Employment">{data?.length_employment}</Field2>
      </div>
      <div className="flex flex-wrap gap-y-[2vw] gap-x-[1vw] justify-between  w-full">
        <Field2 name="Fuel Cost (per litre/kwh)">
          ${separateNumber(data?.fuel_cost)}
        </Field2>
        <Field2 name="Servicing/Maintenance cost (annual)">
          ${separateNumber(data?.servicing_maintenance_cost)}
        </Field2>
        <Field2 name="Tyres Cost (per set)">
          ${separateNumber(data?.annual_tires_cost)}
        </Field2>
      </div>
      <div className="flex justify-between flex-wrap gap-y-[2vw] gap-x-[1vw]  ">
        <Field2 name="Comprehensive Insurance Cost (annual) etc">
          ${separateNumber(data?.comprehensive_insurance_cost)}
        </Field2>
        <Field2 name="Roadside Assistance">
          ${separateNumber(data?.roadside_assistance)}
        </Field2>
        <Field2 name="Registration/CTP costs (annual)">
          ${separateNumber(data?.registration_ctp_cost)}
        </Field2>
        <Field2 name="Interest Rate">
          %{separateNumber(data?.interest_rate)}
        </Field2>
        <Field2 name="Residual Value">
          ${separateNumber(data?.residual_value)}
        </Field2>
      </div>
    </div>
  );
}

export default AdvancedQuote3;
