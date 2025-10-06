import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Selectors from "./Selectors";
import PlainImg from "@/components/Common/PlainImg";
import ErroMessage from "../../ErrorMessage";
import NextImage from "../../NextImage";

function SelectiveModels({
  type,
  placeholder,
  formData,
  setFormData,
  listData,
  setModels,
  models,
  error,
  isLanding,
  NewQuote,
  isSEO_landing,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSelected, setIsSelected] = useState(false);
  const ref = useRef(null);
  const [prevValue, setPrevValue] = useState();

  const toggleDropdown = () => {
    setIsOpen(true);
  };

  const search = (e) => {
    setIsSelected(false);
    let value = e.target.value;
    if (value !== "") {
      const results = listData?.models.filter((model) => {
        return model.name.toLowerCase().startsWith(value.toLowerCase());
      });
      results && results.length !== 0
        ? setModels(results)
        : setModels([{ name: "No Results Found" }]);
    } else {
      setModels(listData.models);
    }

    setFormData((prevState) => ({
      ...prevState,
      model: value,
    }));
  };

  const handleSelect = (option, id) => {
    setIsOpen(false);
    if (option !== "No Results Found") {
      setIsSelected(true);

      if (formData.model !== option) {
        setFormData((prevState) => ({
          ...prevState,
          model: option,
          idModel: id,
          auto_model_id: id,
          variant: "",
        }));
        setPrevValue(option);
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setIsOpen(false);
        if (listData.models) {
          const isExistence = listData.models.find(
            (data) => data.name === formData.model
          );

          if (!isExistence && prevValue && formData.model) {
            setFormData((prevState) => ({
              ...prevState,
              model: prevValue,
            }));

            setModels(listData.models);
          }
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [formData.model]);

  useEffect(() => {
    setPrevValue(formData.model);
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
                  : !formData.model
                  ? "border border-brandBlue-200"
                  : "border border-brandGray-100"
                : isOpen
                ? "border-2 border-brandBlue-200"
                : "border border-brandGray-100"
            } 
`}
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
              
              ${isOpen || formData.model ? "" : "hidden"} `}
            >
              {placeholder}
            </label>
            <input
              type="text"
              value={formData.model || ""}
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
            formData={formData}
            models={models}
          />
        </div>
      </div>
      <div
        className={`${
          isLanding && !NewQuote && !isSEO_landing
            ? "h-[20px] my-2  flex items-center "
            : "mt-2"
        }`}
      >
        {!error?.valid && <ErroMessage>{error?.message}</ErroMessage>}
      </div>
    </div>
  );
}

export default SelectiveModels;
