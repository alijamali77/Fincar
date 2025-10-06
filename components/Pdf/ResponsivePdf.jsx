import Title from "./ResponsivePdf/Title";
import QuoteDetails3 from "../Common/QuoteDetails/QuoteDetails3";
import CustomerDetails3 from "../Common/CustomerDetails/CustomerDetails3";
import NovatedLeaseQuote3 from "../Common/NovatedLeaseQuote/NovatedLeaseQuote3";

function ResponsivePdf({ data }) {
  return (
    <>
      <div
        id="Pdf"
        className=" w-full smm:w-[85vw] lg:w-[75vw] pb-[30vw]  mx-auto p-[3vw] bg-white flex flex-col gap-[5vw]"
      >
        <Title />
        <NovatedLeaseQuote3 data={data?.lead} />
        <div className="flex flex-col gap-[1.4vw]">
          <QuoteDetails3 data={data?.lead} lastUpdate={data?.last_updated} />
          {data?.profile ? (
            <CustomerDetails3
              data={data?.profile?.user}
              comments={data?.profile?.comments}
            />
          ) : null}
        </div>
      </div>
    </>
  );
}

export default ResponsivePdf;
