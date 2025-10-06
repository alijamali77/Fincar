import Text4 from "@/components/Common/Typography/Text4";

function ViewAdvanced({ isEnquiryAdmin, handleScroll, tab, ViewQuote,isFBT }) {
  const scroll = () => {
    const element = document.getElementById("quoteDetails");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div className="flex flex-col gap-10px  items-center  lg:flex-row lg:justify-between lg:items-start">
      <span className={`text-12px font-normal text-brandZinc-500 leading-16px text-center ${isFBT && tab && isEnquiryAdmin  !== "Admin Copy"  ? "mb-10" : ""}`}>
        Estimate includes finance, insurance, fuel and running costs.
      </span>
      {isEnquiryAdmin && tab === "Admin Copy" && (
        <div onClick={handleScroll} className={isFBT ? "mb-10" : null}>
          <Text4 className="text-brandBlue cursor-pointer ">
            View breakdown of costs
          </Text4>
        </div>
      )}
      {ViewQuote && (
        <div onClick={scroll}>
          <Text4 className="text-brandBlue cursor-pointer lg:pb-10">
            View breakdown of cost
          </Text4>
        </div>
      )}
    </div>
  );
}

export default ViewAdvanced;
