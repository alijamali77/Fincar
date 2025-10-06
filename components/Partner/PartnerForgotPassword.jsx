import { useState } from "react";
import Button from "../Common/Button";
import SimpleInput from "../Common/SimpleInput";
import Subtitle from "../Common/Typography/Subtitle";
import Title from "../Common/Typography/Title";
import Footer from "@/components/Common/Footer/Footer";
import ValidateField from "@/src/func/ValidateField";
import { emailRegex } from "@/src/regex/Regexes";
import ModalLoading from "../Common/ModalLoading";
import { useRouter } from "next/router";
import Navbar from "../Common/Navbar/Navbar";
import MessageModal from "@/components/Partner/PartnerForgotPasswrod/MessageModal";
import Header from "@/components/Partner/Header";

function PartnerForgotPassword() {
  const [textInput, setTextInput] = useState("");
  const [format, setFormat] = useState({
    valid: true,
  });
  const [openModal, setOpenModal] = useState(false);
  const [email, setEmail] = useState("");
  const handleInput = (value) => {
    setTextInput(value);
  };
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await ValidateField("email", textInput, emailRegex);
    setFormat(result);
    if (result.valid && textInput !== email) {
      const email = {
        email: textInput,
      };
      setIsLoading(true);
      try {
        const responsive = await fetch(
          `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/partner/forgot-password`,
          {
            method: "POST",
            headers: {
              "content-type": "application/json",
              accept: "application/json",
            },
            body: JSON.stringify(email),
          }
        );

        const data = await responsive.json();

        setIsLoading(false);

        if (data.success) {
          setEmail(textInput);
          setMessage("");
          setFormat({ valid: true });
          setOpenModal(true);
        } else {
          setMessage(data.msg);
        }
      } catch (error) {
        console.log("error is:", error);
      }

      // .then((responsive) => responsive.json())
      // .then((data) => {
      //  console.log(data)
      // })
      // .catch((error) => console.log("error is:", error));
    }
  };
  return (
    <div>
      <Header />
      <div className="font-roboto bg-brandWhite min-h-screen   ">
        <div className="p-20px lg:p-90px border-brandNeutral border-b flex flex-col gap-8 items-center w-full">
          <div className="max-w-[700px]  mb-90px ">
            <form autoComplete="on" onSubmit={handleSubmit} action="post">
              <div className="flex flex-col  gap-8 mb-8">
                <Title className="text-brandBlue">Forgot Password</Title>
                <Subtitle className="text-center ">
                  Please enter your email address as you previously created with
                  that account. we will send a password reset link to your
                  email.
                </Subtitle>
                <div>
                  <SimpleInput
                    className={`w-full border mb-2 ${
                      !format.valid
                        ? " border border-red-600"
                        : "border-brandBlue-50"
                    }`}
                    placeholder="Email address"
                    value={textInput}
                    onChange={(e) => handleInput(e.target.value)}
                    autocomplete="email"
                    name="email_forgotPassword"
                    type="email"
                    inputMode="text"
                  />
                  {!format.valid && (
                    <span className="text-12px text-red-600 ">
                      {format.message}
                    </span>
                  )}
                  {message && (
                    <span className="text-12px text-red-600 ">{message}</span>
                  )}
                </div>
              </div>
              <div className="flex gap-4 mb-30px lg:mb-90px flex-col lg:flex-row">
                <Button
                  className="text-white bg-brandBlue order-2"
                  type="submit"
                >
                  Submit
                </Button>
                <Button
                  className="text-brandBlue bg-white border border-brandBlue order-1"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
        <Footer />
      </div>
      <ModalLoading open={isLoading} close={isLoading} />
      <MessageModal open={openModal} close={() => setOpenModal(false)} />
    </div>
  );
}

export default PartnerForgotPassword;
