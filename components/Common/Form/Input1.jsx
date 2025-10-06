import { useContext, useEffect, useState } from "react";
import ErroMessage from "../ErrorMessage";

function Input1({
  placeholder,
  type,
  value,
  onChange,
  error,
  name,
  id,
  autocomplete,
  inputMode,
  type2,
  isLanding,
  errorMessage,
  maxLength,
  textarea,
}) {
  const [isFocus, setIsFocus] = useState(false);

  // const handleIsFocus = () => {
  //   setIsFocus(false);
  // };
  if (textarea) {
    return (
      <>
        <div
          className={` 
          ${
            !error?.valid
              ? "border-red-500 border"
              : isFocus
              ? "border-2 border-brandBlue-200"
              : !value || value === "$"
              ? type2
                ? "border border-brandBlue"
                : "border border-brandBlue-200"
              : "border border-brandGray-100"
          } 
  tracking-0.25  font-roboto  w-full relative px-4  rounded-4px     flex items-center h-[80px]
      
         `}
        >
          {/* {formData[placeholder] && isSubmitClicked !==0   && (
                  <span className="text-15px text-red-600 bottom-[42px] right-2 absolute ">*</span>
                )} */}

          <label
            className={`text-12px ${
              !error?.valid
                ? "text-red-500"
                : isFocus
                ? " text-brandBlue "
                : "text-brandBlack "
            } font-roboto absolute bottom-[70px]  font-normal left-2.5 px-2 bg-brandSky-200 ${
              isFocus || (value !== "$" && value) ? "" : "hidden"
            } `}
          >
            {placeholder}
          </label>
          <textarea
            autoComplete={autocomplete}
            name={name}
            id={id}
            type={type}
            inputMode={inputMode}
            onBlur={() => setIsFocus(false)}
            onFocus={() => setIsFocus(true)}
            placeholder={placeholder}
            onChange={onChange}
            value={value === "$" ? "" : value}
            className={`  focus:outline-none w-full text-brandBlack  placeholder:text-15px text-16px font-normal placeholder:text-brandZinc-500`}
            maxLength={maxLength}
          />
        </div>
        <div
          className={`${
            isLanding ? "h-[20px] my-2 flex items-center " : "hidden"
          }`}
        >
          <ErroMessage>
            {(!error?.valid && <>{error?.message}</>) ||
              (errorMessage && <>{errorMessage}</>)}
          </ErroMessage>
        </div>
        <ErroMessage className={`${isLanding ? "hidden" : ""}`}>
          {(!error?.valid && <>{error?.message}</>) ||
            (errorMessage && <>{errorMessage}</>)}
        </ErroMessage>

        {/* <div className={`${isLanding ? "h-[20px] my-2" : "hidden"}`}>
          {errorMessage && <ErroMessage>{errorMessage}</ErroMessage>}
        </div>
        {errorMessage && !isLanding && <ErroMessage>{errorMessage}</ErroMessage>} */}
      </>
    );
  } else {
    return (
      <>
        <div
          className={` 
          ${
            !error?.valid
              ? "border-red-500 border"
              : isFocus
              ? "border-2 border-brandBlue-200"
              : !value || value === "$"
              ? type2
                ? "border border-brandBlue"
                : "border border-brandBlue-200"
              : "border border-brandGray-100"
          } 
  tracking-0.25  font-roboto  w-full relative px-4 h-50px rounded-4px     flex items-center
      
         `}
        >
          {/* {formData[placeholder] && isSubmitClicked !==0   && (
                  <span className="text-15px text-red-600 bottom-[42px] right-2 absolute ">*</span>
                )} */}

          <label
            className={`text-12px ${
              !error?.valid
                ? "text-red-500"
                : isFocus
                ? " text-brandBlue "
                : "text-brandBlack "
            } font-roboto absolute bottom-40px  font-normal left-2.5 px-2 bg-brandSky-200 ${
              isFocus || (value !== "$" && value) ? "" : "hidden"
            } `}
          >
            {placeholder}
          </label>
          {
            <input
              autoComplete={autocomplete}
              name={name}
              id={id}
              type={type}
              inputMode={inputMode}
              onBlur={() => setIsFocus(false)}
              onFocus={() => setIsFocus(true)}
              placeholder={placeholder}
              onChange={onChange}
              value={value === "$" ? "" : value}
              className={`  focus:outline-none w-full text-brandBlack  placeholder:text-15px text-16px font-normal placeholder:text-brandZinc-500`}
              maxLength={maxLength}
            />
          }
        </div>
        <div
          className={`${
            isLanding ? "h-[20px] my-2 flex items-center " : "hidden"
          }`}
        >
          <ErroMessage>
            {(!error?.valid && <>{error?.message}</>) ||
              (errorMessage && <>{errorMessage}</>)}
          </ErroMessage>
        </div>
        <ErroMessage className={`${isLanding ? "hidden" : ""}`}>
          {(!error?.valid && <>{error?.message}</>) ||
            (errorMessage && <>{errorMessage}</>)}
        </ErroMessage>

        {/* <div className={`${isLanding ? "h-[20px] my-2" : "hidden"}`}>
          {errorMessage && <ErroMessage>{errorMessage}</ErroMessage>}
        </div>
        {errorMessage && !isLanding && <ErroMessage>{errorMessage}</ErroMessage>} */}
      </>
    );
  }
}

export default Input1;
