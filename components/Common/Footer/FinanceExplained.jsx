import Description from "./FinanceExplained/Description";
import MadeFinCar from "./FinanceExplained/MadeFinCar";

function FinanceExplained() {
  return (
    <div className="font-roboto bg-brandWhite  w-full ">
      <div className="container gap-30px flex flex-col justify-center items-center py-40px lg:flex-row  lg:py-60px xl:py-60px 2xl:py-60px">
        <Description />
        <MadeFinCar />
      </div>
    </div>
  );
}

export default FinanceExplained;
