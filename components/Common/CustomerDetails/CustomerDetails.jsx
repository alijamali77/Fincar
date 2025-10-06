import Input2 from "../Form/Input2";
import AreaText from "../Form/AreaText";
import PersonIcon from "@/components/Icon/Person";
import Title4 from "@/components/Common/Typography/Title4";

function CustomerDetails({ setUpdateCustomerDetails, updateCustomerDetials }) {
  return (
    <div
      className=" p-20px rounded-8px shadow-Elevation  gap-30px flex flex-col"
      id="quoteDetails"
    >
      <div className="flex gap-10px">
        <PersonIcon color="#265EA7" width="32" height="32" />
        <Title4 className="text-brandBlue">Customer Details</Title4>
      </div>
      <div className="flex flex-col gap-24px">
        <div className="grid grid-cols-1 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1 gap-x-10px gap-y-24px">
          <Input2
            value={updateCustomerDetials.first_name}
            placeholder="First Name"
            onChange={(e) =>
              setUpdateCustomerDetails((prevState) => ({
                ...prevState,
                first_name: e.target.value,
              }))
            }
            inputMode="text"
          />
          <Input2
            value={updateCustomerDetials.last_name}
            placeholder="Last Name"
            onChange={(e) =>
              setUpdateCustomerDetails((prevState) => ({
                ...prevState,
                last_name: e.target.value,
              }))
            }
            inputMode="text"
          />
        </div>
        <Input2
          value={updateCustomerDetials.email}
          placeholder="Email Address"
          onChange={(e) =>
            setUpdateCustomerDetails((prevState) => ({
              ...prevState,
              email: e.target.value,
            }))
          }
          inputMode="text"
        />
        <Input2
          value={updateCustomerDetials.mobile}
          placeholder="phone number"
          onChange={(e) =>
            setUpdateCustomerDetails((prevState) => ({
              ...prevState,
              mobile: e.target.value.replace(/[\D]/g, "").substring(0, 10),
            }))
          }
          inputMode="numeric"
        />
        <AreaText
          value={updateCustomerDetials.user_comments}
          placeholder="Questions/Comments"
          onChange={(e) =>
            setUpdateCustomerDetails((prevState) => ({
              ...prevState,
              user_comments: e.target.value,
            }))
          }
          inputMode="textarea"
          rows="3"
          height="100px"
        />
      </div>
    </div>
  );
}

export default CustomerDetails;
