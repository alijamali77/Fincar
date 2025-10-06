import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SelectiveMakes from "../Form/Selective/SelectiveMake";
import SelectiveModels from "../Form/Selective/SelectiveModel";
import SelectiveVariants from "../Form/Selective/SelectiveVariant";
import CheckBox from "./CheckBox";
import SelectiveData from "./Context";
import { useContext, useEffect, useRef, useState } from "react";
import { Tooltip } from "react-tooltip";
import NextImage from "../NextImage";

function NewCar({ handleIs_FBT_Selected, handleIs_Co2 }) {
  const [showCo2Tooltip, setShowCo2Tooltip] = useState(false);
  const [showFBTTooltip, setShowFBTTooltip] = useState(false);
  const selectiveContext = useContext(SelectiveData);
  const refFBT = useRef();
  const refCo2 = useRef();
  let isLanding;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (refFBT.current && !refFBT.current.contains(event.target)) {
        setShowFBTTooltip(false);
      }
      if (refCo2.current && !refCo2.current.contains(event.target)) {
        setShowCo2Tooltip(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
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
        <SelectiveVariants
          type={"Selective"}
          placeholder={"Variant"}
          formData={selectiveContext.formData}
          setFormData={selectiveContext.setFormData}
          listData={selectiveContext.listData}
          setVariants={selectiveContext.setVariants}
          variants={selectiveContext.variants}
          error={selectiveContext.errors.variant}
          isLanding
          NewQuote={selectiveContext.NewQuote}
        />
      </div>
      <div
        data-tooltip-id="FBT-tooltip"
        data-tooltip-place="top"
        className={`flex w-fit items-center ${
          selectiveContext.NewQuote ? "" : "mb-2"
        }`}
      >
        <div>
          <CheckBox
            is={selectiveContext.formData.FBT}
            onClick={handleIs_FBT_Selected}
          />
          <Tooltip
            id="FBT-tooltip"
            style={{ backgroundColor: "white", color: "black" }}
            className="tooltip"
            opacity="1"
            place="top"
            isOpen={showFBTTooltip}
            globalEventOff="click"
            type="dark"
          >
            <div className="flex flex-col py-2">
              <h4 className="mb-2 text-14px font-semibold">
                You do not pay FBT if you provide private use of an electric car
                that meets all the following conditions:
              </h4>
              <ul className="list-disc space-y-1 text-12px  ml-6" type="square">
                <li>The car is a zero or low emissions vehicle</li>
                <li>
                  The first time the car is both held and used is on or after 1
                  July 2022
                </li>
                <li>
                  The car is used by a current employee or their associates
                  (such as family members)
                </li>
                <li>
                  Luxury car tax (LCT) has never been payable on the importation
                  or sale of the car.
                </li>
              </ul>
            </div>
          </Tooltip>
        </div>

        <span className="text-14px font-medium text-brandBlack-300 mx-1">
          Only show EV’s with FBT exemption
        </span>
        <div ref={refFBT}>
          <NextImage
            alt={"question"}
            src="/img/Icon/question-circle.svg"
            width="17"
            height="17"
            className="cursor-pointer"
            onClick={() => setShowFBTTooltip(!showFBTTooltip)}
          />
        </div>
      </div>
      <div
        data-tooltip-id="Co2-tooltip"
        data-tooltip-place="top"
        className={`flex w-fit items-center ${
          selectiveContext.NewQuote ? "" : "mb-2"
        }`}
      >
        <div>
          <CheckBox is={selectiveContext.formData.Co2} onClick={handleIs_Co2} />
          <Tooltip
            id="Co2-tooltip"
            style={{ backgroundColor: "white", color: "black" }}
            className="tooltip"
            opacity="1"
            place="top"
            isOpen={showCo2Tooltip}
            globalEventOff="click"
          >
            <div className="flex flex-col py-2">
              <h4 className="mb-2 text-14px font-semibold">
                Only include vehicles with lower than average CO2 emissions:
              </h4>
              <ul className="list-disc space-y-1 text-12px ml-6" type="square">
                <li>
                  Vehicles that emit less CO2 compared to the average vehicle.
                </li>
                <li>
                  Consider hybrid or electric vehicles for lower emissions.
                </li>
                <li>
                  Check the vehicle's CO2 emission rating before including it.
                </li>
                <li>
                  Ensure the vehicle meets the required environmental standards.
                </li>
              </ul>
            </div>
          </Tooltip>
        </div>

        <span
          className="text-14px font-medium text-brandBlack-300 mx-1"
       
        >
          Only include vehicles with lower than average CO2 emissions
          <div className="inline-block -mb-3"    ref={refCo2}>
            <NextImage
              alt={"question"}
              src="/img/Icon/question-circle.svg"
              width="17"
              height="17"
              className="mx-1 inline-block cursor-pointer"
              onClick={() => setShowCo2Tooltip(!showCo2Tooltip)}
            />
          </div>
        </span>
      </div>
      <div
        className={`${selectiveContext.NewQuote ? "hidden" : "h-[20px]"} `}
      ></div>
    </>
  );
}

export default NewCar;
