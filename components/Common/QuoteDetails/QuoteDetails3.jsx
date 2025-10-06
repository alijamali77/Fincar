import BallotIcon from "../../Icon/Ballot";
import AdvancedQuote3 from "./AdvancedQuote3";
import Quote3 from "./Quote3";

function QuoteDetails3({ data, lastUpdate }) {
  return (
    <>
      <div className=" p-[2vw] rounded-[0.5vw] shadow-Elevation  gap-[2vw] flex flex-col">
        <div className="flex justify-between">
          <div className="flex h-[2vw] items-center gap-[0.8vw]">
            <BallotIcon color="black" width="2.1vw" height="5vh" />
            <h3 className="text-black  text-[1.8vw] font-semibold leading-36px ">
              Quote details
            </h3>
          </div>
          <div>
            <p className="text-center text-[0.8vw] leading-[2vw] font-medium text-brandGray-200 ">
              Last updated :{" "}{lastUpdate}
            </p>
          </div>
        </div>
        <Quote3 className="w-full" data={data} />
        <AdvancedQuote3 className="w-full" data={data} />
      </div>
    </>
  );
}

export default QuoteDetails3;
