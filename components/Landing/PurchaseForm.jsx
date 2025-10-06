import { useState, useEffect } from "react";
import FormContainer from "../Common/PurchaseForm/FormContainer";
import styles from "../Common/PurchaseForm/PurchaseForm.module.css";
import styled from "@emotion/styled";
import useNewQuote from "@/src/hooks/useNewQuote";
import removeSign from "@/src/func/removeSign";
import { useRouter } from "next/router";
import ModalLoading from "../Common/ModalLoading";
import getBackgroundImage from "@/src/func/getBackgroundImage";
import { getImageProps } from "next/image";
import LimitModal from "../Common/LimitModal";

const Div = styled.div`
  // Remove the top positioning that's creating the gap
  ${({ tab }) => tab === "NewCar" ? "" : ""}
  ${({ tab }) => tab === "NewCar" ? "" : ""}
`;

function PurchaseForm({ dataLanding, company, children }) {
  const [tab, setTab] = useState("NewCar");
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
    FBT:false,
    Co2:false
  });
  const [openLimitModal,setOpenLimitModal] = useState(false);
  const [errorMessage,setErrorMessage] = useState("");
  const router = useRouter();

  const mutation = useNewQuote();

  // Capture referrer and UTM parameters on component mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Capture the actual document referrer (where user came from) only if not already stored
      if (!localStorage.getItem("referrer_url")) {
        const actualReferrer = document.referrer || "";
        if (actualReferrer) {
          localStorage.setItem("referrer_url", actualReferrer);
        }
      }
      
      // Capture and store UTM parameters from current URL only if not already stored
      if (!localStorage.getItem("utm_data")) {
        const urlParams = new URLSearchParams(window.location.search);
        const utmData = {};
        
        // Extract all UTM parameters
        for (const [key, value] of urlParams.entries()) {
          if (key.startsWith('utm_')) {
            utmData[key] = value;
          }
        }
        
        // Store UTM data if any UTM parameters were found
        if (Object.keys(utmData).length > 0) {
          localStorage.setItem("utm_data", JSON.stringify(utmData));
        }
      }
    }
  }, []);

  const url =
      typeof process.env.NEXT_PUBLIC_BASE_PATH !== "undefined"
          ? `${process.env.NEXT_PUBLIC_BASE_PATH}/img/Background/background1.png`
          : `/img/Background/background1.png`;

  const {
    props: { srcSet },
  } = getImageProps({
    alt: "novated-lease",
    width: "1440",
    height: "776",
    src: url,
  });

  const backgroundImage = getBackgroundImage(srcSet);

  let instantQuote = {
    make: formData?.make,
    model: formData?.model,
    variant: formData?.variant,
    auto_make_id: formData?.idMake,
    auto_model_id: formData?.idModel,
    auto_variant_id: formData?.idVariant,
    salary: removeSign(formData?.salary),
    avg_km: removeSign(formData?.avg_km),
    is_new: formData?.is_new,
    is_ev: formData?.is_ev,
    price: formData?.price ? removeSign(formData.price) : null,
    FBT : formData?.FBT,
    Co2: formData?.Co2,
  };

  const generateQuote = () => {
    const token = localStorage.getItem("access_token");
    // const partner_data = JSON.parse(localStorage.getItem("partner_data"))
    // if(partner_data){
    //   instantQuote = {
    //     ...instantQuote,
    //     partner_name:partner_data?.data?.company_name
    //   }
    // }
    // if (token) {
    //   mutation.mutate(instantQuote, {
    //     onSuccess: (data) => {
    //       if (data.data) {
    //         if (!data.meta.error) {
    //           if (router.pathname === "/novated-lease-calculator/") {
    //             router.push("/novated-lease-calculator/preliminary-quote");
    //           } else {
    //             router.push("/novated-lease-calculator/my-quotes");
    //           }
    //         } else {
    //           setErrorMessage(data.meta.msg);
    //         }
    //       }
    //     },
    //     onError: (error) => {
    //       setOpenLimitModal(true)
    //       setErrorMessage(error.message)
    //       console.log(error);
    //     },
    //   });
    // } else {
    //   router.push("/novated-lease-calculator/novated-lease");

    //   localStorage.setItem("dataLanding", JSON.stringify(instantQuote));
    //   localStorage.setItem("landingData", JSON.stringify(instantQuote));
    // }

    if(token){
      router.push("/novated-lease-calculator/preliminary-quote")
    } else {
      router.push("/novated-lease-calculator/novated-lease");
    }
    localStorage.setItem("dataLanding", JSON.stringify(instantQuote));
    localStorage.setItem("landingData", JSON.stringify(instantQuote));

  };

  return (
      <>
        <div
            className={`${styles.responsiveBackground} px-20px w-full py-10px`}
            style={{
              backgroundImage,
            }}
        >
          <div
              id="FormContainer"
              className="flex justify-center smm:px-20px z-10 pt-8 lg:pt-16"
          >
            <Div className="" tab={tab}>
              <FormContainer
                  dataLanding={dataLanding}
                  setTab={setTab}
                  company={company}
                  formData={formData}
                  setFormData={setFormData}
                  onClick={generateQuote}
              >
                {children}
              </FormContainer>
            </Div>
          </div>
        </div>
        <LimitModal open={openLimitModal} close={() => setOpenLimitModal(false)} errorMessage={errorMessage} />
        <ModalLoading open={mutation.isLoading} close={mutation.isLoading} e />
      </>
  );
}

export default PurchaseForm;
