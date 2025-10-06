import compareQuote from "@/src/hooks/compareQuote";
import H1 from "./Common/Typography/H1";
import { useQuery } from "react-query";
import QuoteCard from "./QuoteCard";
import ModalLoading from "./Common/ModalLoading";
import Text3Thin from "./Common/Typography/Text3Thin";
import Button from "./Common/Button";
import Link from "next/link";
import styled from "@emotion/styled";
import Text3 from "./Common/Typography/Text3";
import RedirectWrap from "./Common/RedirectWrap";

const Div = styled.div`
  background-image: url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='%236092DDFF' stroke-width='2' stroke-dasharray='15' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e");
  border-radius: 8px;
`;

function Quotes() {
  const { data, isLoading, error } = compareQuote();

  return (
    <div className="border-b border-brandNeutral w-full py-60px">
      <div className="container flex flex-col gap-30px lg:gap-60px">
        <H1 className="text-brandBlue">My Quotes</H1>
        <RedirectWrap>
          <div className="flex flex-col gap-8">
            {Array.isArray(data?.data?.quotes_list) && data?.data?.quotes_list.map((car, index) => (
              <QuoteCard key={index} query={car} />
            ))}
            {Array.isArray(data?.data?.car_list) && data?.data?.car_list.length < 5 ? (
              <Div className=" p-10 w-full flex flex-col justify-center items-center gap-4">
                <Text3Thin>You can create up to 5 saved quotes.</Text3Thin>
                <Link href="/novated-lease-calculator/my-quotes/new-quote" className="w-full">
                  <Button className="text-brandBlue bg-white border border-brandBlue bg-">
                    Create a new quote
                  </Button>
                </Link>
              </Div>
            ) : null}
          </div>
          {Array.isArray(data?.data?.car_list) && data?.data?.car_list.length >= 5 ? (
            <div className="w-full p-4 rounded-8px bg-brandAmber-100 ">
              <Text3 className="text-brandStone text-center leading-8">
                You can only create up to 5 saved quotes.
                <br />
                For further assistance, call FinCar at 1300346227.
              </Text3>
            </div>
          ) : null}
        </RedirectWrap>

        <ModalLoading open={isLoading} close={isLoading} />
      </div>
    </div>
  );
}

export default Quotes;
