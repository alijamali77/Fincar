import Field from "../Field/Field";
import separateNumber from "@/src/func/separateNumber";

function Quote2({ className, data, isResponsive }) {
  return (
    <>
      <div
        className={`flex  flex-wrap  gap-x-10px gap-y-30px justify-between ${className} ${isResponsive ? "flex-col lg:flex-row" : "flex-row"}`}
      >
        <Field name="Make">{data?.auto_make_name}</Field>
        <Field name="Model">{data?.auto_model_name}</Field>
        <Field name={data?.is_new ? "Variant" : "Price"}>
          {data?.is_new
            ? data?.auto_variant_name
            : data?.price}
        </Field>
        <Field name="Electric Vehicle">
          {data?.is_ev ? "Yes" : "No"}
        </Field>
        <Field name="Average Annual KMs">
          {separateNumber(data?.avg_km)} KM
        </Field>
        <Field name="Salary (before tax)">
          ${separateNumber(data?.salary)}
        </Field>
      </div>
    </>
  );
}

export default Quote2;
