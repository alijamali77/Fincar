import Modal from "react-modal";
import { useState, useEffect, useRef } from "react";
import MessageModal from "./MessageModal";
import Input from "./Form/Input";
import InputPassword from "./Form/InputPassword";
import Button from "./Form/Button";
import ReCAPTCHA from "react-google-recaptcha";
import axios from "axios";
import { animateScroll as scroll } from "react-scroll";
import ModalLoading from "@/components/Common/ModalLoading";
// import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import Link from "next/link";
import ForgotPasswordLink from "@/components/Common/ForgotPasswordLink";
import isObject from "@/src/func/isObject";

const customStyles = {
  content: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    padding: "0",
    height: "100%",
    margin: "0 auto",
    backgroundColor: "transparent",
    borderWidth: "0",
    inset: "0",
  },
};

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const phoneNumberRegex = /^(\+?61|0)4\d{8}$/;

function CreateAccountModal({ closeModal, open ,openPdfModal,handleSendEnquiry,handleUpdateEnquiry,typeButton,setIsToken}) {
  // const { executeRecaptcha } = useGoogleReCaptcha();
  const [infoAccount, setInfoAccount] = useState({});
  const [isFormatValid, setIsFormatValid] = useState({
    comments: null,
  });
  const [isSubmitClicked, setIsSubmitClicked] = useState(0);
  const [isFocus, setIsFocus] = useState(false);
  const [openMessage, setOpenMessage] = useState(false);
  const [registerStatus, setRegisterStatus] = useState({});
  const [dataLanding, setDataLanding] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const recaptchaRef = useRef();

  const verifyCaptcha = async (token) => {
    const res = await axios.post(
      `https://www.google.com/recaptcha/api/siteverify?secret=6LeiRzcpAAAAAC7OvoM2TgFFmiawBkDDatbHKFCZ&response=${token}`
    );
    if (res.data.success) {
      setIsFormatValid((prev) => ({
        ...prev,
        reCAPTCHA: null,
      }));
      return "success!";
    } else {
      setIsFormatValid((prev) => ({
        ...prev,
        reCAPTCHA: "failed",
      }));
      throw new Error("Failed Captcha");
    }
    // fetch("/api/enquiry", {
    //   method: "POST",
    //   headers: {
    //     Accept: "application/json, text/plain, */*",
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({
    //     name: infoAccount.name,
    //     email: infoAccount.email,
    //     message: infoAccount.mobile,
    //     gRecaptchaToken: token,
    //   }),
    // })
    //   .then((res) => res.json())
    //   .then((res) => {
    //     console.log(res, "response from backend");
    //     if (res?.status === "success") {
    //       setNotification(true);
    //     } else {
    //       setNotification(false);
    //     }
    //   });
  };

  const onReCAPTCHAChange = async (token) => {
    try {
      const response = await axios.post("/api/enquiry", {
        token: token,
      });

      if (response.data.success) {
        console.log("Captcha verification on server successful");
        setIsFormatValid((prev) => ({
          ...prev,
          reCAPTCHA: null,
        }));
        // Handle success on the client side
      } else {
        console.log("Captcha verification on server failed");
        setIsFormatValid((prev) => ({
          ...prev,
          reCAPTCHA: "Captcha verification on server failed",
        }));
        // Handle failure on the client side
      }
    } catch (error) {
      console.error(
        "Error while verifying captcha on server:",
        error.response.data
      );
      // Handle error on the client side
    }

    //  try { fetch("/api/enquiry", {
    //       method: "POST",
    //       headers: {
    //         Accept: "application/json, text/plain, */*",
    //         "Content-Type": "application/json",
    //       },
    //       body: JSON.stringify({
    //         name: infoAccount.name,
    //         email: infoAccount.email,
    //         message: infoAccount.mobile,
    //         gRecaptchaToken: token,
    //       }),
    //     })
    //       .then((res) => res.json())
    //       .then((res) => {
    //         console.log(res, "response from backend");
    //         if (res?.status === "success") {
    //           setNotification(true);
    //         } else {
    //           setNotification(false);
    //         }
    //       })}
    //       catch (error) {
    //           console.error('Error while verifying captcha on server:', error);

    //         }
  };

  const validateField = (field, regex = null) => {
    let error = {};

    if (regex && !regex.test(infoAccount[field])) {
      error[field] = `Please enter a valid ${field}.`;
    } else {
      error[field] = null;
    }

    setIsFormatValid((prevState) => ({
      ...prevState,
      [field]: error[field],
    }));
  };

  const validateEmail = () => {
    validateField("email", emailRegex);
  };

  const validatePassword = () => {
    const hasLowercase = /[a-z]/.test(infoAccount.password);
    const hasUppercase = /[A-Z]/.test(infoAccount.password);
    const hasNumber = /\d/.test(infoAccount.password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(infoAccount.password);
    const hasLongEnough =
      infoAccount.password && infoAccount.password.length >= 8;

    let error = {};
    if (!infoAccount.password) {
      error.password = "This field can't be empty";
    }
    // else if (!hasLowercase) {
    //   error.password = "Password must contain at least one lowercase";
    // } else if (!hasUppercase) {
    //   error.password = "Password must contain at least one uppercase";
    // } else if (!hasNumber) {
    //   error.password = "Password must contain at least one number";
    // } else if (!hasSpecialChar) {
    //   error.password = "Password must contain at least one special character";
    // }
    else if (!hasLongEnough) {
      error.password = "Password must be at least 8 characters long";
    } else {
      error.password = null;
    }

    setIsFormatValid((prevState) => ({
      ...prevState,
      password: error.password,
    }));
  };

  const validatePhoneNumber = () => {
    validateField("mobile", phoneNumberRegex);
  };

  const handleGoogleAd = () => {
    gtag("event", "conversion", {
      send_to: "AW-724501837/mhenCI_7rt0ZEM2KvNkC",
    });

    console.log("g2");
  };

  const handleMicrosoftAd = () => {
    window.uetq = window.uetq || [];
    window.uetq.push("event", "lead_created", {});

    console.log("m2");
  };

  const handleConvertAd = () => {
    window._conv_q = window._conv_q || [];
    window._conv_q.push(["triggerConversion", "100478169"]);

    console.log("c2");
  };

  const handleMessage = async (e) => {
    e.preventDefault();

    setRegisterStatus(null);
    // executeRecaptcha("Register")
    // .then(token => {verifyCaptcha(token)})
    // .catch(error => console.log("error while verfiction:",error))

    // try {
    //   const token = await recaptchaRef.current.execute();
    //   console.log(token)
    //   await axios.post('/api/enquiry', {token: token})

    // } catch (error) {
    //   console.log('error',error.response.data)
    // }

    const partner_data = JSON.parse(localStorage.getItem("partner_data"));

    let dataRegister = {
      name: infoAccount?.name,
      email: infoAccount?.email,
      password: infoAccount?.password,
      mobile: infoAccount?.mobile,
      comments: infoAccount?.comments || "",
      // auto_make_id: dataLanding?.auto_make_id,
      // auto_model_id: dataLanding?.auto_model_id,
      // auto_variant_id: dataLanding?.auto_variant_id,
      // salary: dataLanding?.salary,
      // avg_km: dataLanding?.avg_km,
      // is_ev: dataLanding?.is_new,
      // is_new: dataLanding?.is_new,
      // price: dataLanding?.price,
      partner_name: partner_data ? partner_data?.data?.company_name : null,
    };

    setIsSubmitClicked(isSubmitClicked + 1);
    let disabledStatus =
      Object.keys(infoAccount).length < 4 ||
      Object.values(infoAccount).some((info) => info.length === 0) ||
      Object.values(isFormatValid).some((format) => format !== null);

    if (!disabledStatus) {
      setIsLoading(true);
      fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(dataRegister),
      })
        .then((response) => response.json())
        .then((data) => {
          setIsLoading(false);
          if (!data.meta.error) {
            handleGoogleAd();
            handleMicrosoftAd();
            handleConvertAd();
            setRegisterStatus("");
            setOpenMessage(true);
            localStorage.setItem(
              "access_token",
              data.data.authentication_credentials.access_token
            );
            setIsToken && setIsToken(true)
            // localStorage.removeItem("dataLanding");
            localStorage.removeItem("landingData");
          } else {
            setRegisterStatus(data.data);
          }
        })
        .catch((error) => {
          setRegisterStatus("Network response was not ok");

          console.error("Error:", error);
        });
    }
  };

  const handleClose = () => {
    closeModal();
    setIsSubmitClicked(0);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      setDataLanding(JSON.parse(localStorage.getItem("dataLanding")));
    }
    validateEmail();
    validatePassword();
    setRegisterStatus("");
    validatePhoneNumber();
  }, [infoAccount]);

  return (
    <div className="">
      <Modal isOpen={open} onRequestClose={closeModal} style={customStyles}>
        <div className=" z-40 p-20px shadow-light w-full mx-10  max-w-760px  lg:p-30px h-fit flex flex-col items-center font-sans bg-brandWhite rounded-8px">
          <h2 className="text-brandBlue text-28px leading-36px font-semibold mb-30px text-center lg:text-32px lg:leading-40px">
            Create your account to save your quote
          </h2>
          <form
            className={`flex flex-col w-full tracking-0.25 gap-15px`}
            onSubmit={handleMessage}
            action="register"
            autoComplete="on"
          >
            <div>
              <Input
                autocomplete="name"
                inputMode="text"
                type="name"
                isFormatValid={isFormatValid}
                setIsFormatValid={setIsFormatValid}
                isSubmitClicked={isSubmitClicked}
                regex={false}
                setInfoAccount={setInfoAccount}
                infoAccount={infoAccount}
                focus={setIsFocus}
                isFocus={isFocus}
                placeholder="Full Name"
              />
              {!infoAccount.name && isSubmitClicked !== 0 && (
                <span className="text-12px text-red-600 ">
                  This field can't be empty
                </span>
              )}
            </div>
            <div>
              <Input
                autocomplete="username"
                inputMode="text"
                type="email"
                isFormatValid={isFormatValid}
                setIsFormatValid={setIsFormatValid}
                isSubmitClicked={isSubmitClicked}
                regex={emailRegex}
                setInfoAccount={setInfoAccount}
                infoAccount={infoAccount}
                focus={setIsFocus}
                isFocus={isFocus}
                placeholder="Email Address"
              />
              {isFormatValid.email && isSubmitClicked !== 0 && (
                <span className="text-12px text-red-600 ">
                  {isFormatValid.email}
                </span>
              )}
            </div>
            <div className={`flex flex-col  gap-x-10px gap-y-15px `}>
              <div className="w-full">
                <Input
                  autocomplete="mobile"
                  inputMode="numeric"
                  type="mobile"
                  isFormatValid={isFormatValid}
                  setIsFormatValid={setIsFormatValid}
                  isSubmitClicked={isSubmitClicked}
                  regex={false}
                  setInfoAccount={setInfoAccount}
                  infoAccount={infoAccount}
                  focus={setIsFocus}
                  isFocus={isFocus}
                  placeholder="Phone Number"
                />
                {isFormatValid.mobile && isSubmitClicked !== 0 && (
                  <span className="text-12px text-red-600 ">
                    {isFormatValid.mobile}
                  </span>
                )}
              </div>
              <div className="w-full">
                <Input
                  autocomplete="Questions/Comments"
                  inputMode="numeric"
                  type="comments"
                  isFormatValid={isFormatValid}
                  setIsFormatValid={setIsFormatValid}
                  isSubmitClicked={isSubmitClicked}
                  regex={false}
                  setInfoAccount={setInfoAccount}
                  infoAccount={infoAccount}
                  focus={setIsFocus}
                  isFocus={isFocus}
                  placeholder="Questions/Comments?"
                  textarea
                  notRequired
                />
              </div>
            </div>
            <div>
              <InputPassword
                autocomplete="password"
                setInfoAccount={setInfoAccount}
                infoAccount={infoAccount}
                focus={setIsFocus}
                isFocus={isFocus}
                setIsFormatValid={setIsFormatValid}
                isSubmitClicked={isSubmitClicked}
                isFormatValid={isFormatValid}
                regex={false}
                type="password"
                placeholder="Password"
              />
              {isFormatValid.password && isSubmitClicked !== 0 && (
                <span className="text-12px text-red-600 ">
                  {isFormatValid.password}
                </span>
              )}
            </div>
            {/* <ReCAPTCHA
              sitekey={process.env.NEXT_PUBLIC_INVISIBLE_RECAPTCHA_SITE_KEY}
              ref={recaptchaRef}
              onChange={onReCAPTCHAChange}
              onExpired={() => setIsFormatValid(prev => ({
                ...prev,
                reCAPTCHA: 'captcha verification expired'
              }))}
            /> */}
            {isFormatValid.reCAPTCHA && isSubmitClicked !== 0 && (
              <span className="text-12px text-red-600 ">
                Please do the reCAPTCHA
              </span>
            )}
            {isObject(registerStatus) ? (
              <div className="flex flex-col gap-10px">
                {Object.values(registerStatus).map((error) => (
                  <span className="text-12px text-red-600 ">{error}</span>
                ))}
              </div>
            ) : (
              <span className="text-12px text-red-600 ">{registerStatus}</span>
            )}
            {registerStatus?.email?.includes(
              "The email has already been taken."
            ) && <ForgotPasswordLink />}

            <div className="flex pt-20px w-full gap-20px flex-col lg:flex-row order-2 ">
              <Button type="Create Account">Create Account</Button>
              <Button
                onClick={handleClose}
                type="close"
                className={`order-1 ${
                  isFocus ||
                  Object.values(infoAccount).some(
                    (info) => info && info.length !== 0
                  )
                    ? "shadow-Elevation hover:bg-gray-400"
                    : "hover:bg-gray-100"
                }`}
                style={{
                  textShadow:
                    isFocus ||
                    Object.values(infoAccount).some(
                      (info) => info && info.length !== 0
                    )
                      ? " 0 1px 2px rgba(0, 0, 0, 0.30)"
                      : "",
                }}
              >
                Cancel
              </Button>
            </div>
            <MessageModal
              open={openMessage}
              close={() => setOpenMessage(false)}
              closeModal={closeModal}
              infoAccount={infoAccount}
              openPdfModal={openPdfModal}
              handleUpdateEnquiry={handleUpdateEnquiry}
              handleSendEnquiry={handleSendEnquiry}
              typeButton={typeButton}
            />
            <ModalLoading open={isLoading} close={isLoading} />
          </form>
        </div>
      </Modal>
    </div>
  );
}

export default CreateAccountModal;
