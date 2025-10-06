import PlainImg from "@/components/Common/PlainImg";
import { Children, useState } from "react";

function InputPassword({
  placeholder,
  children,
  setUpdateInfoAccount,
  infoAccount,
  name,
  inputMode,
  autocomplete,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocusInput, setIsFocusInput] = useState(false);
  const [inputText, setInputText] = useState(children);

  const handleInfoAccount = (event) => {
    setInputText(event.target.value);

    let update = infoAccount.map((info) =>
      info.name === placeholder
        ? { name: info.name, value: `${event.target.value}` }
        : info
    );

    setUpdateInfoAccount(update);
  };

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

  return (
    <div
      onBlur={handleOnBlur}
      onFocus={handleOnFocus}
      className={` ${
        isFocusInput
          ? "border-2 border-brandBlue-200"
          : "border border-brandGray-100"
      }  z-10 px-4 h-50px rounded-4px   font-roboto  w-full relative  text-15px font-normal flex justify-center items-center gap-1`}
    >
      <label
        className={`text-12px ${
          isFocusInput ? " text-brandBlue " : "text-brandBlack "
        } font-roboto absolute bottom-43px z-20 font-normal left-2.5 px-2 bg-brandSky-200 `}
      >
        {placeholder}
      </label>
      <input
        name={name}
        inputMode={inputMode}
        id={name}
        autocomplete={autocomplete}
        onChange={handleInfoAccount}
        value={inputText}
        type={showPassword ? "text" : "password"}
        className={`tracking-5 w-full focus:outline-none text-brandBlack text-16px font-normal `}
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
