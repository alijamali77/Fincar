import SubHeader from "./SubHeader";
import SubmitButton from "./SubmitButton";
import Header from "./Header";
import TrustedBy from "./TrustedBy";
import CarTypeSelector from "./CarTypeSelector";
import { useState, useEffect } from "react";
import SelectiveData from "./Context";
import ModalLoading from "@/components/Common/ModalLoading";
import Input1 from "../Form/Input1";
import dynamic from "next/dynamic";
import ErroMessage from "../ErrorMessage";
import ValidateField from "@/src/func/ValidateField";
import useMakes from "@/src/hooks/useMake";
import useModels from "@/src/hooks/useModel";
import useVariants from "@/src/hooks/useVariant";
import separateNumber from "@/src/func/separateNumber";
import Text3 from "../Typography/Text3";
import NewCar from "./NewCar";
import removeSign from "@/src/func/removeSign";

// const NewCar = dynamic(() => import("./NewCar"), {
//   loading: () => <Text3 className="text-brandBlue py-3">Loading...</Text3>,
//   ssr: false,
// });
const UsedCar = dynamic(() => import("./UsedCar"), {
  loading: () => <Text3 className="text-brandBlack py-3">Loading...</Text3>,
  ssr: false,
});

function FormContainer({
  NewQuote,
  setTab,
  company,
  formData,
  setFormData,
  onClick,
  isSaving,
  showTrustedBy,
  children,
}) {
  const [isSubmitClicked, setIsSubmitClicked] = useState(0);
  const [error, setError] = useState(false);
  const [price, setPrice] = useState("");
  const [makes, setMakes] = useState([]);
  const [models, setModels] = useState([]);
  const [variants, setVariants] = useState([]);
  const [listData, setListData] = useState({});
  const [errorMessage, setErrorMessage] = useState();
  const [errors, setErrors] = useState({
    make: { valid: true, message: "Input is valid." },
    model: { valid: true, message: "Input is valid." },
    variant: { valid: true, message: "Input is valid." },
    salary: { valid: true, message: "Input is valid." },
    avg_km: { valid: true, message: "Input is valid." },
    price: { valid: true, message: "Input is valid." },
  });

  const [disabled, setDisabled] = useState(true);

  const handleIs_EV_Selected = () => {
    setFormData((prevState) => ({
      ...prevState,
      is_ev: !formData.is_ev,
    }));
  };

  const handleIs_FBT_Selected = () => {
    setFormData((prevState) => ({
      ...prevState,
      FBT: !formData.FBT,
    }));
  };
  const handleIs_Co2 = () => {
    setFormData((prevState) => ({
      ...prevState,
      Co2: !formData.Co2,
    }));
  };

  const handleNewCar = () => {
    setError(false);
    setFormData((prevState) => ({
      ...prevState,
      make: null,
      model: null,
      variant: null,
      idMake: null,
      idModel: null,
      idVariant: null,
      is_ev: false,
      is_new: true,
    }));
    setTab && setTab("UsedCar");
  };

  const handleUsedCar = () => {
    setError(false);
    setFormData((prevState) => ({
      ...prevState,
      make: null,
      model: null,
      variant: null,
      idMake: null,
      idModel: null,
      idVariant: null,
      is_new: false,
    }));
    setTab && setTab("UsedCar");
  };

  const handleTextInput = (e, type) => {
    let value = separateNumber(e.target.value);

    if (
      (type === "avg_km" && removeSign(e.target.value) <= 999999) ||
      (type === "salary" && removeSign(e.target.value) <= 2000000)
    ) {
      setFormData((prevState) => ({
        ...prevState,
        [type]: value,
      }));
    }
  };

  const handleDisable = async () => {
    // const newCar = Object.keys(formData).reduce((filteredValues, key) => {
    //   if (
    //     [
    //       "make",
    //       "model",
    //       "variant",
    //       "avg_km",
    //       "salary",
    //       "is_new",
    //       "is_ev",
    //     ].includes(key)
    //   ) {
    //     filteredValues[key] = formData[key];
    //   }
    //   return filteredValues;
    // }, {});
    // const usedCar = Object.keys(formData).reduce((filteredValues, key) => {
    //   if (
    //     [
    //       "make",
    //       "model",
    //       "price",
    //       "avg_km",
    //       "salary",
    //       "is_new",
    //       "is_ev",
    //     ].includes(key)
    //   ) {
    //     filteredValues[key] = formData[key];
    //   }
    //   return filteredValues;
    // }, {});
    // if (
    //   Object.keys(formData).length < 7 || formData.is_new
    //     ? Object.values(newCar).some(
    //         (options) => options === null || options === ""
    //       )
    //     : Object.values(usedCar).some(
    //         (options) => options === null || options === ""
    //       )
    // ) {
    //   setDisabled(true);
    // } else {
    //   setDisabled(false);
    // }
    // const isClicked = await isSubmitClicked
    // if (isClicked) {
    //   await isEmpty();
    //   const isNotValid = Object.values(errors).some(
    //     (error) => error.valid !== true
    //   );
    //   console.log(Object.values(errors), isNotValid);
    //   isNotValid ? setDisabled(true) : setDisabled(true);
    // }
  };

  useEffect(() => {
    if (isSubmitClicked) {
      setError(true);
      setErrorMessage("");
      isEmpty();
    }
  }, [isSubmitClicked]);

  useEffect(() => {
    if (isSubmitClicked) {
      isEmpty();
    }
  }, [formData]);

  const {
    data: Makes,
    error: errorMake,
    isFetching: isMakeFetching,
  } = useMakes(formData.FBT, formData.Co2);

  const {
    data: Models,
    error: errorModel,
    isFetching: isModelFetching,
  } = useModels(formData.idMake, formData.is_new, formData.FBT, formData.Co2);

  const {
    data: Variants,
    error: errorVariant,
    isFetching: isVariantFetching,
  } = useVariants(formData.idModel, formData.FBT, formData.Co2);

  useEffect(() => {
    setMakes(Makes?.data.auto_makes.data);
    setModels(Models?.data.auto_models.data);
    setVariants(Variants?.data.auto_variants.data);

    setListData({
      makes: Makes?.data?.auto_makes.data,
      models: Models?.data?.auto_models?.data || [],
      variants: Variants?.data?.auto_variants?.data || [],
    });

    if (errorMake || errorModel || errorVariant) {
      console.log("Error is:", errorMake || errorModel || errorVariant);
    }
  }, [Makes, Models, Variants]);

  useEffect(() => {
    const makes = Makes?.data.auto_makes.data;
    const models = Models?.data.auto_models.data;
    const variants = Variants?.data.auto_variants.data;
    if (formData.make && formData.FBT && makes) {
      const isFBT = makes?.find((make) => make.name === formData.make);

      if (!isFBT) {
        setFormData((prev) => ({
          ...prev,
          make: "",
          idMake: "",
          model: "",
          idModel: "",
          variant: "",
          idVariant: "",
        }));
      }
    }
    if (formData.model && formData.FBT && models) {
      const isFBT = models?.find((model) => model.name === formData.model);

      if (!isFBT) {
        setFormData((prev) => ({
          ...prev,
          model: "",
          idModel: "",
          variant: "",
          idVariant: "",
        }));
      }
    }
    if (formData.variant && formData.FBT && variants) {
      const isFBT = variants?.find(
        (variant) => variant.name === formData.variant
      );

      if (!isFBT) {
        setFormData((prev) => ({
          ...prev,
          variant: "",
          idVariant: "",
        }));
      }
    }
  }, [formData.Co2, Makes, Models, Variants]);
  useEffect(() => {
    const makes = Makes?.data.auto_makes.data;
    const models = Models?.data.auto_models.data;
    const variants = Variants?.data.auto_variants.data;
    if (formData.make && formData.Co2 && makes) {
      const isCo2 = makes?.find((make) => make.name === formData.make);

      if (!isCo2) {
        setFormData((prev) => ({
          ...prev,
          make: "",
          idMake: "",
          model: "",
          idModel: "",
          variant: "",
          idVariant: "",
        }));
      }
    }
    if (formData.model && formData.Co2 && models) {
      const isCo2 = models?.find((model) => model.name === formData.model);

      if (!isCo2) {
        setFormData((prev) => ({
          ...prev,
          model: "",
          idModel: "",
          variant: "",
          idVariant: "",
        }));
      }
    }
    if (formData.variant && formData.Co2 && variants) {
      const isCo2 = variants?.find(
        (variant) => variant.name === formData.variant
      );

      if (!isCo2) {
        setFormData((prev) => ({
          ...prev,
          variant: "",
          idVariant: "",
        }));
      }
    }
  }, [formData.Co2, Makes, Models, Variants]);

  useEffect(() => {
    window.addEventListener("beforeunload", () => {
      localStorage.removeItem("landingData");
    });

    const landingData = JSON.parse(localStorage.getItem("landingData"));

    if (landingData && !NewQuote) {
      setFormData((prevState) => ({
        ...prevState,
        FBT: landingData?.FBT,
        avg_km: separateNumber(landingData.avg_km),
        salary: separateNumber(landingData.salary),
        make: landingData.make,
        model: landingData.model,
        variant: landingData.variant,
        price: separateNumber(landingData.price),
        idMake: landingData.auto_make_id,
        idModel: landingData.auto_model_id,
        idVariant: landingData.auto_variant_id,
        is_ev: landingData.is_ev,
        is_new: landingData.is_new,
      }));
    }
  }, []);

  const isEmpty = async () => {
    let checkField;

    if (formData?.is_new) {
      checkField = await {
        make: ValidateField("Make", formData.make),
        model: ValidateField("Model", formData.model),
        variant: ValidateField("Variant", formData.variant),
        salary: ValidateField("Salary", formData.salary),
        avg_km: ValidateField("Average annual KMs", formData.avg_km),
      };
    } else {
      checkField = await {
        make: ValidateField("Make", formData.make),
        model: ValidateField("Model", formData.model),
        salary: ValidateField("Salary", formData.salary),
        avg_km: ValidateField("Average annual KMs", formData.avg_km),
        price: ValidateField("Price", formData.price),
      };
    }

    const isNotValid = await Object.values(checkField).some(
      (error) => error.valid !== true
    );

    isNotValid ? setDisabled(true) : setDisabled(false);

    setErrors((prev) => ({
      ...prev,
      ...checkField,
    }));

    return isNotValid;
  };

  return (
    <SelectiveData.Provider
      value={{
        formData,
        setFormData,
        isSubmitClicked,
        setIsSubmitClicked,
        error,
        price,
        setPrice,
        makes,
        models,
        variants,
        setMakes,
        setModels,
        setVariants,
        listData,
        setListData,
        errors,
        NewQuote,
      }}
    >
      <div className=" px-[15px] sm:px-20px py-40px font-roboto tracking-0.1 lg:px-30px lg:py-[40px]  bg-brandWhite rounded shadow-light flex flex-col justify-center items-center">
        <div className="flex flex-col gap-10px lg:gap-20px mb-20px">
          <Header>{children}</Header>
          {NewQuote ? null : <SubHeader company={company} />}
        </div>
        <div
          className={`flex  w-full p-0   flex-col ${
            NewQuote ? "gap-12px " : ""
          }`}
        >
          <CarTypeSelector
            className={NewQuote ? "" : "mb-[22px]"}
            handleNewCar={handleNewCar}
            handleUsedCar={handleUsedCar}
          />
          {formData.is_new && (
            <NewCar
              handleIs_FBT_Selected={handleIs_FBT_Selected}
              handleIs_Co2={handleIs_Co2}
            />
          )}
          {!formData.is_new && (
            <UsedCar handleIs_EV_Selected={handleIs_EV_Selected} />
          )}

          <div
            className={`flex flex-col  font-roboto ${
              NewQuote ? "gap-12px" : ""
            }`}
          >
            <Input1
              placeholder={"Average Annual KMs"}
              type={"avg_km"}
              onChange={(e) => {
                handleTextInput(e, "avg_km");
              }}
              value={`${formData.avg_km ? formData.avg_km : ""}`}
              error={errors.avg_km}
              inputMode="numeric"
              isLanding={NewQuote ? false : true}
              maxLength="15"
            />
            <Input1
              placeholder={"Salary (before tax)"}
              onChange={(e) => handleTextInput(e, "salary")}
              type={"salary"}
              value={`$${formData.salary ? formData.salary : ""}`}
              error={errors.salary}
              errorMessage={errorMessage}
              inputMode="numeric"
              isLanding={NewQuote ? false : true}
              maxLength="15"
            />
          </div>
          {/* <div className={!NewQuote ? "h-[20px] my-2" : "hidden"}>{errorMessage && <ErroMessage>{errorMessage}</ErroMessage>}</div> */}

          <div className="mb-20px">
            <SubmitButton
              NewQuote={NewQuote}
              setErrorMessage={setErrorMessage}
              setErrors={setErrors}
              formData={formData}
              isSubmitClicked={isSubmitClicked}
              setIsSubmitClicked={setIsSubmitClicked}
              errors={errors}
              disabled={disabled}
              loading={isSaving}
              onClick={onClick}
              isEmpty={isEmpty}
              inputMode="numeric"
            />
          </div>
        </div>
        {
          showTrustedBy && <TrustedBy />
        }
      </div>
      <ModalLoading
        open={isMakeFetching || isModelFetching || isVariantFetching}
        close={isMakeFetching || isModelFetching || isVariantFetching}
      />
    </SelectiveData.Provider>
  );
}

export default FormContainer;
