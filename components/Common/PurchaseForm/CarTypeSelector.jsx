import SelectedIcon from "@/components/Icon/Selected";
import { useContext, useState } from "react";
import SelectiveData from "./Context";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

function CarTypeSelector({ handleNewCar, handleUsedCar ,className}) {
  const selectiveContext = useContext(SelectiveData);
  return (
    <div className={className}>
      <div className="w-full tracking-0.1 justify-center items-center flex rounded-4px py-1 cursor-pointer">
        <div
          className={`w-full px-3 py-2.5 justify-center items-center inline-flex  rounded-l-md ${
            selectiveContext.formData.is_new
              ? "bg-brandBlue text-white border-brandBlue border hover:bg-brandBlue-100 hover:text-brandZinc hover:border-brandBlue-100"
              : "text-brandZinc border-brandNeutral border hover:bg-slate-100 "
          }`}
          onClick={handleNewCar}
        >
          {/* newCar */}

          {selectiveContext.formData.is_new && (
            <FontAwesomeIcon icon={faCheck} className="text-[18px]" />
          )}

          <span className=" text-14px font-medium  ml-2 ">New Car</span>
        </div>
        <div className="w-full">
          <div
            className={`px-3 py-2.5 w-full justify-center items-center flex  rounded-r-md ${
              !selectiveContext.formData.is_new
                ? "bg-brandBlue text-white border-brandBlue border hover:bg-brandBlue-100 hover:text-brandZinc hover:border-brandBlue-100"
                : "text-brandZinc border-brandNeutral border hover:bg-slate-100"
            }`}
            onClick={handleUsedCar}
          >
            {/* used car */}

            {!selectiveContext.formData.is_new && (
              <FontAwesomeIcon icon={faCheck} className="text-[18px]" />
            )}
            <span className=" text-14px font-medium  ml-2 ">Used Car/Choose Price</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarTypeSelector;
