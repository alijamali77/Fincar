import PlainImg from "@/components/Common/PlainImg";
import { useEffect, useState } from "react";

function InputPassword({
  placeholder,
  focus,
  infoAccount,
  setInfoAccount,
  isFormatValid,
  setIsFormatValid,
  isSubmitClicked,
  type,
  regex,
  autocomplete,
}) {
  const [showPassword, setShowPassword] = useState(true);
  const [isFocusInput, setIsFocusInput] = useState(false);
  const [error, setError] = useState(false);

  const handleInfoAccount = (event) => {
    const value = event.target.value;
    const updatedInfo = { ...infoAccount, [type]: value };
    // const updatedFormat = {
    //   ...isFormatValid,
    //   [type]: regex ? regex.test(value)  : "noRegex",
    // };
    setInfoAccount(updatedInfo);
    // setIsFormatValid(updatedFormat);
  };

  const handleShowPassword = () => {
    setShowPassword(true);
  };
  const handleHiddenPassword = () => {
    setShowPassword(false);
  };

  const handleOnFocus = () => {
    focus(true);
    setIsFocusInput(true);
  };

  const handleOnBlur = () => {
    focus(false);
    setIsFocusInput(false);
  };

  useEffect(() => {
    if (isSubmitClicked) {
      setError(true);
    }
  }, [isSubmitClicked]);

  return (
    <div
      onBlur={handleOnBlur}
      onFocus={handleOnFocus}
      className={`${infoAccount[type] ? "shadow-Elevation" : ""} ${
        isFormatValid[type] && error
          ? "border border-red-500"
          : !infoAccount[type]
          ? "border border-brandBlue"
          : isFocusInput
          ? "border-2 border-brandBlue-200"
          : "border border-brandGray-100"
      }  z-10 px-4 h-50px rounded-4px tracking-0.25  font-roboto  w-full relative flex justify-center items-center text-15px font-normal gap-1`}
    >
      <label
        className={`text-12px  ${
          isFormatValid[type] && error
            ? "text-red-500"
            : isFocusInput
            ? " text-brandBlue "
            : "text-brandBlack "
        }  font-roboto absolute bottom-43px z-20 font-normal left-2.5 px-2 bg-brandSky-200 ${
          isFocusInput || infoAccount[type] ? "" : "hidden"
        } `}
      >
        {placeholder}
      </label>
      <input
        autocomplete={autocomplete}
        inputMode="text"
        name={type}
        id={type}
        onChange={handleInfoAccount}
        type={showPassword ? "text" : "password"}
        value={infoAccount[type]}
        placeholder="Password"
        className={` w-full focus:outline-none text-brandBlack  placeholder:text-15px text-16px font-normal placeholder:text-brandZinc-500`}
      />
      {!showPassword && (
        <PlainImg
          src="/img/Icon/visibility_off.svg"
          className="cursor-pointer z-30 "
          onClick={handleShowPassword}
        />
      )}
      {showPassword && (
        <PlainImg
          src="/img/Icon/visibility_on.svg"
          className="cursor-pointer z-30  "
          onClick={handleHiddenPassword}
        />
      )}
    </div>
  );
}

export default InputPassword;
