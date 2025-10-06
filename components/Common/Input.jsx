import { useEffect, useState } from "react";

function Input({
  placeholder,
  type,
  onChange,
  value,
  shadow,
  isValid,
  autocomplete,
  inputMode,
}) {
  const [isFocusInput, setIsFocusInput] = useState(false);
  const [error, setError] = useState(false);

  const replaceEmailDomain = (email, newDomain) => {
    const [userName, oldDomain] = email.split("@");
    const newEmail = `${userName}@${newDomain}`;
    return newEmail;
  };

  //   const onChange = (event) => {
  //     const value = event.target.value;
  //     const updatedInfo = { ...infoAccount, [type]: value };

  //     switch (type) {
  //       case "mobile":
  //         updatedInfo[type] = value.replace(/[\D]/g, "").substring(0, 10);
  //         break;
  //       case "post_code":
  //         updatedInfo[type] = value.replace(/[\D]/g, "").substring(0, 4);
  //         break;
  //       case "email":
  //         updatedInfo[type] = value;
  //         break;
  //       default:
  //         break;
  //     }

  //     setInfoAccount(updatedInfo);
  //   };

  const handleFocus = (isFocused) => {
    setIsFocusInput(isFocused);
  };

  const inputClass = `focus:outline-none w-full text-brandBlack  placeholder:text-15px text-16px font-normal placeholder:text-brandZinc-500`;

  const divClass = `${value && shadow ? "shadow-Elevation" : ""} 
                    ${
                      !isValid
                        ? "border border-red-500"
                        : !value
                        ? "border border-brandBlue"
                        : isFocusInput
                        ? "border-2 border-brandBlue-200"
                        : "border border-brandGray-100"
                    }              
          tracking-0.25  font-roboto  w-full relative 
          z-10 px-4 h-50px rounded-4px flex items-center justify-center
          `;

  const labelClass = `capitalize text-12px font-roboto absolute bottom-43px z-20 font-normal left-2.5
                      px-2 bg-brandSky-200 
                        ${
                          !isValid
                            ? "text-red-500"
                            : isFocusInput
                            ? " text-brandBlue "
                            : "text-brandBlack "
                        }  
                        ${isFocusInput || value ? "" : "hidden"}`;

  return (
    <>
      <div className={divClass}>
        <label className={labelClass}>{placeholder}</label>
        <input
          name={type}
          inputMode={inputMode}
          id={type}
          type={type}
          onBlur={() => handleFocus(false)}
          onFocus={() => handleFocus(true)}
          placeholder={placeholder}
          onChange={onChange}
          value={value}
          className={inputClass}
          autocomplete={autocomplete}
        />
      </div>
    </>
  );
}

export default Input;
