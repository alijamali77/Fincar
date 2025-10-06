import { useEffect, useState } from "react";
import useMakes from "@/src/hooks/useMake";
import useVariants from "@/src/hooks/useVariant";
import useModels from "@/src/hooks/useModel";
import ModalLoading from "@/components/Common/ModalLoading";
import SelectiveMakes from "../Form/Selective/SelectiveMake";
import SelectiveModels from "../Form/Selective/SelectiveModel";
import PriceInput from "../Form/PriceInput";
import SelectiveVariants from "../Form/Selective/SelectiveVariant";
import Input2 from "../Form/Input2";
import separateNumber from "@/src/func/separateNumber";

function Quote({
  className,
  setUpdatedQuoteDetails,
  updatedQuoteDetails,
  handleValue,
  removeSign,
}) {
  const [makes, setMakes] = useState([]);
  const [models, setModels] = useState([]);
  const [variants, setVariants] = useState([]);
  const [listData, setListData] = useState({});

  const {
    data: Makes,
    isLoading: isMakesLoading,
    isFetching: isMakesFetching,
  } = useMakes();

  const {
    data: Models,
    isLoading: isModelsLoading,
    isFetching: isModelsFetching,
  } = useModels(updatedQuoteDetails?.auto_make_id);

  const {
    data: Variants,
    isLoading: isVariantsLoading,
    isFetching: isVariantsFetching,
  } = useVariants(updatedQuoteDetails?.auto_model_id);

  useEffect(() => {
    if (Makes && Models && Variants) {
      setMakes(Makes.data.auto_makes.data);
      setModels(Models.data.auto_models.data);
      setVariants(Variants.data.auto_variants.data);
      setListData((prev) => ({
        ...prev,
        makes: Makes.data.auto_makes.data,
        models: Models.data.auto_models.data,
        variants: Variants.data.auto_variants.data,
      }));
    }
  }, [Makes, Models, Variants]);


  return (
    <>
      <div className="flex flex-col gap-x-10px gap-y-24px">
        <div className="grid grid-rows-3 gap-24px lg:gap-10px lg:grid-cols-3 lg:grid-rows-1">
          <SelectiveMakes
            type={"Selective"}
            placeholder={"Make"}
            formData={updatedQuoteDetails}
            setFormData={setUpdatedQuoteDetails}
            listData={listData}
            setMakes={setMakes}
            makes={makes}
          />
          <SelectiveModels
            type={"Selective"}
            placeholder={"Model"}
            formData={updatedQuoteDetails}
            setFormData={setUpdatedQuoteDetails}
            listData={listData}
            setModels={setModels}
            models={models}
          />
          {!updatedQuoteDetails?.is_new ? (
            <Input2
              setState={setUpdatedQuoteDetails}
              onChange={(e) =>
                setUpdatedQuoteDetails((prevState) => ({
                  ...prevState,
                  price: e.target.value,
                }))
              }
              value={separateNumber(updatedQuoteDetails?.price)}
              placeholder="price"
              inputMode="numeric"
            />
          ) : (
            <SelectiveVariants
              type={"Selective"}
              placeholder={"Variant"}
              formData={updatedQuoteDetails}
              setFormData={setUpdatedQuoteDetails}
              listData={listData}
              setVariants={setVariants}
              variants={variants}
            />
          )}
        </div>
        <Input2
          placeholder="Average Annual KMs"
          value={handleValue(updatedQuoteDetails.avg_km, "Average Annual KMs")}
          onChange={(e) =>
            setUpdatedQuoteDetails((prevState) => ({
              ...prevState,
              avg_km: removeSign(e.target.value),
            }))
          }
          handleRemove={(e) => {
            if (e.key === "Backspace") {
              setUpdatedQuoteDetails((prevState) => ({
                ...prevState,
                avg_km: e.target.value.slice(0, -4),
              }));
            }
            // console.log("avg_km",e.target.value.slice(0,-4))
          }}
          inputMode="numeric"
        />{" "}
        <Input2
          placeholder="Salary(before tax)"
          value={handleValue(updatedQuoteDetails.salary, "Salary(before tax)")}
          onChange={(e) =>
            setUpdatedQuoteDetails((prevState) => ({
              ...prevState,
              salary: removeSign(e.target.value),
            }))
          }
          inputMode="numeric"
        />
      </div>
      <ModalLoading
        open={isMakesFetching || isModelsFetching || isVariantsFetching}
        close={isMakesFetching || isModelsFetching || isVariantsFetching}
      />
    </>
  );
}

export default Quote;
