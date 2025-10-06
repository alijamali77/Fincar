import Link from "next/link";
import Button from "./Button";
import useNewQuote from "@/src/hooks/useNewQuote";
import { useState } from "react";
import LimitModal from "./LimitModal";
import MessageModal from "../CustomizeNovatedLease/CreateAccount/MessageModal";
import removeSign from "@/src/func/removeSign";
import ModalLoading from "./ModalLoading";

function ButtonsQuote({ id, showSaveButton, noCompareQuote }) {
  const [openLimitModal, setOpenLimitModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [messageModal, setMessageModal] = useState(false);

  const mutation = useNewQuote();

  const generateQuote = async () => {
    const quote = await JSON.parse(localStorage.getItem("dataLanding"));

    // let instantQuote = {
    //   make: quote?.make,
    //   model: quote?.model,
    //   variant: quote?.variant,
    //   auto_make_id: quote?.idMake,
    //   auto_model_id: quote?.idModel,
    //   auto_variant_id: quote?.idVariant,
    //   salary: removeSign(quote?.salary),
    //   avg_km: removeSign(quote?.avg_km),
    //   is_new: quote?.is_new,
    //   is_ev: quote?.is_ev,
    //   price: quote?.price ? removeSign(quote.price) : null,
    //   FBT : quote?.FBT,
    //   Co2: quote?.Co2,
    // };

    const token = localStorage.getItem("access_token");
    const partner_data = JSON.parse(localStorage.getItem("partner_data"));

    if (partner_data) {
      instantQuote = {
        ...instantQuote,
        partner_name: partner_data?.data?.company_name,
      };
    }

    mutation.mutate(quote, {
      onSuccess: (data) => {
        if (data.data) {
          if (!data.meta.error) {
            // if (router.pathname === "/novated-lease-calculator/") {
            //   router.push("/novated-lease-calculator/preliminary-quote");
            // } else {
            //   router.push("/novated-lease-calculator/my-quotes");
            // }
            setMessageModal(true);
          } else {
            setErrorMessage(data.meta.msg);
          }
        }
      },
      onError: (error) => {
        setOpenLimitModal(true);
        setErrorMessage(error.message);
        console.log(error);
      },
    });

    // router.push("/novated-lease-calculator/preliminary-quote")
  };

  return (
    <>
      <div className="flex gap-4  flex-col lg:flex-row">
        <Link href="/novated-lease-calculator/my-quotes/new-quote" className="w-full order-2">
          <Button className="text-white bg-brandBlue  " type="submit">
            Create a New Quote
          </Button>
        </Link>
        {!noCompareQuote ? (
          <Link
            href={`/novated-lease-calculator/my-quotes/compare-quotes/${id}`}
            className="w-full order-1"
          >
            <Button className="text-brandBlue bg-white border border-brandBlue  ">
              Compare Quotes
            </Button>
          </Link>
        ) : null}
        {showSaveButton ? (
          <>
            <Button
              className="text-white bg-brandBlue  order-3"
              type="submit"
              onClick={generateQuote}
            >
              Save
            </Button>
          </>
        ) : null}
      </div>
      <LimitModal
        open={openLimitModal}
        close={() => setOpenLimitModal(false)}
        errorMessage={errorMessage}
      />
      <MessageModal
        text="Your quote has been saved successfully!"
        open={messageModal}
        close={() => setMessageModal(false)}
        quoteId={mutation?.data?.data?.id}
      />
      <ModalLoading open={mutation.isLoading} close={mutation.isLoading} />
    </>
  );
}

export default ButtonsQuote;
