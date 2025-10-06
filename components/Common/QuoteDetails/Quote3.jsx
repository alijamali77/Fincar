
import separateNumber from "@/src/func/separateNumber";
import Field2 from "../Field/Field2";

const fields = [
  { name: "Make", value: "Mazda" },
  { name: "Model", value: "CX-5" },
  { name: "Price", value: "$230,000" },
  { name: "Electric Vehicle", value: "Yes" },
  { name: "Average Annual KMs", value: "10,000 KM" },
  { name: "Salary(before tax)", value: "$83,000 KM" },
];

function Quote3({ className, data }) {
  return (
    <>
      <div
        className={`flex flex-wrap gap-y-[2vw] gap-x-[1vw] justify-between ${className}`}
      >
        <Field2 name="Make">{data?.auto_make_name}</Field2>
        <Field2 name="Model">{data?.auto_model_name}</Field2>
        <Field2 name={data?.is_new ? "Variant" : "Price"}>
          {data?.is_new ? data?.auto_variant_name : data?.price}
        </Field2>
        <Field2 name="Electric Vehicle">{data?.is_ev ? "Yes" : "No"}</Field2>
        <Field2 name="Average Annual KMs">
          {separateNumber(data?.avg_km)} KM
        </Field2>
        <Field2 name="Salary (before tax)">${separateNumber(data?.salary)}</Field2>
      </div>
    </>
  );
}

export default Quote3;
