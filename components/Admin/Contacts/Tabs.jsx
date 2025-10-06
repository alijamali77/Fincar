import Text4 from "@/components/Common/Typography/Text4";

function Tabs({tab, handleClick}) {
  return (
    <div className="w-full flex">
      <div className={`w-1/2  p-10px cursor-pointer text-center ${tab === "customerDetails" ? "border-[#E6A226] border-b-2 text-brandBlack-100" : "border-gray-200 border-b-2 text-brandBlack-200"}`} onClick={()=>handleClick("customerDetails")}>
        <Text4 className="text-brandBlack-100 text-lg">Customer details</Text4>
      </div>
      <div className={`w-1/2  p-10px cursor-pointer text-center ${tab === "applications" ? "border-[#E6A226] border-b-2 text-brandBlack-100" : "border-gray-200 border-b-2 text-brandBlack-200"}`} onClick={()=>handleClick("applications")}>
        <Text4 className="text-lg">Applications</Text4>
      </div>   
    </div>
  );
}

export default Tabs;
