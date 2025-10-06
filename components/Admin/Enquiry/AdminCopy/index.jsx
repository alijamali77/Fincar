import { useState } from "react";
import CustomerDetailsCopy from "../../../Common/CustomerDetails/CustomerDetails";
import ModalLoading from "@/components/Common/ModalLoading";
import ValidateField from "@/src/func/ValidateField";
import { emailRegex, phoneRegex } from "@/src/regex/Regexes";
import removeSign from "@/src/func/removeSign";
import QuoteDetails from "@/components/Common/QuoteDetails/QuoteDetails";
import Button from "@/components/Common/Button";

function AdminCopy({ query, setQuery, id }) {
  let first_name, last_name;

  if (typeof query?.customer?.name === "string") {
    [first_name, last_name] = query.customer.name.split(" ");
  }
  const [disableUpade, setDisableUpade] = useState(true);
  const [quoteDetails, setQuoteDetails] = useState({
    ...query.quote,
    make: query?.quote?.auto_make_name,
    model: query?.quote?.auto_model_name,
    variant: query?.quote?.make_model_variant_name,
  });
 
  const [updatedQuoteDetails, setUpdatedQuoteDetails] = useState({
    ...query.quote,
    make: query?.quote?.auto_make_name,
    model: query?.quote?.auto_model_name,
    variant: query?.quote?.auto_variant_name,
  });

  const [updateCustomerDetials, setUpdateCustomerDetails] = useState({
    ...query.customer,
    first_name,
    last_name,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({
    
  });

  // const handleUpdateButton = (open, loading) => {
  //   const quoteDetails = document.getElementById("quoteDetails");
  //   let sendComment = {
  //     comments: comment,
  //   };

  //   if (disableUpade) {
  //     quoteDetails.scrollIntoView({ behavior: "smooth" });
  //   } else {
  //     const token = `Bearer ${localStorage.getItem("access_token")}`;
  //     loading(true);
  //     fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/quote-add-comments`, {
  //       method: "POST",
  //       headers: {
  //         "content-type": "application/json",
  //         authorization: token,
  //       },
  //       body: JSON.stringify(sendComment),
  //     })
  //       .then((responsive) => responsive.json())
  //       .then((data) => {
  //         loading(false);
  //         if (!data.meta.error) {
  //           open(true);
  //           setDisableUpade(true);
  //         } else {
  //           console.log("error is:", data.meta.error);
  //         }
  //       })
  //       .catch((error) => console.log("error is:", error));
  //   }
  // };

  const handleNumbers = (number, placeholder) => {
    let value;

    value = number?.toString().replace(/[^0-9]/g, "");
    value = value?.replace(/^0\d+/, "");
    value = value?.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    return value;
  };
  const handleNumbers2 = (number) => {
    // let [integer, fractional] = num && num.toString().split(".");
    // integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    // let value = fractional ? `${integer}.${fractional}` : integer;

    let value = number?.toString().replace(/[^0-9.]/g, "");
    value = value?.replace(/^0\d+/, "");
    value = value?.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    return value;
  };

  const handleValue = (value, placeholder) => {
    let inputValue = handleNumbers(value, placeholder);

    switch (placeholder) {
      case "Average Annual KMs":
        inputValue = `${inputValue} KM`;
        break;
      case "Salary(before tax)":
        inputValue = `$${inputValue}`;
        break;
      case "Example Interest Rate":
        inputValue = `%${handleNumbers2(value)}`;
        break;
      default:
        inputValue = `$${value}`;
        break;
    }

    inputValue =
      inputValue === "$" ||
      inputValue === " KM" ||
      inputValue === " %" ||
      inputValue === "$ KM"
        ? ""
        : inputValue;
    return inputValue;
  };

  const handleUpdate = async () => {
    setErrors(null);

    const result = await ValidateField(
      "email",
      updateCustomerDetials.email,
      emailRegex
    );
    const result2 = await ValidateField(
      "phone number",
      updateCustomerDetials.mobile,
      phoneRegex
    );

    // setErrors({
    //   email:result,
    //   mobile: result2
    // })

    // console.log(result,result2);

    const equal =
      JSON.stringify(updatedQuoteDetails) === JSON.stringify(quoteDetails);

    if (equal) {
      setDisableUpade(true);
    } else {
      let access_token = localStorage.getItem("admin_token");

      let token = `Bearer ${access_token}`;

      const updateQuote = { ...updateCustomerDetials, ...updatedQuoteDetails };

      setIsLoading(true);
      fetch(
        `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/enquiry-details/${id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            accept: "application/json",
            authorization: token,
          },
          body: JSON.stringify(updateQuote),
        }
      )
        .then((res) => res.json())
        .then((data) => {
          setIsLoading(false);
          setQuery(data.data);
          // if (!data.meta.error) {
          //   setQuery(data.data.lead),
          //     setQuoteDetails({ ...updatedQuoteDetails });
          //   setDisableUpdate(false);
          // } else {
          //   setErrors(data.data);
          // }
        })
        .catch((error) => console.log("error is:", error));
    }
  };

  return (
    <>
      <QuoteDetails
        quoteDetails={quoteDetails}
        setQuoteDetails={setQuoteDetails}
        setUpdatedQuoteDetails={setUpdatedQuoteDetails}
        updatedQuoteDetails={updatedQuoteDetails}
        setErrors={setErrors}
        handleValue={handleValue}
        removeSign={removeSign}
        AdminCopy
      />
      <CustomerDetailsCopy
        setUpdateCustomerDetails={setUpdateCustomerDetails}
        updateCustomerDetials={updateCustomerDetials}
        errors={errors}
      />
      {/* {errors &&
        Object.values(errors).map((error) => (
          <span className="text-12px text-red-600 ">{error}</span>
        ))} */}
      <Button
        className="text-brandBlue bg-white border border-brandBlue  lg:order-1"
        onClick={handleUpdate}
      >
        Save changes
      </Button>
      <ModalLoading open={isLoading} close={isLoading} />
    </>
  );
}

export default AdminCopy;
