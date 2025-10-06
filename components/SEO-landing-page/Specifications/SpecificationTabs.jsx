import PlainImg from "@/components/Common/PlainImg";
import Text4 from "@/components/Common/Typography/Text4";
import { useRouter } from "next/router";
import { useState } from "react";

function SpecificationTabs({ setTab, tab }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { make } = router.query;
  const { model } = router.query;

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleSelect = (tab) => {
    setTab(tab);
  };
  return (
    <>
      <div className="hidden lg:flex gap-2 ">
        <div
          onClick={() => handleSelect("Description")}
          className={`w-[150px] border-b-2 border-brandYellow rounded-tl-8px rounded-tr-8px py-3 text-center cursor-pointer ${
            tab === "Description" ? "bg-brandWhite" : "bg-brandPink"
          }`}
        >
          <Text4 className="text-brandBlue ">Description</Text4>
        </div>
        <div
          onClick={() => handleSelect("Details")}
          className={`w-[150px] border-b-2 border-brandYellow rounded-tl-8px rounded-tr-8px py-3 text-center cursor-pointer ${
            tab === "Details" ? "bg-brandWhite" : "bg-brandPink"
          }`}
        >
          <Text4 className="text-brandBlue ">Details</Text4>
        </div>
        <div
          onClick={() => handleSelect("Features")}
          className={`w-[150px] border-b-2 border-brandYellow rounded-tl-8px rounded-tr-8px py-3 text-center cursor-pointer ${
            tab === "Features" ? "bg-brandWhite" : "bg-brandPink"
          }`}
        >
          <Text4 className="text-brandBlue ">Features</Text4>
        </div>
        <div
          onClick={() => handleSelect("Engine")}
          className={`w-[150px] border-b-2 border-brandYellow rounded-tl-8px rounded-tr-8px py-3 text-center cursor-pointer ${
            tab === "Engine" ? "bg-brandWhite" : "bg-brandPink"
          }`}
        >
          <Text4 className="text-brandBlue ">Engine</Text4>
        </div>
        <div
          onClick={() => handleSelect("Drive Train")}
          className={`w-[150px] border-b-2 border-brandYellow rounded-tl-8px rounded-tr-8px py-3 text-center cursor-pointer ${
            tab === "Drive Train" ? "bg-brandWhite" : "bg-brandPink"
          }`}
        >
          <Text4 className="text-brandBlue ">Drive Train</Text4>
        </div>
        <div
          onClick={() => handleSelect("Fuel")}
          className={`w-[150px] border-b-2 border-brandYellow rounded-tl-8px rounded-tr-8px py-3 text-center cursor-pointer ${
            tab === "Fuel" ? "bg-brandWhite" : "bg-brandPink"
          }`}
        >
          <Text4 className="text-brandBlue ">Fuel</Text4>
        </div>
        <div
          onClick={() => handleSelect("Dimensions")}
          className={`w-[150px] border-b-2 border-brandYellow rounded-tl-8px rounded-tr-8px py-3 text-center cursor-pointer ${
            tab === "Dimensions" ? "bg-brandWhite" : "bg-brandPink"
          }`}
        >
          <Text4 className="text-brandBlue ">Dimensions</Text4>
        </div>
        <div
          onClick={() => handleSelect("Towing Capacity")}
          className={`w-[150px] border-b-2 border-brandYellow rounded-tl-8px rounded-tr-8px py-3 text-center cursor-pointer ${
            tab === "Towing Capacity" ? "bg-brandWhite" : "bg-brandPink"
          }`}
        >
          <Text4 className="text-brandBlue ">Towing Capacity</Text4>
        </div>
      </div>
      <div
        onClick={toggleDropdown}
        className={`relative  cursor-pointer w-full  border-b-2 border-brandYellow rounded-tl-8px rounded-tr-8px py-3  bg-brandWhite flex justify-between items-center lg:hidden`}
      >
        <Text4 className="pl-4 text-brandZinc-500 leading-[16px]">{tab}</Text4>
        <div className="w-48px flex items-center justify-center">
          <PlainImg src="/img/Icon/keyboard_arrow_down.svg" className="w-[25] h-[25]"/>
        </div>
        {isOpen && (
          <div className="absolute top-full flex flex-col py-3  bg-brandPink w-full rounded-bl-8px rounded-br-8px shadow-light">
            <Text4
              className={`text-brandZinc cursor-pointer pl-4 py-3 hover:bg-brandIndigo ${
                tab === "Description" ? "bg-brandWhite" : ""
              }`}
              onClick={() => handleSelect("Description")}
            >
              Description
            </Text4>
            <Text4
              className={`text-brandZinc cursor-pointer pl-4 py-3 hover:bg-brandIndigo ${
                tab === "Details" ? "bg-brandWhite" : ""
              }`}
              onClick={() => handleSelect("Details")}
            >
              Details
            </Text4>
            <Text4
              className={`text-brandZinc cursor-pointer pl-4 py-3 hover:bg-brandIndigo ${
                tab === "Features" ? "bg-brandWhite" : ""
              }`}
              onClick={() => handleSelect("Features")}
            >
              Features
            </Text4>
            <Text4
              className={`text-brandZinc cursor-pointer pl-4 py-3 hover:bg-brandIndigo ${
                tab === "Engine" ? "bg-brandWhite" : ""
              }`}
              onClick={() => handleSelect("Engine")}
            >
              Engine
            </Text4>
            <Text4
              className={`text-brandZinc cursor-pointer pl-4 py-3 hover:bg-brandIndigo ${
                tab === "Drive Train" ? "bg-brandWhite" : ""
              }`}
              onClick={() => handleSelect("Drive Train")}
            >
              Drive Train
            </Text4>
            <Text4
              className={`text-brandZinc cursor-pointer pl-4 py-3 hover:bg-brandIndigo ${
                tab === "Fuel" ? "bg-brandWhite" : ""
              }`}
              onClick={() => handleSelect("Fuel")}
            >
              Fuel
            </Text4>
            <Text4
              className={`text-brandZinc cursor-pointer pl-4 py-3 hover:bg-brandIndigo ${
                tab === "Dimensions" ? "bg-brandWhite" : ""
              }`}
              onClick={() => handleSelect("Dimensions")}
            >
              Dimensions
            </Text4>
            <Text4
              className={`text-brandZinc cursor-pointer pl-4 py-3 hover:bg-brandIndigo ${
                tab === "Towing Capacity" ? "bg-brandWhite" : ""
              }`}
              onClick={() => handleSelect("Towing Capacity")}
            >
              Towing Capacity
            </Text4>
          </div>
        )}
      </div>
    </>
  );
}

export default SpecificationTabs;
