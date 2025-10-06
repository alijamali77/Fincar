import { useState, useEffect } from "react";
import PlainImg from "./PlainImg";

function PasswordInput({
  placeholder,
  onChange,
  isValid,
  value,
  shadow,
  name,
  id,
  autocomplete,
  inputMode,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocusInput, setIsFocusInput] = useState(false);
  const [error, setError] = useState(false);

  const handleShowPassword = () => {
    setShowPassword(true);
  };
  const handleHiddenPassword = () => {
    setShowPassword(false);
  };

  const handleOnFocus = () => {
    setIsFocusInput(true);
  };

  const handleOnBlur = () => {
    setIsFocusInput(false);
  };

  //   useEffect(() => {
  //     if (isClicked) {
  //       setError(true);
  //     }
  //   }, [isClicked]);

  return (
    <div
      onBlur={handleOnBlur}
      onFocus={handleOnFocus}
      className={`${value && shadow ? "shadow-Elevation" : ""}  
      ${
        !isValid
          ? "border-red-500 border"
          : !value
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
        className={`text-12px capitalize ${
          !isValid
            ? "text-red-500"
            : isFocusInput
            ? " text-brandBlue "
            : "text-brandBlack "
        } font-roboto absolute bottom-43px z-20 font-normal left-2.5 px-2 bg-brandSky-200 ${
          isFocusInput || value ? "" : "hidden"
        } `}
      >
        {placeholder}
      </label>
      <input
        inputMode={inputMode}
        autocomplete={autocomplete}
        value={value}
        name={name}
        id={id}
        onChange={onChange}
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        className={` w-full focus:outline-none text-brandBlack  placeholder:text-15px text-16px font-normal placeholder:text-brandZinc-500`}
      />
      {!showPassword && (
        <PlainImg
          src="/img/Icon/visibility_off.svg"
          className="cursor-pointer z-30 w-24px"
          onClick={handleShowPassword}
        />
      )}
      {showPassword && (
        <PlainImg
          src="/img/Icon/visibility_on.svg"
          className="cursor-pointer z-30 w-24px "
          onClick={handleHiddenPassword}
        />
      )}
    </div>
  );
}

export default PasswordInput;
