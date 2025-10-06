import React, { useEffect, useState } from "react";
import useMakes from "@/src/hooks/useMake";
import useVariants from "@/src/hooks/useVariant";
import useModels from "@/src/hooks/useModel";
import ModalLoading from "@/components/Common/ModalLoading";
import separateNumber from "@/src/func/separateNumber";
import SelectiveMakes from "@/components/Common/Form/Selective/SelectiveMake";
import SelectiveModels from "@/components/Common/Form/Selective/SelectiveModel";
import Input2 from "@/components/Common/Form/Input2";
import SelectiveVariants from "@/components/Common/Form/Selective/SelectiveVariant";
import {Checkbox} from "@material-tailwind/react";

function Quote({
  className,
  setUpdatedQuoteDetails,
  updatedQuoteDetails,
  handleValue,
  removeSign,
  isUsedCarCheckbox,
  setIsUsedCarCheckbox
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
    if (Makes) {
      setMakes(Makes.data.auto_makes.data);
      setModels(Models?.data.auto_models.data);
      setVariants(Variants?.data?.auto_variants.data);
      setListData((prev) => ({
        ...prev,
        makes: Makes.data.auto_makes.data,
        models: Models?.data.auto_models.data,
        variants: Variants?.data.auto_variants.data,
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
          <div className="flex items-center gap-2">
            <Checkbox
              className="checked:bg-brandBlue"
              checked={isUsedCarCheckbox}
              onChange={() => {
                setIsUsedCarCheckbox((prevState) => (!prevState))
              }}
            />
            <label htmlFor='used-car-checkbox' className="text-[#323536]">Used Car</label>
          </div>
          {isUsedCarCheckbox ? (
              <Input2
                  setState={setUpdatedQuoteDetails}
                  onChange={(e) =>
                      setUpdatedQuoteDetails((prevState) => ({
                        ...prevState,
                        price: e.target.value,
                        variant: null,
                        idVariant: null,
                        auto_variant_id: null,
                      }))
                  }
                  value={separateNumber(updatedQuoteDetails?.price)}
                  placeholder="Price"
                  inputMode="numeric"
              />
          ) : (
              <SelectiveVariants
                  type={"Selective"}
                  placeholder={"Variant"}
                  formData={{...updatedQuoteDetails, is_new: true}}
                  setFormData={setUpdatedQuoteDetails}
                  listData={listData}
                  setVariants={setVariants}
                  variants={variants}
              />
          )}
        </div>
        <div className="grid grid-cols-2">
          <div className="flex items-center gap-2">
            <input type="checkbox" id='ev-checkbox' checked={updatedQuoteDetails.is_ev} onClick={()=>{setUpdatedQuoteDetails((prevState=>({
              ...prevState,
              is_ev: !prevState.is_ev
            })))}} />
            <label htmlFor='ev-checkbox' className="text-[#323536]">This is an EV (Electric Vehicle)</label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id='trade-in-checkbox' checked={updatedQuoteDetails.is_trade_in} onClick={()=>{setUpdatedQuoteDetails((prevState=>({
              ...prevState,
              is_trade_in: !prevState.is_trade_in
            })))}} />
            <label htmlFor='trade-in-checkbox' className="text-[#323536]">Trade-in</label>
          </div>
        </div>
      </div>
      <ModalLoading
        open={isMakesFetching || isModelsFetching || isVariantsFetching}
        close={isMakesFetching || isModelsFetching || isVariantsFetching}
      />
    </>
  );
}

export default Quote;
