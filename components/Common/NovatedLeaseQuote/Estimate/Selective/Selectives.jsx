import { useEffect, useRef, useState } from "react";
import Selective from "./Selective";
import PlainImg from "@/components/Common/PlainImg";

function Selectives({ type, DetailsCar, setOptionPay, setOptionSave, data }) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState("");
  const [showLabbel, setShowLabbel] = useState("hidden");
  const ref = useRef(null);

  const toggleDropdown = () => {
    setIsOpen(true);
  };
  const handleSelect = (option) => {
    setIsOpen(false);
    setOptions(option);
    setShowLabbel(null);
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
  useEffect(() => {
    if (data?.term_of_lease) {
      if (options.search("lease") > 0) {
        setOptions(`Over ${data?.term_of_lease} years of lease`);
      }
    }
  }, [data, options]);

  return (
    <div className="w-full ">
      <div className="tracking-0.25 ">
        <div className="relative" ref={ref}>
          {isOpen && (
            <label
              className={`text-12px text-brandBlue font-roboto absolute bottom-[42px] font-normal left-2.5 px-2 bg-brandSky-200 `}
            >
              {type}
            </label>
          )}

          <div
            onClick={toggleDropdown}
            tabIndex="0"
            className={`whitespace-nowrap w-full pl-4 py-2.5 border border-brandBlue-200 bg-white rounded-4px  cursor-pointer flex justify-between w-40 ${
              isOpen ? "border-[2px]" : ""
            }`}
          >
            <input
              type="text"
              value={options}
              placeholder={DetailsCar}
              className={`focus:outline-none w-full overflow-hidden overflow-ellipsis placeholder:text-brandZinc-500 placeholder:text-15px text-16px  ${
                isOpen ? "text-brandBlack" : "text-brandZinc-500"
              }`}
            />
            <div className="w-48px flex items-center justify-center">
              <PlainImg src="/img/Icon/keyboard_arrow_down.svg" />
            </div>
          </div>

          <Selective
            isOpen={isOpen}
            handleSelect={handleSelect}
            type={type}
            DetailsCar={DetailsCar}
            options={options}
            setOptionPay={setOptionPay}
            setOptionSave={setOptionSave}
            term_of_lease={data?.term_of_lease}
          />
        </div>
      </div>
    </div>
  );
}

export default Selectives;
