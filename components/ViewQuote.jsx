import NovatedLeaseQuote from "./Common/NovatedLeaseQuote";
import QuoteDetails from "./Common/QuoteDetails/QuoteDetails";
import SendEnquiry from "./PreliminaryQuote/SendEnquiry";
import { useState, useEffect } from "react";
import ModalLoading from "./Common/ModalLoading";
import { useRouter } from "next/router";
import LoadPage from "./Common/LoadPage";
import useViewQuote from "@/src/hooks/useViewQuote ";
import Header from "./ViewQuote/Header";
import ButtonsQuote from "./Common/ButtonsQuote";
import RedirectWrap from "./Common/RedirectWrap";

function ViewQuote() {
  const [disableUpade, setDisableUpade] = useState(true);
  const [quoteData, setQuoteData] = useState({});
  const [quoteDetails, setQuoteDetails] = useState({});
  const [updatedQuoteDetails, setUpdatedQuoteDetails] = useState({});
  // const [isLoading, setIsLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [isToken, setIsToken] = useState();
  const router = useRouter();
  const [sendEnquiry, setSendEnquiry] = useState(false);
  const [comment, setComment] = useState("");
  const [isFirstLoading, setIsFirstLoading] = useState(true);

  const { id } = router.query;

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

    let sendComment = {
      comments: comment,
    };

    const token = `Bearer ${localStorage.getItem("access_token")}`;

    if (!isObjectEmpty(errors)) {
      loading(true);
      fetch(
        `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/quote-add-comments/${id}`,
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
          loading(false);
          if (!data.meta.error) {
            open(true);
          } else {
            console.log(data?.meta?.error);
          }
        })
        .catch((error) => console.log("error is:", error));
    } else {
      quoteDetails.scrollIntoView({ behavior: "smooth" });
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
      const token = `Bearer ${localStorage.getItem("access_token")}`;
      loading(true);
      fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/user-quotes/${id}`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: token,
        },
        body: JSON.stringify(sendComment),
      })
        .then((responsive) => responsive.json())
        .then((data) => {
          loading(false);
          if (!data.meta.error) {
            open(true);
            setDisableUpade(true);
          } else {
            console.log(data.meta.error);
          }
        })
        .catch((error) => console.log("error is:", error));
    }
  };

  const { data, error, isLoading } = useViewQuote(id, "get");

  useEffect(() => {
    if (error || data?.error) {
      router.push("/novated-lease-calculator/my-quotes");
    }
    if (data) {
      setQuoteData(data?.data?.lead);
      
      setQuoteDetails(() => ({
        ...data?.data?.lead,
        make: data?.data?.lead?.auto_make_name,
        model: data?.data?.lead?.auto_model_name,
        variant: data?.data?.lead?.auto_variant_name,
      }));

      setUpdatedQuoteDetails(() => ({
        ...data?.data?.lead,
        make: data?.data?.lead?.auto_make_name,
        model: data?.data?.lead?.auto_model_name,
        variant: data?.data?.lead?.auto_variant_name,
      }));

      setIsFirstLoading(false);
    }
  }, [data, error]);

  useEffect(() => {
    // Check if user has lodge_token, indicating they came from lodge enquiry flow
    let lodge_token = localStorage.getItem("lodge_token");
    if (lodge_token) {
      setSendEnquiry(true);
    }
    
    // Set isToken based on access_token
    let access_token = localStorage.getItem("access_token");
    if (access_token) {
      setIsToken(true);
    } else {
      setIsToken(false);
    }
  }, []);

  return (
    <>
      {/* <main className="bg-brandWhite min-h-screen"> */}

      <>
        <div className="border-b border-brandNeutral w-full">
          <div className=" container py-60px flex flex-col gap-30px lg:gap-48px">
            <Header />
            <RedirectWrap>
              <NovatedLeaseQuote
                data={quoteDetails}
                ViewQuote
                isPreliminaryquote
                handleSendEnquiry={handleSendEnquiry}
                comment={comment}
                setSendEnquiry={setSendEnquiry}
                handleComment={handleComment}
                showEnquireButton={!sendEnquiry}
              />
              <ButtonsQuote id={id} />
              <QuoteDetails
                setDisableUpade={setDisableUpade}
                quoteDetails={quoteDetails}
                setQuoteDetails={setQuoteDetails}
                setData={setQuoteData}
                setUpdatedQuoteDetails={setUpdatedQuoteDetails}
                updatedQuoteDetails={updatedQuoteDetails}
                data={quoteData}
                errors={errors}
                setErrors={setErrors}
                setSendEnquiry={setSendEnquiry}
                handleComment={handleComment}
                comment={comment}
                sendEnquiry={sendEnquiry}
                handleSendEnquiry={handleSendEnquiry}
                handleUpdateButton={handleUpdateButton}
                id={id}
                ViewQuote
              />
              <SendEnquiry
                setSendEnquiry={setSendEnquiry}
                handleComment={handleComment}
                comment={comment}
                sendEnquiry={sendEnquiry}
                handleSendEnquiry={handleSendEnquiry}
                handleUpdateButton={handleUpdateButton}
                isToken={isToken}
                isLodge={false}
                isPreliminaryPage={false}
              />
            </RedirectWrap>
          </div>
        </div>
        <ModalLoading open={isLoading} close={isLoading} />
      </>

      {/* </main> */}
    </>
  );
}

export default ViewQuote;
