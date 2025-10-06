import { useEffect, useState } from "react";
import Message from "@/components/PreliminaryQuote/Message/Message";
import ModalLoading from "@/components/Common/ModalLoading";

function AreaText({ value, onChange, placeholder, inputMode, type, rows,height }) {
  const [isFocus, setIsFocus] = useState(false);

  return (
    <>
      <div
        className={`  tracking-0.5  font-roboto  w-full relative ${height ? `h-[${height}]` : "h-[153px]"}
    
       `}
      >
        <label
          className={`text-12px ${
            isFocus ? " text-brandBlue " : "text-brandBlack "
          } font-roboto absolute top-[-13px] z-20 font-normal left-2 px-2  bg-brandSky-200 ${
            isFocus || value ? "" : "hidden"
          } `}
        >
          {placeholder}
        </label>
        <textarea
          type={type}
          inputMode={inputMode}
          onBlur={() => setIsFocus(false)}
          onFocus={() => setIsFocus(true)}
          onChange={onChange}
          placeholder={placeholder}
          value={value}
          className={`${
            isFocus
              ? "border-2 border-brandBlue-200"
              : "border border-brandGray-100"
          } absolute px-4 py-4  rounded-4px focus:outline-none w-full text-brandBlack text-16px font-normal `}
          rows={rows}
        ></textarea>
      </div>
    </>
  );
}

export default AreaText;
