import { useEffect, useState } from "react";
import Quote from "./Quote";
import AdvancedQuote from "./AdvancedQuote";
import separateNumber from "@/src/func/separateNumber";
import { useQueryClient } from "react-query";
import CreateLodgeModal from "@/components/CustomizeNovatedLease/CreateAccount/CreateLodgeModal";
import { Button } from "react-scroll";
import ModalLoading from "@/components/Common/ModalLoading";
import PlainImg from "@/components/Common/PlainImg";

function QuoteDetails({
  quoteDetails,
  setUpdatedQuoteDetails,
  updatedQuoteDetails,
  errors,
  setErrors,
  setSendEnquiry,
  handleComment,
  comment,
  sendEnquiry,
  handleUpdateButton,
  handleSendEnquiry,
  AdminCopy,
  handleSubmit,
  createMode,
  isUsedCarCheckbox,
  setIsUsedCarCheckbox
}) {

  const queryClient = useQueryClient();

  const handleValue = (value, placeholder) => {
    let inputValue
    if (value === 0) {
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

  return (
    <div
      className=" p-20px rounded-8px shadow-Elevation  gap-30px flex flex-col"
      id="quoteDetails"
    >
      <div className="flex items-center justify-between">
        <div className="flex gap-10px">
          <PlainImg src="/img/Icon/ballot.svg" />
          <h3 className="text-brandBlue text-28px font-semibold leading-36px ">
            Quote details
          </h3>
        </div>
        {!createMode && (
          <Button
            onClick={handleSubmit}
            type="close"
            className={"shadow-Elevation hover:bg-gray-400 rounded-4px text tracking-0.1  border border-brandBlue text-brandBlue text-14px font-roboto font-extrabold text-center px-24px h-50px flex justify-center items-center w-max"}
          >
            Save
          </Button>
        )}
      </div>

      <Quote
        quoteDetails={quoteDetails}
        setUpdatedQuoteDetails={setUpdatedQuoteDetails}
        updatedQuoteDetails={updatedQuoteDetails}
        handleValue={handleValue}
        removeSign={removeSign}
        isUsedCarCheckbox={isUsedCarCheckbox}
        setIsUsedCarCheckbox={setIsUsedCarCheckbox}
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
    </div>
  );
}

export default QuoteDetails;
