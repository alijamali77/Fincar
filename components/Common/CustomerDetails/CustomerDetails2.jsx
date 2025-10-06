import PersonIcon from "@/components/Icon/Person";
import Field from "../Field/Field";
import splitName from "@/src/func/splitName";
import Title4 from "../Typography/Title4";

function CustomerDetails2({ data, isResponsive,comments }) {
  let [firstName, lastName] = splitName(data?.name);
  return (
    <div className=" p-20px rounded-8px shadow-Elevation  gap-30px flex flex-col">
      <div className="flex gap-10px">
        <PersonIcon color={isResponsive ? "#265EA7" : "black" }width="32" height="32" />
        <Title4 className={isResponsive ? "text-brandBlue" : "text-black"}>Customer Details</Title4>
      </div>
      <div
        className={`flex gap-x-10px gap-y-30px  flex-wrap justify-between w-full ${
          isResponsive ? "flex-col lg:flex-row" : "flex-row"
        }`}
      >
        <Field name="First Name">{firstName}</Field>
        <Field name="Last Name">{lastName}</Field>
        <Field name="Email">{data?.email}</Field>
        <Field name="Phone Number">{data?.mobile}</Field>
      </div>
      <Field name="Questions/Comments">{data?.user_comments}</Field>
      <Field name="Enquiry Details">{data?.comments || comments}</Field>
    </div>
  );
}

export default CustomerDetails2;
