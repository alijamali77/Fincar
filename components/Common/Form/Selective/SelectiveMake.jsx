import { useEffect, useRef, useState } from "react";
import PlainImg from "@/components/Common/PlainImg";
import Selectors from "./Selectors";
import ErroMessage from "../../ErrorMessage";
import NextImage from "../../NextImage";

function SelectiveMakes({
  type,
  placeholder,
  formData,
  setFormData,
  listData,
  setMakes,
  makes,
  error,
  isLanding,
  NewQuote,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSelected, setIsSelected] = useState(false);
  const [prevValue, setPrevValue] = useState();
  const ref = useRef(null);

  const toggleDropdown = () => {
    setIsOpen(true);
  };

  const search = (e) => {
    setIsSelected(false);
    let value = e.target.value;
    if (value !== "") {
      const results = listData?.makes.filter((make) => {
        return make.name.toLowerCase().startsWith(value.toLowerCase());
      });
      results && results.length !== 0
        ? setMakes(results)
        : setMakes([{ name: "No Results Found" }]);
    } else {
      setMakes(listData.makes);
    }
    setFormData((prevState) => ({
      ...prevState,
      make: value,
    }));
  };

  const handleSelect = (option, id) => {
    setIsOpen(false);
    if (option !== "No Results Found") {
      setIsSelected(true);
      if (formData.make !== option) {
        formData.model = "";
        formData.variant = "";
        setFormData((prevState) => ({
          ...prevState,
          make: option,
          idMake: id,
          auto_make_id: id,
        }));
        setPrevValue(option);
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setIsOpen(false);
        if (!isSelected && formData.make) {
          if (prevValue) {
            setFormData((prevState) => ({
              ...prevState,
              make: prevValue,
            }));
          }

          if (listData.makes) {
            setMakes(listData.makes);
          }
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [formData?.make]);
  useEffect(() => {
    setPrevValue(formData.make);
  }, []);

  return (
    <div>
      <div className="tracking-0.25 relative h-50px flex justify-between items-center">
        <div ref={ref}>
          <div
            onClick={toggleDropdown}
            className={`h-full top-0 absolute flex pl-4 open:font-roboto   w-full  cursor-pointer   border rounded-4px
            ${
              isLanding
                ? !error?.valid
                  ? "border-red-500 border"
                  : isOpen
                  ? "border-2 border-brandBlue-200"
                  : !formData.make
                  ? "border border-brandBlue-200"
                  : "border border-brandGray-100"
                : isOpen
                ? "border-2 border-brandBlue-200"
                : "border border-brandGray-100"
            } `}
          >
            <label
              className={`text-12px 
              ${
                isLanding
                  ? !error?.valid
                    ? "text-red-500 "
                    : isOpen
                    ? " text-brandBlue "
                    : "text-brandBlack "
                  : isOpen
                  ? " text-brandBlue "
                  : "text-brandBlack "
              } font-roboto absolute bottom-[40px] z-20 font-normal left-2.5 px-2 bg-brandSky-200
              
              ${isOpen || formData.make ? "" : "hidden"} `}
            >
              {placeholder}
            </label>
            <input
              type="text"
              value={formData.make || ""}
              onChange={search}
              placeholder={placeholder}
              className={`h-full focus:outline-none w-full overflow-hidden overflow-ellipsis placeholder:text-brandZinc-500 placeholder:text-15px text-16px text-brandBlack`}
            />
            <div className="w-48px flex items-center justify-center">
              <PlainImg
                src="/img/Icon/keyboard_arrow_down.svg"
                width="25"
                height="25"
                alt="keyboard_arrow_down"
                className="w-[25] h-[25]"
              />
            </div>
          </div>
          <Selectors
            className="absolute top-[50px] z-30 w-full"
            isOpen={isOpen}
            handleSelect={handleSelect}
            type={type}
            placeholder={placeholder}
            makes={makes}
            formData={formData}
          />
        </div>
      </div>
      <div
        className={`${
          isLanding && !NewQuote ? "h-[20px] my-2 flex items-center" : "mt-2"
        }`}
      >
        {!error?.valid && <ErroMessage>{error?.message}</ErroMessage>}
      </div>
    </div>
  );
}

export default SelectiveMakes;
