import ModalLoading from "../ModalLoading";
import PdfModal from "@/components/PreliminaryQuote/PdfModal";
import Spend from "./Estimate/Spend";
import ViewAdvanced from "./Estimate/ViewAdvanced";
import Button from "../Button";
import { useEffect, useState } from "react";
import usePdf from "@/src/hooks/usePdf";
import ImageFBT from "./ImageFBT";
import CreateLodgeModal from "@/components/CustomizeNovatedLease/CreateAccount/CreateLodgeModal";
import CreateAccountModal from "@/components/CustomizeNovatedLease/CreateAccount/CreateAccountModal";
import Message from "@/components/PreliminaryQuote/Message/Message";

function Estimate({
  data,
  isPreliminaryquote,
  isEnquiryAdmin,
  handleScroll,
  tab,
  ViewQuote,
  isPreliminaryPage,
  handleSendEnquiry,
  comment,
  setSendEnquiry,
  handleComment,
  showEnquireButton = true
}) {
  const [url, setUrl] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [openEnquiryModal, setOpenEnquiryModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [image, setImage] = useState("");
  const [openLodgeModal, setOpenLodgeModal] = useState(false);

  const [infoPdf, setInfoPdf] = useState({});

  useEffect(() => {
    // let access_token = localStorage.getItem("access_token");
    // let token = `Bearer ${access_token}`;
    // setIsLoading(true);
    // fetch(`api/Pdf?token=${encodeURIComponent(token)}`)
    //   .then((res) => res.blob()) // handle the response as a blob
    //   .then((blob) => {
    //     // create an object URL from the blob
    //     setUrl(URL.createObjectURL(blob));
    //     setIsLoading(false);
    //   })
    //   .catch((error) => {
    //     console.log("Some other error occurred:", error);
    //   });
  }, []);

  const { data: dataPdf, error } = usePdf(
    data, // Pass the existing data instead of just the ID
    !isPreliminaryquote,
    isPreliminaryPage
  );

  const handleDownloadPdf = async () => {
    if (typeof window !== "undefined") {
      if (dataPdf) {
        setInfoPdf(dataPdf.data);
        setOpenModal(true);
        // Pass original image URL without triggering conversion immediately
        setImage(dataPdf?.data?.lead?.make_model_variant_image);
      } else {
        console.log("error is:", error);
      }
    }
  };

  const handleEnquireNow = () => {
    if (handleSendEnquiry && setSendEnquiry) {
      handleSendEnquiry(setOpenEnquiryModal, setIsLoading);
    }
  };

  useEffect(() => {
    // if (dataPdf?.data?.lead?.make_model_variant_image) {
    //   fetch(
    //     `/api/turnToPng?imageUrl=${dataPdf?.data?.lead?.make_model_variant_image}`
    //   )
    //     .then((response) => response.blob())
    //     .then((blob) => {
    //       setImageBlob(URL.createObjectURL(blob));
    //     });
    // }
    // fetch(dataPdf?.data?.lead?.make_model_variant_image, {
    //   method: "GET",
    //   headers: {
    //     "Content-type": "application/json",
    //     accept: "application/json",
    //   },
    // })
    //   .then((res) => res.blob())
    //   .then((blob) => {
    //     setImageBlob(URL.createObjectURL(blob));
    //   });
  }, [dataPdf]);

  return (
    <div className="flex flex-col gap-30px w-full ">
      <div className="bg-brandGray-50 rounded-8px p-30px flex flex-col gap-30px w-full relative">
        <Spend data={data} isPreliminaryquote={isPreliminaryquote} />
        <ViewAdvanced
          isEnquiryAdmin={isEnquiryAdmin}
          handleScroll={handleScroll}
          tab={tab}
          ViewQuote={ViewQuote}
          isFBT={data?.is_fbt}
        />
        {isPreliminaryquote && (
          <div className="flex flex-col gap-15px">
            <Button
              className="text-white bg-brandBlue"
              onClick={handleDownloadPdf}
            >
              Export Quote as PDF
            </Button>
            {handleSendEnquiry && showEnquireButton && (
              <Button
                className="bg-brandYellow shadow-brandYellow hover:bg-brandYellow-600 hover:shadow-brandButton active:shadow-none text-white"
                onClick={handleEnquireNow}
              >
                Enquire Now
              </Button>
            )}
          </div>
        )}
        <ImageFBT
          is_fbt={data?.is_fbt}
          className="w-[230px] absolute bottom-[-20px] right-[-40px]"
        />
      </div>
      {isPreliminaryquote && (
        <>
          <PdfModal
            open={openModal}
            close={() => setOpenModal(false)}
            url={url}
            infoPdf={infoPdf}
            imageUrl={image}
          />
          <ModalLoading
            open={isLoading}
            close={isLoading}
          />
          <CreateLodgeModal
            open={openLodgeModal}
            closeModal={() => setOpenLodgeModal(false)}
            openPdfModal={handleDownloadPdf}
            typeButton="pdf"
          />
          {setSendEnquiry && (
            <Message
              open={openEnquiryModal}
              close={() => setOpenEnquiryModal(false)}
              setSendEnquiry={setSendEnquiry}
            />
          )}
        </>
      )}
    </div>
  );
}

export default Estimate;
