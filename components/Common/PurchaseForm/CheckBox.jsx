import SelectedIcon from "@/components/Icon/Selected";
import { useState } from "react";

function CheckBox({ is, onClick }) {
  const [hover,setHover] = useState(false);

  const handleHover = (status) => {
    
  }

  return (
    <>
      {is ? (
        <div className="rounded-full  hover:bg-[#a28ae314]  flex items-center justify-center relative">
          <div
            className={`absolute rounded-full left-[-9px] w-[35px] h-[35px]  cursor-pointer z-10 ${hover ? "bg-[#8c6fdb14]" :""}`}
            
          />

          <div
            className="bg-brandBlue cursor-pointer w-[18px] h-[18px]  rounded-4px flex items-center justify-center z-20"
            onClick={onClick}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <SelectedIcon size={"18px"} />
          </div>
        </div>
      ) : (
        <div className=" rounded-full  flex items-center justify-center relative">
          <div
            className={`absolute rounded-full left-[-9px] w-[35px] h-[35px]  cursor-pointer z-10 ${hover ? "bg-[#8c6fdb14]" :""}`}
          />
          <div
            className="cursor-pointer w-[18px] h-[18px] border border-brandBlack-500 rounded-4px flex items-center justify-center z-20 bg-white"
            onClick={onClick}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <SelectedIcon size={"18px"} />
          </div>
        </div>
      )}
      {/* {!is ? (
        <div className="w-[36px] h-[36px] rounded-full hover:bg-[#a28ae314] flex items-center justify-center">
        <div
          className="cursor-pointer w-[18px] h-[18px] border border-brandBlack-500 rounded-4px flex items-center justify-center"
          onClick={onClick}
        ></div>
      </div>
      ) : null} */}
    </>
  );
}

export default CheckBox;
