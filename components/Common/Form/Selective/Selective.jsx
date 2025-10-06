import { useEffect, useRef, useState } from "react";
import PlainImg from "@/components/Common/PlainImg";
import Selectors from "./Selectors";

function Selective({
  placeholder,
  term_of_lease,
  novatedLeaseQuote,
  handleValue,
  value,
  values,
  disabled = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSelected, setIsSelected] = useState(true);
  const ref = useRef(null);
  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen(true);
    }
  };

  const handleSelect = (optionName, optionId = null) => {
    if (disabled) return;
    
    if (optionId) {
      handleValue(optionName, optionId);
    } else {
      handleValue(optionName);
    }

    setIsOpen(false);
  };
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="w-full bg-white">
      <div className="tracking-0.25 w-full">
        <div className="relative  h-50px w-full" ref={ref}>
          <div
            onClick={toggleDropdown}
            tabIndex="0"
            className={`font-roboto absolute h-full w-full  whitespace-nowrap  pl-4 ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} flex justify-between border rounded-4px ${
              novatedLeaseQuote
                ? isOpen
                  ? "border-[2px] border-brandBlue-200"
                  : "border border-brandBlue-200"
                : isOpen
                ? "border-2 border-brandBlue-200"
                : "border border-brandGray-100"
            }`}
          >
            <label
              className={`text-12px ${
                isOpen ? " text-brandBlue " : "text-brandBlack "
              } font-roboto absolute bottom-43px z-20 font-normal left-2.5 px-2 bg-brandSky-200 ${
                novatedLeaseQuote
                  ? isOpen
                    ? ""
                    : "hidden"
                  : isOpen || value
                  ? ""
                  : "hidden"
              }  `}
            >
              {placeholder}
            </label>
            <input
              // onChange={search}
              value={value}
              placeholder={placeholder}
              disabled={disabled}
              className={` focus:outline-none w-full overflow-hidden overflow-ellipsis placeholder:text-brandZinc-500 placeholder:text-15px text-16px ${
                novatedLeaseQuote
                  ? isOpen
                    ? "text-brandBlack"
                    : "text-brandZinc-500"
                  : "text-brandBlack"
              } ${disabled ? 'cursor-not-allowed' : ''}`}
            />
            <div className="w-48px flex items-center justify-center">
              <PlainImg src="/img/Icon/keyboard_arrow_down.svg" />
            </div>
          </div>
          {!disabled && (
            <Selectors
              className="absolute top-[50px] z-30 w-full"
              isOpen={isOpen}
              handleSelect={handleSelect}
              value={value}
              placeholder={placeholder}
              term_of_lease={term_of_lease}
              values={values}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Selective;
