import Title from "./UnresponsivePdf/Title";
import QuoteDetails2 from "../Common/QuoteDetails/QuoteDetails2";
import CustomerDetails2 from "../Common/CustomerDetails/CustomerDetails2";
import NovatedLeaseQuote2 from "../Common/NovatedLeaseQuote/NovatedLeaseQuote2";

function UnresponsivePdf({ data }) {
  return (
    <>
      <div
        id="Pdf"
        className=" w-[1210px] h-[1685px]  mx-auto p-40px bg-white flex flex-col gap-60px"
      >
        <Title />
        <NovatedLeaseQuote2 data={data?.lead} />
        <div className="flex flex-col gap-20px">
          <QuoteDetails2 data={data?.lead} />
          <CustomerDetails2
            data={data?.profile?.user}
            comments={data?.profile?.comments}
          />
        </div>
      </div>
    </>
  );
}

export default UnresponsivePdf;
