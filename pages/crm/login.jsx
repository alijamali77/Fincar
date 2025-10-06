import Header from "@/components/Admin/Navbar/Header";
import Footer from "@/components/Admin/Footer";
import Head from "next/head";
import Landing from "@/components/Landing";
import Title from "@/components/Common/Typography/Title";
import SimpleInput from "@/components/Common/SimpleInput";
import PasswordInput from "@/components/Common/PasswordInput";
import Button from "@/components/Common/Button";
import { useContext, useEffect, useState } from "react";
import ValidateField from "@/src/func/ValidateField";
import { nameRegex } from "@/src/regex/Regexes";
import ValidatePassword from "@/src/func/ValidatePassword";
import Input from "@/components/Common/Input";
import dynamic from "next/dynamic";
import Text1 from "@/components/Common/Typography/Text2";
import EnquiryCard from "@/components/Admin/EnquiryCard";
import { useRouter } from "next/router";
import ModalLoading from "@/components/Common/ModalLoading";
import ForgotPasswordLink from "@/components/Common/ForgotPasswordLink";
import LogStateAccount from "@/components/context";
import { base_path } from "@/src/enviroments";
import OTPVerificationModal from "@/components/Admin/OTPVerificationModal";

const ErroMessage = dynamic(() => import("@/components/Common/ErrorMessage"), {
  loading: () => <p>Loading...</p>,
  ssr: false,
});

function Login() {
  const router = useRouter();
  const [dataForm, setDataForm] = useState({});
  const [format, setFormat] = useState({
    name: { valid: true },
    password: { valid: true },
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState();
  const isLogin = useContext(LogStateAccount);
  const [isToken, setIsToken] = useState();

  // New state variables for OTP verification
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [adminId, setAdminId] = useState(null);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const page = await localStorage.getItem("redirect_page_admin");
    
    localStorage.removeItem("redirect_page");

    const resultName = await ValidateField("Name", dataForm.username);
    const resultPassword = await ValidatePassword(dataForm.password);

    setFormat({
      name: resultName,
      password: resultPassword,
    });

    if (resultName.valid && resultPassword.valid) {
      setIsLoading(true);

      fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(dataForm),
      })
          .then((response) => response.json())
          .then((data) => {
            setIsLoading(false);
            if (data.status === "2fa_required") {
              // If login is successful but OTP is required
              setAdminId(data.admin_id);
              setShowOTPModal(true);
              setMessage(""); // Clear any previous error messages
            } else if (data.token) {
              // For backward compatibility if OTP is not yet implemented on server
              handleLoginSuccess(data.token, page);
            } else {
              setMessage(data.message || "Login failed. Please try again.");
            }
          })
          .catch((error) => {
            setIsLoading(false);
            console.log("error while fetching:", error);
            setMessage("An error occurred. Please try again.");
          });
    }
  };

  const handleVerifyOTP = (otpCode) => {
    setOtpLoading(true);
    setOtpError("");

    fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/verify2fa`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        admin_id: adminId,
        otp: otpCode
      }),
    })
        .then((response) => response.json())
        .then((data) => {
          setOtpLoading(false);
          if (data.token) {
            const page = localStorage.getItem("redirect_page_admin");
            handleLoginSuccess(data.token, page);
            setShowOTPModal(false);
          } else {
            setOtpError(data.message || "Invalid OTP code");
          }
        })
        .catch((error) => {
          setOtpLoading(false);
          console.log("error during OTP verification:", error);
          setOtpError("Failed to verify OTP. Please try again.");
        });
  };

  const handleResendOTP = () => {
    setOtpLoading(true);
    setOtpError("");

    // Re-submit the login credentials to trigger a new OTP
    fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(dataForm),
    })
        .then((response) => response.json())
        .then((data) => {
          setOtpLoading(false);
          if (data.status === "2fa_required") {
            // Update admin_id if needed
            setAdminId(data.admin_id);
          } else {
            throw new Error(data.message || "Failed to resend OTP");
          }
        })
        .catch((error) => {
          setOtpLoading(false);
          console.log("error resending OTP:", error);
          setOtpError("Failed to resend OTP. Please try again.");
        });
  };

  const handleLoginSuccess = (token, redirectPage) => {
    if (redirectPage !== null) {
      router.push(`${redirectPage}`);
      localStorage.removeItem("redirect_page_admin");
    } else {
      router.push("/crm/contacts/my-contacts");
    }

    localStorage.setItem("admin_token", token);
    isLogin.setLogStateAdmin(true);
  };

  useEffect(() => {
    setIsLoading(true);
    let access_token = localStorage.getItem("admin_token");

    if (access_token) {
      setIsLoading(false);
      setIsToken(true);
      router.push(`/crm/contacts/my-contacts`);
    } else {
      setIsLoading(false);
      setIsToken(false);
    }
  }, []);

  return (
      <>
        <Head>
          <title>Login</title>
          <meta name="description" content="FinCar" />
        </Head>
        <Header className="" />
        <main
            className={` min-h-screen  bg-white`}
        >
          <div className="flex flex-col items-center py-90px">
            <form >
              <div className="flex flex-col items-center justify-center gap-20px w-full max-w-[700px] px-20px  mb-[150px] ">
                <Text1 className="text-brandBlack text-center">
                  Welcome back, please login to continue:
                </Text1>
                <Title className="text-brandBlue">Login</Title>
                <div className="flex flex-col gap-12px w-full">
                  <div className="flex flex-col gap-2">
                    <Input
                        autocomplete="name"
                        name="name"
                        type="text"
                        inputMode="text"
                        isValid={format.name.valid}
                        placeholder="Name"
                        value={dataForm.username}
                        onChange={(e) =>
                            setDataForm((prevState) => ({
                              ...prevState,
                              username: e.target.value,
                            }))
                        }
                    />
                    {!format.name.valid && (
                        <ErroMessage>{format.name.message}</ErroMessage>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <PasswordInput
                        autocomplete="password"
                        name="password"
                        id="admin_login_password"
                        value={dataForm.password}
                        onChange={(e) =>
                            setDataForm((prevState) => ({
                              ...prevState,
                              password: e.target.value,
                            }))
                        }
                        isValid={format.password.valid}
                        type="password"
                        placeholder="Password"
                        className=" placeholder:text-brandZinc-500 focus:outline-none w-full"
                    />
                    {!format.password.valid && (
                        <ErroMessage>{format.password.message}</ErroMessage>
                    )}
                  </div>
                </div>
                <div className="w-full flex justify-end">
                  <ForgotPasswordLink admin />
                </div>
                <div className="flex justify-start w-full">
                  {message && <ErroMessage>{message}</ErroMessage>}
                </div>

                <Button className="text-white bg-brandBlue" type="button" onClick={handleSubmit}>
                  Login
                </Button>
              </div>
            </form>
          </div>
          <ModalLoading open={isLoading} close={isLoading} />

          {/* OTP Verification Modal */}
          <OTPVerificationModal
              open={showOTPModal}
              handleClose={() => setShowOTPModal(false)}
              handleVerify={handleVerifyOTP}
              resendOTP={handleResendOTP}
              isLoading={otpLoading}
              error={otpError}
          />

          <Footer className="px-20px mb-40px" />
        </main>
      </>
  );
}

export default Login;