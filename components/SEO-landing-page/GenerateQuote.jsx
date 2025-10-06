import { useState, useEffect, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import SubmitButton from "../Common/PurchaseForm/SubmitButton";
import Header from "../Common/PurchaseForm/Header";
import TrustedBy from "../Common/PurchaseForm/TrustedBy";
import Input1 from "../Common/Form/Input1";

import ValidateField from "@/src/func/ValidateField";
import SelectiveVariants from "../Common/Form/Selective/SelectiveVariant";
import separateNumber from "@/src/func/separateNumber";
import ErroMessage from "../Common/ErrorMessage";
import SelectiveModels from "../Common/Form/Selective/SelectiveModel";

function GenerateQuote({
  variantsList,
  modelsList,
  className,
  make,
  model,
  formData,
  setFormData,
  setModels,
  setVariants,
  onClick,
  children,
  listData,
  SEO_make,
}) {
  const [isSubmitClicked, setIsSubmitClicked] = useState(0);
  const [errorMessage, setErrorMessage] = useState();
  const [errors, setErrors] = useState({
    variant: { valid: true, message: "Input is valid." },
    model: { valid: true, message: "Input is valid." },
    salary: { valid: true, message: "Input is valid." },
    avg_km: { valid: true, message: "Input is valid." },
  });
  const [disabled, setDisabled] = useState(true);

  const handleTextInput = useCallback(
    (e, type) => {
      const value = separateNumber(e.target.value);
      setFormData((prevState) => ({
        ...prevState,
        [type]: value,
      }));
    },
    [setFormData]
  );

  const handleDisable = useCallback(() => {
    const requiredFields = modelsList
      ? ["model", "variant", "avg_km", "salary", "is_new"]
      : ["variant", "avg_km", "salary", "is_new"];
    const isComplete = requiredFields.every(
      (field) => formData[field] !== null && formData[field] !== ""
    );

    setDisabled(!isComplete);
  }, [formData, modelsList]);

  useEffect(() => {
    if (isSubmitClicked) {
      isEmpty();
    }
  }, [isSubmitClicked, formData]);

  useEffect(() => {
    handleDisable();
  }, [formData, handleDisable]);

  const isEmpty = useCallback(() => {
    const checkFields = modelsList
      ? ["model", "variant", "salary", "avg_km"]
      : ["variant", "salary", "avg_km"];
    const newErrors = checkFields.reduce((acc, field) => {
      acc[field] = ValidateField(
        field.charAt(0).toUpperCase() + field.slice(1),
        formData[field]
      );
      return acc;
    }, {});
    setErrors(newErrors);
  }, [formData, modelsList]);

  return (
    <div
      className={`font-roboto tracking-0.1 px-20px py-30px bg-brandWhite rounded shadow-light flex flex-col justify-center items-center gap-20px ${className}`}
    >
      <div className="flex flex-col gap-10px lg:gap-20px">
        <Header SEO_page>{children}</Header>
      </div>
      <div className="flex w-full gap-12px flex-col">
        <div className="flex flex-col gap-12px font-roboto">
          <Input1
            placeholder="Average Annual KMs"
            type="avg_km"
            onChange={(e) => handleTextInput(e, "avg_km")}
            value={formData.avg_km || ""}
            error={errors.avg_km}
            inputMode="numeric"
          />
          <Input1
            placeholder="Salary (before tax)"
            onChange={(e) => handleTextInput(e, "salary")}
            type="salary"
            value={`$${formData.salary || ""}`}
            error={errors.salary}
            inputMode="numeric"
          />
        </div>
        {SEO_make && (
          <SelectiveModels
            placeholder="Model"
            formData={formData}
            setFormData={setFormData}
            setModels={setModels}
            listData={listData}
            models={modelsList}
            error={errors.model}
            isLanding
            isSEO_landing
          />
        )}
        <SelectiveVariants
          type="Selective"
          placeholder="Variant"
          formData={formData}
          setFormData={setFormData}
          setVariants={setVariants}
          listData={listData}
          variants={variantsList}
          error={errors.variant}
          isLanding
          isSEO_landing
        />
        {errorMessage && <ErroMessage>{errorMessage}</ErroMessage>}
        <div className="mt-10px">
          <SubmitButton
            setErrorMessage={setErrorMessage}
            formData={formData}
            isSubmitClicked={isSubmitClicked}
            setIsSubmitClicked={setIsSubmitClicked}
            errors={errors}
            handleDisable={handleDisable}
            disabled={disabled}
            onClick={onClick}
            isEmpty={isEmpty}
            inputMode="numeric"
            SEO_page
          >
            Generate {make} {model} Novated Lease Quote
          </SubmitButton>
        </div>
      </div>
      <TrustedBy />
    </div>
  );
}

export default GenerateQuote;
