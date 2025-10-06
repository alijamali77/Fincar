import { textarea } from "@material-tailwind/react";
import { useEffect, useState } from "react";

function Input({
  placeholder,
  children,
  setUpdateInfoAccount,
  updateInfoAccount,
  index,
  errors,
  type,
  name,
  inputMode,
  autocomplete,
  textarea,
  notRequired
}) {
  const [isFocusInput, setIsFocusInput] = useState(false);

  const handleInfoAccount = (event) => {
    let value = event.target.value;

    switch (placeholder) {
      case "Phone Number":
        value = value.replace(/[\D]/g, "").substring(0, 10);
        break;
      case "Postcode":
        value = value.replace(/[\D]/g, "").substring(0, 4);
        break;
    }

    let update = updateInfoAccount.map((info) =>
      info.name === placeholder ? { name: info.name, value: value } : info
    );

    setUpdateInfoAccount(update);
  };

  const handleOnFocus = () => {
    setIsFocusInput(true);
  };

  const handleOnBlur = () => {
    setIsFocusInput(false);
  };

  return (
    <>
      <div
        className={`  tracking-0.5  font-roboto  w-full relative  flex justify-center items-center 
          ${textarea ? "h-[80px]" : "h-50px"}
       `}
      >
        <label
          className={`text-12px ${
            (errors[type] || !updateInfoAccount[index].value) && !notRequired
              ? "text-red-500"
              : isFocusInput
              ? " text-brandBlue "
              : "text-brandBlack "
          } font-roboto absolute  z-20 font-normal left-2.5 px-2 bg-brandSky-200 ${
            textarea ? "bottom-[70px]" : "bottom-43px"
          } `}
        >
          {placeholder}
        </label>
        {textarea ? (
          <textarea
            name={name}
            inputMode={inputMode}
            id={name}
            type={type}
            autocomplete={autocomplete}
            onBlur={handleOnBlur}
            onFocus={handleOnFocus}
            onChange={handleInfoAccount}
            value={updateInfoAccount[index].value}
            className={`${
              (errors[type] || !updateInfoAccount[index].value) && !notRequired
                ? "border border-red-500"
                : isFocusInput
                ? "border-2 border-brandBlue-200"
                : "border border-brandGray-100"
            } absolute z-10 px-4 rounded-4px focus:outline-none h-full w-full text-brandBlack text-16px font-normal ${textarea ? "pt-4" : ""} `}
          />
        ) : (
          <input
            name={name}
            inputMode={inputMode}
            id={name}
            type={type}
            autocomplete={autocomplete}
            onBlur={handleOnBlur}
            onFocus={handleOnFocus}
            onChange={handleInfoAccount}
            value={updateInfoAccount[index].value}
            className={`${
              (errors[type] || !updateInfoAccount[index].value) && !notRequired
                ? "border border-red-500"
                : isFocusInput
                ? "border-2 border-brandBlue-200"
                : "border border-brandGray-100"
            } absolute z-10 px-4 rounded-4px focus:outline-none h-full w-full text-brandBlack text-16px font-normal `}
          />
        )}
      </div>
    </>
  );
}

export default Input;
