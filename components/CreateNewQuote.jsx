import Footer from "./Common/Footer/Footer";
import Navbar from "./Common/Navbar/Navbar";
import FormContainer from "./Common/PurchaseForm/FormContainer";
import { useEffect, useState } from "react";
import ModalLoading from "./Common/ModalLoading";
import Back from "./Common/Back";
import { useRouter } from "next/router";
import useNewQuote from "@/src/hooks/useNewQuote";
import removeSign from "@/src/func/removeSign";
import RedirectWrap from "./Common/RedirectWrap";
import LimitModal from "./Common/LimitModal";

function CreateNewQuote() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    avg_km: null,
    salary: null,
    make: null,
    model: null,
    variant: null,
    price: null,
    idMake: null,
    idModel: null,
    idVariant: null,
    is_ev: false,
    is_new: true,
  });
  const [openLimitModal,setOpenLimitModal] = useState(false)
  const [errorMessage,setErrorMessage] = useState("");
  

  const mutation = useNewQuote();

  let instantQuote = {
    make: formData.make,
    model: formData.model,
    variant: formData.variant,
    auto_make_id: formData.idMake,
    auto_model_id: formData.idModel,
    auto_variant_id: formData.idVariant,
    salary: removeSign(formData.salary),
    avg_km: removeSign(formData.avg_km),
    is_new: formData.is_new,
    is_ev: formData.is_ev,
    price: removeSign(formData.price) || null,
  };

  const createNewQuote = () => {
    const partner_data = JSON.parse(localStorage.getItem("partner_data"))

    if(partner_data){
      instantQuote = {
        ...instantQuote,
        partner_name:partner_data?.data?.company_name
      }
    }

    mutation.mutate(instantQuote, {
      onSuccess: (data) => {
        if (data.data) {
          if (!data.meta.error) {
            if (router.pathname === "/novated-lease-calculator/") {
              router.push("/novated-lease-calculator/preliminary-quote");
            } else {
              router.push("/novated-lease-calculator/my-quotes");
            }
          } else {
            setErrorMessage(data.meta.msg);
          }
        }
      },
      onError: (error) => {
        setOpenLimitModal(true)
        setErrorMessage(error.message)
        console.log(error);
      },
    });
  };

  return (
    <>
      <Navbar />
      <div className="border-b border-brandNeutral w-full">
        <div className="py-60px container  lg:py-60px  flex flex-col items-center gap-40px">
          <div className="flex justify-start w-full">
            <Back big />
          </div>
          <RedirectWrap>
            <div
              id="FormContainer"
              className="  w-full max-w-[800px]   flex justify-center items-center"
            >
              <div className="container flex flex-col justify-center  ">
                <FormContainer
                  NewQuote
                  formData={formData}
                  setFormData={setFormData}
                  onClick={createNewQuote}
                >
                  <p className="text-center text-brandBlue text-32px lg:text-45px leading-40px font-semibold font-roboto capitalize">
                    Generate New Quote
                  </p>
                </FormContainer>
              </div>
            </div>
          </RedirectWrap>
        </div>
      </div>
      <ModalLoading open={mutation.isLoading} close={mutation.isLoading} />
      <LimitModal open={openLimitModal} close={() => setOpenLimitModal(false)} errorMessage={errorMessage} />
      <Footer />
    </>
  );
}

export default CreateNewQuote;
