import Footer from "@/components/Common/Footer/Footer";
import NovatedLeaseQuote from "./Common/NovatedLeaseQuote";
import Navbar from "@/components/Common/Navbar/Navbar";
import IncludedServices from "@/components/CustomizeNovatedLease/IncludedServices";
import FinCarNovatedLeaseQuote from "./Common/FinCarNovatedLeaseQuote";
import CreateAccount from "@/components/CustomizeNovatedLease/CreateAccoount";
import { useRouter } from "next/router";
import { useContext, useEffect, useState } from "react";
import LogStateAccount from "./context";
import ModalLoading from "./Common/ModalLoading";
import Title from "./Common/Typography/Title";
import ServerError from "./Common/ServerErrorMessage";
import ServerErrorMessage from "./Common/ServerErrorMessage";
import SendEnquiry from "@/components/PreliminaryQuote/SendEnquiry";
import CreateLodgeModal from "@/components/CustomizeNovatedLease/CreateAccount/CreateLodgeModal";
import Message from "@/components/PreliminaryQuote/Message/Message";

function CustomizeNovated() {
  const finCarData = useContext(LogStateAccount);
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isToken, setIsToken] = useState();
  const router = useRouter();
  const [sendEnquiry, setSendEnquiry] = useState(false);
  const [comment, setComment] = useState("");
  const [sendEnquiryMessageModal, setSendEnquiryMessageModal] = useState(false);
  const [openLodgeModal, setOpenLodgeModal] = useState(false);
  const [updatedQuoteDetails, setUpdatedQuoteDetails] = useState({});
  const [disableUpade, setDisableUpade] = useState(true);
  const [idQuote, setIdQuote] = useState();
  const [errors, setErrors] = useState({});
  const [typeButton, setTypeButton] = useState("");
  const [quoteDetails, setQuoteDetails] = useState({});
  const formatNumber = (num) => {
    if (num) {
      let [integer, fractional] = num && num.toString().split(".");
      integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return fractional ? `${integer}.${fractional}` : integer;
    }
  };

  useEffect(() => {
    let access_token = localStorage.getItem("access_token");
    let lodge_token = localStorage.getItem("lodge_token");

    const dataForm = JSON.parse(localStorage.getItem("dataLanding"));
    const partner_data = JSON.parse(localStorage.getItem("partner_data"));

    if (access_token) {
      // router.push("/Preliminaryquote");
      setIsToken(true);
    } else {
      setIsToken(false);
    }

    // If user has lodge_token, it means they came from lodge enquiry flow
    if (lodge_token) {
      setSendEnquiry(true);
      setIsLodge(true);
    }

    setIsLoading(true);

    if (dataForm) {
      fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/instance-quote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({...dataForm,partner_name:partner_data?.data?.company_name}),
      })
          .then((response) => response.json())
          .then((data) => {
            setData(data?.data?.instance_quote);
            setIsLoading(false);
          });
    } else {
      localStorage.removeItem("partner_data")
      localStorage.removeItem("lodge_token")
      router.push("/novated-lease-calculator/");
    }
  }, []);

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
            // setData(data?.data?.instance_quote),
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
      console.log('we r')
      setOpenLodgeModal(true);
    }
  };

  const [isLodge, setIsLodge] = useState(false);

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
        body: JSON.stringify(updatedQuoteDetails),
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

  return (
    <>
      <div className="font-roboto bg-brandWhite ">
        <Navbar />
        <div className="border-b border-brandNeutral">
          {!!data ? (
            <div className="container ">
              <NovatedLeaseQuote 
                data={data}
                handleSendEnquiry={handleSendEnquiry}
                comment={comment}
                setSendEnquiry={setSendEnquiry}
                handleComment={handleComment}
                showEnquireButton={!sendEnquiry}
              />
              <SendEnquiry
                  sendEnquiry={sendEnquiry}
                  setSendEnquiry={setSendEnquiry}
                  handleComment={handleComment}
                  comment={comment}
                  handleSendEnquiry={handleSendEnquiry}
                  handleUpdateButton={handleUpdateButton}
                  isToken={isToken}
                  isLodge={isLodge}
                  isPreliminaryPage
              />
              <IncludedServices />
              <FinCarNovatedLeaseQuote
                usingCash={data.using_cash}
                usingCar={data.using_car_loan}
                usingFincarLife={
                  data.using_fincar_novated_leasing_total_cost_over_life
                }
                usingFincarSave={data.using_fincar_novated_leasing_you_save}
              />
              <CreateAccount />
            </div>
          ) : (
            <ServerErrorMessage />
          )}
        </div>
        <CreateLodgeModal
            open={openLodgeModal}
            closeModal={() => setOpenLodgeModal(false)}
            handleUpdateEnquiry={handleUpdateEnquiry}
            setIdQuote={setIdQuote}
            handleSendEnquiry={handleSendEnquiry}
            typeButton={typeButton}
            updateQuoteDetails={updatedQuoteDetails}
        />
        <Message
            open={sendEnquiryMessageModal}
            close={() => setSendEnquiryMessageModal(false)}
            setSendEnquiry={setSendEnquiry}
        />
        <ModalLoading open={isLoading} close={isLoading} />
        <Footer />
      </div>
    </>
  );
}

export default CustomizeNovated;
