import { useEffect, useState } from "react";
import Button from "./Form/Button";
import ModalLoading from "../ModalLoading";
import PlainImg from "../PlainImg";
import Quote from "./Quote";
import AdvancedQuote from "./AdvancedQuote";
import separateNumber from "@/src/func/separateNumber";
import { useQueryClient } from "react-query";
import CreateLodgeModal from "@/components/CustomizeNovatedLease/CreateAccount/CreateLodgeModal";

function QuoteDetails({
  setDisableUpade,
  quoteDetails,
  setQuoteDetails,
  setData,
  setUpdatedQuoteDetails,
  updatedQuoteDetails,
  data,
  errors,
  setErrors,
  setSendEnquiry,
  handleComment,
  comment,
  sendEnquiry,
  handleUpdateButton,
  handleSendEnquiry,
  id,
  ViewQuote,
  AdminCopy,
  disableUpade,
  isPreliminaryPage,
  handleUpdateEnquiry
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [openLodgeModal, setOpenLodgeModal] = useState(false);

  const queryClient = useQueryClient();

  const handleValue = (value, placeholder) => {
    let inputValue
    if(value === 0 ){
      inputValue = 0
    } else {
      inputValue = separateNumber(value);
    }
    

    switch (placeholder) {
      case "Average Annual KMs":
        inputValue = `${inputValue} KM`;
        break;
      case "Salary(before tax)":
        inputValue = `$${inputValue}`;
        break;
      case "Example Interest Rate":
        inputValue = `${inputValue}%`;
        break;
      default:
        inputValue = `$${inputValue}`;
        break;
    }

    inputValue =
      inputValue === "$" ||
      inputValue === " KM" ||
      inputValue === "%" ||
      inputValue === "$ KM"
        ? ""
        : inputValue;
    return inputValue;
  };
  const removeSign = (number) => {
    return number.replace(/[$,KM%\s]/g, "");
  };


  const handleUpdate = () => {
    setErrors(null);

    const equal =
      JSON.stringify(updatedQuoteDetails) === JSON.stringify(quoteDetails);

    if (equal) {
      setDisableUpade(true);
    } else {
      let access_token = localStorage.getItem("access_token");
      let lodge_token = localStorage.getItem("lodge_token");
      let token = `Bearer ${access_token || lodge_token}`;
      setUpdatedQuoteDetails((prev) => ({
        ...prev,
        salary: prev.salary.replace(/[$,]/g, ""),
      }));
      
      if(access_token || lodge_token){
        setIsLoading(true);

        if (ViewQuote) {
         
          fetch(
            `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/user-quotes/${id}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                accept: "application/json",
                authorization: token,
              },
              body: JSON.stringify(updatedQuoteDetails),
            }
          )
            .then((res) => res.json())
            .then((data) => {
              setIsLoading(false);
              if (!data.meta.error) {
                setQuoteDetails(() => ({
                  ...data?.data?.lead,
                  make: data?.data?.lead.auto_make_name,
                  model: data?.data?.lead.auto_model_name,
                  variant: data?.data?.lead.auto_variant_name,
                }));
                setUpdatedQuoteDetails(() => ({
                  ...data?.data?.lead,
                  make: data?.data?.lead.auto_make_name,
                  model: data?.data?.lead.auto_model_name,
                  variant: data?.data?.lead.auto_variant_name,
                }));
                // setDisableUpdate(false);
              } else {
                setErrors(data.data);
              }
            })
            .catch((error) => console.log("error is:", error));
        } else {
           const url = isPreliminaryPage ? `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/temporary-quote-update/${quoteDetails.id}` : `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/preliminary-quote-update`
          fetch(
            url,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                accept: "application/json",
                authorization: token,
              },
              body: JSON.stringify(updatedQuoteDetails),
            }
          )
            .then((res) => res.json())
            .then((data) => {
              setIsLoading(false);
              if (!data.meta.error) {
                setData(data.data.lead);
                setQuoteDetails(() => ({
                  ...data?.data?.lead,
                  make: data?.data?.lead.auto_make_name,
                  model: data?.data?.lead.auto_model_name,
                  variant: data?.data?.lead.auto_variant_name,
                }));
                setUpdatedQuoteDetails(() => ({
                  ...data?.data?.lead,
                  make: data?.data?.lead.auto_make_name,
                  model: data?.data?.lead.auto_model_name,
                  variant: data?.data?.lead.auto_variant_name,
                }));
                queryClient.invalidateQueries({ queryKey: ["fetch-pdf"], exact: false });
                // setDisableUpdate(false);
              } else {
                setErrors(data.data);
              }
            })
            .catch((error) => console.log("error is:", error));
        }
      } else {
        setOpenLodgeModal(true)
      }
     
    }
  };

  return (
    <div
      className=" p-20px rounded-8px shadow-Elevation  gap-30px flex flex-col"
      id="quoteDetails"
    >
      <div className="flex gap-10px">
        <PlainImg src="/img/Icon/ballot.svg" />
        <h3 className="text-brandBlue text-28px font-semibold leading-36px ">
          Quote details
        </h3>
      </div>
      <Quote
        quoteDetails={quoteDetails}
        setUpdatedQuoteDetails={setUpdatedQuoteDetails}
        updatedQuoteDetails={updatedQuoteDetails}
        handleValue={handleValue}
        removeSign={removeSign}
      />
      <AdvancedQuote
        quoteDetails={quoteDetails}
        setUpdatedQuoteDetails={setUpdatedQuoteDetails}
        updatedQuoteDetails={updatedQuoteDetails}
        handleValue={handleValue}
        removeSign={removeSign}
        setSendEnquiry={setSendEnquiry}
        handleComment={handleComment}
        comment={comment}
        sendEnquiry={sendEnquiry}
        handleSendEnquiry={handleSendEnquiry}
        handleUpdateButton={handleUpdateButton}
        AdminCopy={AdminCopy}

      />
      {errors &&
        Object.values(errors).map((error) => (
          <span className="text-12px text-red-600 ">{error}</span>
        ))}
      {!AdminCopy && (
        <Button onClick={handleUpdateEnquiry || handleUpdate} type="update" disabled={disableUpade}>
          Update
        </Button>
      )}
      <ModalLoading open={isLoading} close={isLoading} />
      <CreateLodgeModal
          open={openLodgeModal}
          closeModal={() => setOpenLodgeModal(false)}
          handleUpdateButton={handleUpdate}
          quoteDetails={quoteDetails}
        />
    </div>
  );
}

export default QuoteDetails;
