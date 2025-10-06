import Image from "next/image";
import Text3 from "./Common/Typography/Text3";
import Text2 from "./Common/Typography/Text2";
import Text5 from "./Common/Typography/Text5";
import Button from "./Common/Button";
import Text1 from "./Common/Typography/Text2";
import Link from "next/link";
import styled from "@emotion/styled";
import NextImage from "./Common/NextImage";
import CarImage from "./Common/CarImage";
import { handlePay, handleSave } from "@/src/func/handlePay";
import { useQueryClient } from "react-query";
import useDeleteQuote from "@/src/hooks/useDeleteQuote";
import ModalLoading from "./Common/ModalLoading";

const Div = styled.div`
  background-size: cover;
  background-position: center;
  width: 100%;
  max-width: 260px;
  position: relative;
  overflow: hidden;
  aspect-ratio: 1.8;
`;

function QuoteCard({ query }) {
  const deleteQuote = useDeleteQuote(query.id);
  const queryClient = useQueryClient();

  const handleDelete = () => {
    deleteQuote.mutate("", {
      onSuccess: (data) => {
        if (!data?.meta?.error) {
          queryClient.invalidateQueries({ queryKey: ["compare-quotes"] });
          console.log("delete is succsseful")
        } else {
          console.log("error is", data?.meta?.msg);
        }
      },
      onError: (error) => {
        console.log("error is:", error);
      },
    });
  };
  return (
    <div className="p-20px rounded-4px shadow-Elevation border border-gray-200">
      <div className="flex flex-col lg:flex-row gap-30px items-center justify-center">
        <Div className="flex justify-center items-center ">
          <CarImage
            src={query?.make_model_variant_image}
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            className="w-full "
            priority="true"
          />
        </Div>
        <div className="flex flex-col flex-1 gap-3 w-full">
          <div className="flex flex-col lg:flex-row justify-between gap-5 w-full mb-2">
            <Text2 className="text-brandBlack">
              {query.make_model_variant_name}
            </Text2>
            <Text1 className="text-brandBlue">
              ${query?.msrp?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
              {/* $66,000 */}
            </Text1>
          </div>
          <Text5 className="text-brandGray-150">
            {" "}
            Created on {query.created_at} {/* Created on 10 Oct 2023 */}
          </Text5>
          <Text5 className="text-brandGray-150">
            {" "}
            You pay ${handlePay("Per week", query?.you_pay)} per week
            {/* Last updated on: 10 mins ago */}
          </Text5>
          <Text5 className="text-brandGray-150">
            {" "}
            You save ${handleSave("", query?.you_save)} per year
            {/* Last updated on: 10 mins ago */}
          </Text5>
          <div className="flex gap-4  flex-col lg:flex-row">
            <Link
              href={`/novated-lease-calculator/my-quotes/compare-quotes/${query?.id}`}
              className="w-full order-2"
            >
              <Button className="text-white bg-brandBlue  ">
                Compare Quotes
              </Button>
            </Link>
            <Link
              href={`/novated-lease-calculator/my-quotes/view-quote/${query?.id}`}
              className="w-full  order-1"
            >
              <Button className="text-brandBlue bg-white border border-brandBlue  order-1">
                View Quote
              </Button>
            </Link>
            <Button
              className="text-brandBlue bg-white border border-brandBlue  order-1"
              onClick={handleDelete}
            >
              Delete Quote
            </Button>
          </div>
        </div>
      </div>
      <ModalLoading
        open={deleteQuote.isLoading || queryClient.isLoading}
        close={deleteQuote.isLoading || queryClient.isLoading}
      />
    </div>
  );
}

export default QuoteCard;
