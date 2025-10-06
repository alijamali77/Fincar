import QuoteDetails2 from "@/components/Common/QuoteDetails/QuoteDetails2";
import CustomerDetails2 from "@/components/Common/CustomerDetails/CustomerDetails2";

function CustomerInfo({ query }) {
  return (
    <>
      <QuoteDetails2 data={query?.quote} isResponsive/>
      <CustomerDetails2 data={query?.customer} isResponsive/>
    </>
  );
}

export default CustomerInfo;
