import Navbar from "./Common/Navbar/Navbar";
import IncludedServices from "./PreliminaryQuote/IncludedServices";
import FinCarNovatedLeaseQuote from "./Common/FinCarNovatedLeaseQuote";
import NovatedLeaseQuote from "./Common/NovatedLeaseQuote";
import SendEnquiry from "./PreliminaryQuote/SendEnquiry";
import Footer from "./Common/Footer/Footer";
import { useState, useEffect, useContext } from "react";
import ModalLoading from "./Common/ModalLoading";
import { useRouter } from "next/router";
import LoadPage from "./Common/LoadPage";
import ButtonsQuote from "./Common/ButtonsQuote";
import QuoteDetails from "./Common/QuoteDetails/QuoteDetails";
import RedirectWrap from "./Common/RedirectWrap";
import ServerErrorMessage from "./Common/ServerErrorMessage";
import CreateLodgeModal from "./CustomizeNovatedLease/CreateAccount/CreateLodgeModal";
import Message from "./PreliminaryQuote/Message/Message";
import CreateAccountModal from "./CustomizeNovatedLease/CreateAccount/CreateAccountModal";
import LogStateAccount from "./context";

function Preliminary() {
  const [disableUpade, setDisableUpade] = useState(true);
  const [data, setData] = useState({});
  const [quoteDetails, setQuoteDetails] = useState({});
  const [updatedQuoteDetails, setUpdatedQuoteDetails] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [errorServer, setErrorServer] = useState("");
  const [openLodgeModal, setOpenLodgeModal] = useState(false);
  const router = useRouter();
  const [sendEnquiry, setSendEnquiry] = useState(false);
  const [comment, setComment] = useState("");
  const [isLodge, setIsLodge] = useState(false);
  const [idQuote, setIdQuote] = useState();
  const [typeButton, setTypeButton] = useState("");
  const [isToken, setIsToken] = useState(false);
  const [sendEnquiryMessageModal, setSendEnquiryMessageModal] = useState(false);
  const [openRegisterModal, setOpenRegisterModal] = useState(false);
  const isLogin = useContext(LogStateAccount);

  const handleComment = (e) => {
    setComment(e.target.value);
  };

  function isObjectEmpty(obj) {
    if (obj) {
      return Object.entries(obj).length !== 0;
    }
  }

  const handleSendEnquiry = (open, loading) => {
    const quoteDetails = document.getElementById("quoteDetails");
    setTypeButton("send enquiry");
    let sendComment = {
      comments: comment,
    };

    let access_token = localStorage.getItem("access_token");
    let lodge_token = localStorage.getItem("lodge_token");
    let token = `Bearer ${access_token || lodge_token}`;

    if (access_token || lodge_token) {
      if (!isObjectEmpty(errors)) {
        setIsLoading(true);
        fetch(
          `${
            process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL
          }/temporary-quote-add-comments/${updatedQuoteDetails.id || idQuote}`,
          {
            method: "POST",
            headers: {
              "content-type": "application/json",
              authorization: token,
            },
            body: JSON.stringify(sendComment),
          }
        )
          .then((responsive) => responsive.json())
          .then((data) => {
            setIsLoading(false);
            if (!data.meta.error) {
              setSendEnquiryMessageModal(true);
            } else {
              console.log(data.meta.error);
            }
          })
          .catch((error) => {
            setIsLoading(false);
            console.log("error is:", error);
          });
      } else {
        quoteDetails.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setOpenLodgeModal(true);
    }
  };

  const handleUpdateButton = (open, loading) => {
    const quoteDetails = document.getElementById("quoteDetails");
    let sendComment = {
      comments: comment,
    };

    if (disableUpade) {
      quoteDetails.scrollIntoView({ behavior: "smooth" });
    } else {
      let access_token = localStorage.getItem("access_token");
      let lodge_token = localStorage.getItem("lodge_token");
      let token = `Bearer ${access_token || lodge_token}`;
    }
  };

  const handleUpdateEnquiry = () => {
    setErrors(null);
    let access_token = localStorage.getItem("access_token");
    let lodge_token = localStorage.getItem("lodge_token");
    let token = `Bearer ${access_token || lodge_token}`;

    const equal =
      JSON.stringify(updatedQuoteDetails) === JSON.stringify(quoteDetails);

    if (equal) {
      setDisableUpade(true);
    } else {
      // let access_token = localStorage.getItem("access_token");
      // let lodge_token = localStorage.getItem("lodge_token");
      // let token = `Bearer ${access_token || lodge_token}`;

      setUpdatedQuoteDetails((prev) => ({
        ...prev,
        salary: prev.salary.replace(/[$,]/g, ""),
      }));

      setIsLoading(true);
      const url = access_token || lodge_token
        ? `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/preliminary-quote-update`
        : `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/temporary-quote-update/${quoteDetails.id}`;

      fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          accept: "application/json",
          authorization: token,
        },
        body: JSON.stringify({
          ...updatedQuoteDetails,
          price: undefined
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          setIsLoading(false);
          if (!data.meta.error) {
            setData(data.data.lead);
            setQuoteDetails(() => ({
              ...data?.data?.lead,
              make: data?.data?.lead.auto_make_name,
              model: data?.data?.lead.auto_model_name,
              variant: data?.data?.lead.auto_variant_name,
            }));
            setUpdatedQuoteDetails(() => ({
              ...data?.data?.lead,
              make: data?.data?.lead.auto_make_name,
              model: data?.data?.lead.auto_model_name,
              variant: data?.data?.lead.auto_variant_name,
            }));
            queryClient.invalidateQueries({ queryKey: ["fetch-pdf"], exact: false });
            // setDisableUpdate(false);
          } else {
            setErrors(data.data);
          }
        })
        .catch((error) => console.log("error is:", error));
    }
  };

  const formatNumber = (num) => {
    if (num) {
      let [integer, fractional] = num && num.toString().split(".");
      integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return fractional ? `${integer}.${fractional}` : integer;
    }
  };

  useEffect(() => {
    let dataForm = JSON.parse(localStorage.getItem("dataLanding"));
    const partner_data = JSON.parse(localStorage.getItem("partner_data"));

    let access_token = localStorage.getItem("access_token");
    let lodge_token = localStorage.getItem("lodge_token");
    let token = `Bearer ${access_token || lodge_token}`;

    if (access_token) {
      setIsToken(true);
    } else {
      setIsToken(false);
    }

    if (partner_data) {
      setIsLodge(true);
    }

    if (lodge_token) {
      setIsLodge(true);
    }

    setIsLoading(true);
    fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/instance-quote`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        accept: "application/json",
        authorization: token,
      },
      body: JSON.stringify({...dataForm,partner_name:partner_data?.data?.company_name}),
    })
      .then((response) => response.json())
      .then((data) => {
        setIsLoading(false);
        if (!data?.meta?.error) {
          let variantData;
          if (data?.data?.instance_quote?.is_ev) {
            variantData = [
              "Fuel Cost",
              data.data.instance_quote?.fuel_cost
                ? `$${formatNumber(data.data.instance_quote.fuel_cost)}`
                : "",
            ];
          } else {
            variantData = [
              "Fuel Cost/liter",
              data?.data?.instance_quote?.fuel_cost
                ? `$${formatNumber(data.data.instance_quote.fuel_cost)}`
                : "",
            ];
          }
          setData(data?.data?.instance_quote);
          setQuoteDetails(() => ({
            ...data?.data?.instance_quote,
            make: data?.data?.instance_quote.auto_make_name,
            model: data?.data?.instance_quote.auto_model_name,
            variant: data?.data?.instance_quote.auto_variant_name,
          }));
          setUpdatedQuoteDetails(() => ({
            ...data?.data?.instance_quote,
            make: data?.data?.instance_quote.auto_make_name,
            model: data?.data?.instance_quote.auto_model_name,
            variant: data?.data?.instance_quote.auto_variant_name,
          }));
        } else {
          console.log("error is:", data?.meta?.error);
        }
      });
  }, []);

  useEffect(() => {
    let access_token = localStorage.getItem("access_token");
    let lodge_token = localStorage.getItem("lodge_token");
    
    if (access_token) {
      setIsToken(true);
    } else {
      setIsToken(false);
    }

    // If user has lodge_token, it means they came from lodge enquiry flow
    if (lodge_token) {
      setSendEnquiry(true);
      setIsLodge(true);
    }
  }, [isLogin.logState]);

  useEffect(() => {
    const equal =
      JSON.stringify(updatedQuoteDetails) === JSON.stringify(quoteDetails);
    if (equal) {
      setDisableUpade(true);
    } else {
      setDisableUpade(false);
    }
  }, [quoteDetails, updatedQuoteDetails]);

  return (
    <>
      <main className="bg-brandWhite min-h-screen">
        <Navbar />
        {isLoading || typeof quoteDetails?.make !== "undefined" ? (
          <RedirectWrap>
            <div className="border-b border-brandNeutral">
              <div className=" container py-60px flex flex-col gap-30px lg:gap-48px">
                <NovatedLeaseQuote
                  data={quoteDetails}
                  isPreliminaryquote={true}
                  isPreliminaryPage
                  setOpenLodgeModal={setOpenLodgeModal}
                  handleSendEnquiry={handleSendEnquiry}
                  comment={comment}
                  setSendEnquiry={setSendEnquiry}
                  handleComment={handleComment}
                  showEnquireButton={!sendEnquiry}
                />
                {!isLodge && isToken ? (
                  <ButtonsQuote
                    id={quoteDetails.id}
                    showSaveButton
                    noCompareQuote
                  />
                ) : null}
                <QuoteDetails
                  setDisableUpade={setDisableUpade}
                  quoteDetails={quoteDetails}
                  setQuoteDetails={setQuoteDetails}
                  setData={setData}
                  setUpdatedQuoteDetails={setUpdatedQuoteDetails}
                  updatedQuoteDetails={updatedQuoteDetails}
                  data={data}
                  errors={errors}
                  setErrors={setErrors}
                  setSendEnquiry={setSendEnquiry}
                  handleComment={handleComment}
                  comment={comment}
                  sendEnquiry={sendEnquiry}
                  handleSendEnquiry={handleSendEnquiry}
                  handleUpdateButton={handleUpdateButton}
                  handleUpdateEnquiry={handleUpdateEnquiry}
                  disableUpade={disableUpade}
                  isPreliminaryPage
                />

                <SendEnquiry
                  setSendEnquiry={setSendEnquiry}
                  handleComment={handleComment}
                  comment={comment}
                  sendEnquiry={sendEnquiry}
                  handleSendEnquiry={handleSendEnquiry}
                  handleUpdateButton={handleUpdateButton}
                  isToken={isToken}
                  isLodge={isLodge}
                  isPreliminaryPage
                />

                <IncludedServices />
                <FinCarNovatedLeaseQuote
                  usingCash={quoteDetails?.using_cash}
                  usingCar={quoteDetails?.using_car_loan}
                  usingFincarLife={
                    quoteDetails?.using_fincar_novated_leasing_total_cost_over_life
                  }
                  usingFincarSave={
                    quoteDetails?.using_fincar_novated_leasing_you_save
                  }
                  term_of_lease={quoteDetails?.term_of_lease}
                />
              </div>
            </div>
          </RedirectWrap>
        ) : (
          <ServerErrorMessage message={quoteDetails?.lead} />
        )}
        <CreateLodgeModal
          open={openLodgeModal}
          closeModal={() => setOpenLodgeModal(false)}
          handleUpdateEnquiry={handleUpdateEnquiry}
          setIdQuote={setIdQuote}
          handleSendEnquiry={handleSendEnquiry}
          typeButton={typeButton}
          updateQuoteDetails={updatedQuoteDetails}
        />
        <CreateAccountModal
          open={openRegisterModal}
          closeModal={() => setOpenRegisterModal(false)}
          handleUpdateEnquiry={handleUpdateEnquiry}
          setIdQuote={setIdQuote}
          handleSendEnquiry={handleSendEnquiry}
          typeButton={typeButton}
          setIsToken={setIsToken}
        />
        <Message
          open={sendEnquiryMessageModal}
          close={() => setSendEnquiryMessageModal(false)}
          setSendEnquiry={setSendEnquiry}
        />
        <ModalLoading open={isLoading} close={isLoading} />
        <Footer />
      </main>
    </>
  );
}

export default Preliminary;
