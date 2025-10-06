import Text4 from "@/components/Common/Typography/Text4";

function Tab({tab,handleClickTab}) {
  return (
    <div className="bg-brandSky-200 w-full flex">
      <div className={`w-1/2  p-10px cursor-pointer text-center ${tab === "Customer details" ? "border-brandBlue border-b-2 text-brandBlack-100" : "border-gray-200 border-b-2 text-brandBlack-200"}`} onClick={()=>handleClickTab("Customer details")}>
        <Text4 className="text-brandBlack-100 ">Customer details</Text4>
      </div>
      <div className={`w-1/2  p-10px cursor-pointer text-center ${tab === "Admin Copy" ? "border-brandBlue border-b-2 text-brandBlack-100" : "border-gray-200 border-b-2 text-brandBlack-200"}`} onClick={()=>handleClickTab("Admin Copy")}>
        <Text4 className=" ">Admin Copy</Text4>
      </div>   
    </div>
  );
}

export default Tab;
