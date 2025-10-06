import SelectiveData from "./Context";
import { useContext } from "react";
import SelectedIcon from "@/components/Icon/Selected";
import CheckBox from "./CheckBox";
import SelectiveMakes from "../Form/Selective/SelectiveMake";
import SelectiveModels from "../Form/Selective/SelectiveModel";
import PriceInput from "../Form/PriceInput";
import Input1 from "../Form/Input1";
import separateNumber from "@/src/func/separateNumber";
import removeSign from "@/src/func/removeSign";

function UsedCar({ handleIs_EV_Selected }) {
  const selectiveContext = useContext(SelectiveData);
  return (
    <>
      <div
        className={`flex flex-col ${
          selectiveContext.NewQuote ? "gap-12px" : ""
        }`}
      >
        <div
          className={`grid grid-rows-1 gap-x-10px  w-full  lg:grid-cols-3 ${
            selectiveContext.NewQuote ? "gap-12px" : ""
          } `}
        >
          <SelectiveMakes
            type={"Selective"}
            placeholder={"Make"}
            formData={selectiveContext.formData}
            setFormData={selectiveContext.setFormData}
            listData={selectiveContext.listData}
            setMakes={selectiveContext.setMakes}
            makes={selectiveContext.makes}
            error={selectiveContext.errors.make}
            isLanding
            NewQuote={selectiveContext.NewQuote}
          />
          <SelectiveModels
            type={"Selective"}
            placeholder={"Model"}
            formData={selectiveContext.formData}
            setFormData={selectiveContext.setFormData}
            listData={selectiveContext.listData}
            setModels={selectiveContext.setModels}
            models={selectiveContext.models}
            error={selectiveContext.errors.model}
            isLanding
            NewQuote={selectiveContext.NewQuote}
          />
          <PriceInput
            setState={selectiveContext.setFormData}
            onChange={(e) => {
              if (removeSign(e.target.value) <= 2000000) {
                selectiveContext.setFormData((prevState) => ({
                  ...prevState,
                  price: separateNumber(e.target.value),
                }));
              }
            }}
            value={selectiveContext.formData.price}
            placeholder="Price"
            inputMode="numeric"
            error={selectiveContext.errors.price}
            isLanding
            NewQuote={selectiveContext.NewQuote}
            maxLength="15"
          />
        </div>
        <div
          className={`flex w-full items-center ${
            selectiveContext.NewQuote ? "" : "mb-2"
          }`}
        >
          <CheckBox
            is={selectiveContext.formData.is_ev}
            onClick={handleIs_EV_Selected}
          />
          <span className="text-14px font-medium text-brandBlack-300 ml-1">
            This is an EV (Electric Vehicle)
          </span>
        </div>
        <div
          className={`${selectiveContext.NewQuote ? "hidden" : "h-[20px]"} `}
        ></div>
      </div>
    </>
  );
}

export default UsedCar;
