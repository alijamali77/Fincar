import PersonIcon from "@/components/Icon/Person";
import Field from "../Field/Field2";
import { useEffect } from "react";
import splitName from "@/src/func/splitName";

// const field = [
//   { name: "Last Name", value: "Wells" },
//   { name: "First Name", value: "John" },
//   { name: "Email Address", value: "john.wells@gmail.com" },
//   { name: "Phone Number", value: "0412345678" },
//   { name: "Postcode", value: "20000" },
//   {
//     name: "Enquiry Details",
//     value:
//       "Hi I would like to know more about what the process is like and what I need to do to get started. With thanks, John.",
//   },
// ];

function CustomerDetails3({ data,comments }) {
  let [firstName, lastName] = splitName(data?.name);
  return (
    <div className=" p-[2vw] rounded-[0.5vw] shadow-Elevation  gap-[2vw] flex flex-col">
      <div className="flex gap-[0.8vw] h-[2vw]  items-center">
        <PersonIcon color="black" width="2.1vw" height="5vh" className="flex" />
        <h3 className="text-black  text-[1.8vw] font-semibold leading-36px ">
          Customer Details
        </h3>
      </div>
      <div className="flex flex-wrap gap-y-[2vw] justify-between">
        <Field name="First Name">{firstName}</Field>
        <Field name="Last Name">{lastName}</Field>
        <Field name="Email">{data?.email}</Field>
        <Field name="Phone Number">{data?.mobile}</Field>
      </div>
      <Field name="Questions/Comments">{data?.comments}</Field>
      <Field name="Enquiry Details">{ comments}</Field>
    </div>
  );
}

export default CustomerDetails3;
