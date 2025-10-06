import BallotIcon from "@/components/Icon/Ballot";
import Advancedquote2 from "./AdvancedQuote2";
import Quote2 from "./Quote2";

function QuoteDetails2({ data, isResponsive }) {
  return (
    <div
      className={`p-20px rounded-8px shadow-Elevation  gap-30px flex flex-col `}
    >
      <div className="flex gap-10px">
        <div className="">
          <BallotIcon color={isResponsive ? "#265EA7" : "black"} />
        </div>

        <h3
          className={` text-28px font-semibold leading-36px ${
            isResponsive ? "text-brandBlue" : "text-black"
          }`}
        >
          Quote details
        </h3>
      </div>
      <Quote2 className="w-full" data={data} isResponsive={isResponsive} />
      <Advancedquote2
        className="w-full"
        data={data}
        isResponsive={isResponsive}
      />
    </div>
  );
}

export default QuoteDetails2;
