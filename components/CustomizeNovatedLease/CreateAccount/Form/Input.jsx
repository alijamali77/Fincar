import { useEffect, useState } from "react";

function Input({
  placeholder,
  type,
  focus,
  infoAccount,
  setInfoAccount,
  regex,
  isFormatValid,
  setIsFormatValid,
  isSubmitClicked,
  errors,
  autocomplete,
  inputMode,
  textarea,
  notRequired
}) {
  const [isFocusInput, setIsFocusInput] = useState(false);
  const [error, setError] = useState(false);

  const replaceEmailDomain = (email, newDomain) => {
    const [userName, oldDomain] = email.split("@");
    const newEmail = `${userName}@${newDomain}`;
    return newEmail;
  };

  const handleInfoAccount = (event) => {
    const value = event.target.value;
    const updatedInfo = { ...infoAccount, [type]: value };

    switch (type) {
      case "mobile":
        updatedInfo[type] = value.replace(/[\D]/g, "").substring(0, 10);
        break;
      case "post_code":
        updatedInfo[type] = value.replace(/[\D]/g, "").substring(0, 4);
        break;
      case "email":
        updatedInfo[type] = value;
        break;
      default:
        break;
    }

    setInfoAccount(updatedInfo);
  };

  const handleFocus = (isFocused) => {
    focus(isFocused);
    setIsFocusInput(isFocused);
  };

  useEffect(() => {
    if (isSubmitClicked) {
      setError(true);
    }
  }, [isSubmitClicked]);

  const inputClass = `focus:outline-none w-full text-brandBlack  placeholder:text-15px text-16px font-normal placeholder:text-brandZinc-500`;

  const divClass = `${infoAccount[type] ? "shadow-Elevation" : ""} 
                    ${
                      (isFormatValid[type] || !infoAccount[type]) && !notRequired && error
                        ? "border border-red-500"
                        : !infoAccount[type]
                        ? "border border-brandBlue"
                        : isFocusInput
                        ? "border-2 border-brandBlue-200"
                        : "border border-brandGray-100"
                    }
                    ${textarea ? "h-[80px]" : "h-50px"}
                        
          tracking-0.25  font-roboto  w-full relative 
          z-10 px-4  rounded-4px flex items-center justify-center
          `;

  const labelClass = `text-12px font-roboto absolute  z-20 font-normal left-2.5
                      px-2 bg-brandSky-200 
                        ${
                          (isFormatValid[type] || !infoAccount[type]) && !notRequired && error
                            ? "text-red-500"
                            : isFocusInput
                            ? " text-brandBlue "
                            : "text-brandBlack "
                        }  
                        ${isFocusInput || infoAccount[type] ? "" : "hidden"}
                        ${textarea ? "bottom-[70px]" : "bottom-43px"}`;

  return (
    <>
      <div className={divClass}>
        <label className={labelClass}>{placeholder}</label>
        {textarea ? (
          <textarea
            name={type}
            inputMode={inputMode}
            id={type}
            type={type}
            onBlur={() => handleFocus(false)}
            onFocus={() => handleFocus(true)}
            placeholder={placeholder}
            onChange={handleInfoAccount}
            value={infoAccount[type]}
            className={inputClass}
            autocomplete={autocomplete}
          />
        ) : (
          <input
            name={type}
            inputMode={inputMode}
            id={type}
            type={type}
            onBlur={() => handleFocus(false)}
            onFocus={() => handleFocus(true)}
            placeholder={placeholder}
            onChange={handleInfoAccount}
            value={infoAccount[type]}
            className={inputClass}
            autocomplete={autocomplete}
          />
        )}
      </div>
    </>
  );
}

export default Input;
