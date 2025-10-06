import { useEffect, useState } from "react";
import Message from "@/components/PreliminaryQuote/Message/Message";
import ModalLoading from "@/components/Common/ModalLoading";

function Input2({
  setSendEnquiry,
  handleComment,
  comment,
  sendEnquiry,
  handleSendEnquiry,
  handleUpdateButton,
  value,
  onChange,
  placeholder,
  inputMode,
  type,
  isPreliminary,
  isValid,
  AdminCopy,
  handleRemove,
}) {
  const [isFocus, setIsFocus] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [str, setStr] = useState("Delete key pressed!");

  const handleKeyDown = (event) => {
    if (event.key === "Backspace") {
      setStr(str.slice(0, -1));
      console.log(str);
      // Handle the delete event here
    }
  };

  //   useEffect(() =>{
  //  str = "Delete key pressed!"
  //   },[])

  return (
    <>
      <div
        className={` ${
          isFocus
            ? "border-2 border-brandBlue-200"
            : "border border-brandGray-100"
        } tracking-0.5  font-roboto  w-full relative h-50px rounded-4px
  
     `}
      >
        <label
          className={`text-12px ${
            isFocus ? " text-brandBlue " : "text-brandBlack "
          } font-roboto absolute bottom-43px z-20 font-normal left-2 px-2 bg-brandSky-200 ${
            isFocus || value ? "" : "hidden"
          } `}
        >
          {placeholder}
        </label>
        {placeholder === "Example Interest Rate" && !AdminCopy && (
          <div className="hidden lg:block">
            <span
              className={`text-10px $ font-roboto absolute bottom-[55px] z-20 font-bold right-[-8px] px-2  } `}
              style={{ letterSpacing: "0.1px" }}
            >
              *Depends largely on your personal situation. Click{" "}
              <span
                className="text-brandBlue cursor-pointer"
                onClick={() =>
                  !sendEnquiry
                    ? handleSendEnquiry(setOpenModal, setIsLoading)
                    : handleUpdateButton(setOpenModal, setIsLoading)
                }
              >
                here
              </span>{" "}
              to speak with a consultant
            </span>
          </div>
        )}
        <input
          inputMode={inputMode}
          onBlur={() => setIsFocus(false)}
          onFocus={() => setIsFocus(true)}
          onChange={onChange}
          placeholder={placeholder}
          value={value}
          onKeyDown={handleRemove}
          className={` absolute z-10 px-4 h-full rounded-4px focus:outline-none w-full text-brandBlack text-16px font-normal placeholder:text-brandZinc-500 placeholder:text-15px `}
          type={type}
        />
        <Message
          open={openModal}
          close={() => setOpenModal(false)}
          setSendEnquiry={setSendEnquiry}
        />
        <ModalLoading open={isLoading} close={isLoading} />
      </div>
      {placeholder === "Example Interest Rate" && !AdminCopy && (
        <div className="flex items-center lg:hidden">
          <span
            className={`text-12px ${
              isFocus ? " text-brandBlue " : "text-brandBlack "
            } font-roboto  z-20 font-bold  px-2  ${
              isFocus || value ? "" : "hidden"
            } `}
            style={{ letterSpacing: "0.1px" }}
          >
            *Depends largely on your personal situation. Click{" "}
            <span
              className="text-brandBlue cursor-pointer"
              onClick={() =>
                !sendEnquiry
                  ? handleSendEnquiry(setOpenModal, setIsLoading)
                  : handleUpdateButton(setOpenModal, setIsLoading)
              }
            >
              here
            </span>{" "}
            to speak with a consultant
          </span>
        </div>
      )}
    </>
  );
}

export default Input2;
