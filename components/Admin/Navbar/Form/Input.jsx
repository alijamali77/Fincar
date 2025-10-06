import { useEffect, useState } from "react";

function Input({
  placeholder,
  onChange,
  textInput,
  type,
  errors,
  isClicked,
  name,
  id,
  autocomplete,
}) {
  const [isFocusInput, setIsFocusInput] = useState(false);

  const handleOnFocus = () => {
    setIsFocusInput(true);
  };

  const handleOnBlur = () => {
    setIsFocusInput(false);
  };

  return (
    <>
      <div
        className={` 
        ${
          errors.email && isClicked !== 0
            ? "border-red-500 border"
            : !textInput
            ? "border border-brandBlue"
            : isFocusInput
            ? "border-2 border-brandBlue-200"
            : "border border-brandGray-100"
        } 
         tracking-0.25  font-roboto  w-full relative 
         z-10 px-4  rounded-4px flex h-50px
        
    
       `}
      >
        <label
          className={`text-12px ${
            errors.email && isClicked !== 0
              ? "text-red-500"
              : isFocusInput
              ? " text-brandBlue "
              : "text-brandBlack "
          } font-roboto absolute bottom-43px z-20 font-normal left-2.5 px-2 bg-brandSky-200 ${
            isFocusInput || textInput ? "" : "hidden"
          } `}
        >
          {placeholder}
        </label>
        <input
          autocomplete={autocomplete}
          name={name}
          id={id}
          type={type}
          onBlur={handleOnBlur}
          onFocus={handleOnFocus}
          placeholder={placeholder}
          onChange={onChange}
          value={textInput}
          className={` w-full focus:outline-none text-brandBlack  placeholder:text-15px text-16px font-normal placeholder:text-brandZinc-500`}
        />
      </div>
    </>
  );
}

export default Input;
