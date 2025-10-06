import { useState, useRef, useEffect, useContext } from "react";
import styled from "@emotion/styled";
import PlainImg from "../PlainImg";
import ErroMessage from "../ErrorMessage";

function PriceInput({
  value,
  onChange,
  placeholder,
  inputMode,
  setState,
  error,
  isLanding,
  NewQuote,
  maxLength
}) {
  const [isClicked, setIsClicked] = useState(false);

  // const handlePrice = (e) => {
  //   let value = e.target.value.replace(/[^0-9]/g, "");

  //   selectiveContext.setFormData((prevState) => ({
  //     ...prevState,
  //     price: value ? parseInt(value) : null,
  //   }));
  // };
  const handleIncrease = () => {
    setState((prevState) => ({
      ...prevState,
      price: +value + 1,
    }));
  };
  const handleDecrease = () => {
    setState((prevState) => ({
      ...prevState,
      price: +value - 1,
    }));
  };

  const displayPrice = value?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return (
    <div className=" tracking-0.25">
      <div className="flex-1 z-0 h-50px relative">
        <div>
          {/* When value is existence */}

          <div
            tabIndex="0"
            className={`font-roboto absolute h-full w-full  whitespace-nowrap   cursor-pointer flex justify-between 
`}
          >
            <label
              className={`text-12px ${
                isLanding
                  ? !error?.valid
                    ? "text-red-500 "
                    : isClicked
                    ? " text-brandBlue "
                    : "text-brandBlack "
                  : isClicked
                  ? " text-brandBlue "
                  : "text-brandBlack "
              } font-roboto absolute bottom-43px z-20 font-normal left-2.5 px-2 bg-brandSky-200 ${
                isClicked || value ? "" : "hidden"
              } `}
            >
              {placeholder}
            </label>
            <input
              inputMode={inputMode}
              type="text"
              value={value}
              placeholder="Price"
              onChange={onChange}
              onFocus={() => setIsClicked(true)}
              onBlur={() => setIsClicked(false)}
              maxLength={maxLength}
              className={`focus:outline-none placeholder:text-brandZinc-500 placeholder:text-15px text-16px text-brandBlack w-full border rounded-4px pl-4
              ${
                isLanding
                  ? !error?.valid
                    ? "border-red-500 border"
                    : isClicked
                    ? "border-2 border-brandBlue-200"
                    : !value
                    ? "border border-brandBlue-200"
                    : "border border-brandGray-100"
                  : isClicked
                  ? "border-2 border-brandBlue-200"
                  : "border border-brandGray-100"
              } `}
              pattern="[0-9]"
            />
            {/* <div className="w-48px flex items-center justify-center flex-col">
              <PlainImg
                src="/img/Icon/Icon -Increase.svg"
                className="mb-2"
                onClick={handleIncrease}
              />
              <PlainImg
                src="/img/Icon/Icon-Decrease.svg"
                onClick={handleDecrease}
              />
            </div> */}
          </div>
        </div>
      </div>
      <div
        className={`${
          isLanding && !NewQuote ? "h-[20px] my-2 flex items-center " : "mt-1"
        }`}
      >
        {!error?.valid && <ErroMessage>{error?.message}</ErroMessage>}
      </div>
    </div>
  );
}

export default PriceInput;
