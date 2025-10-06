import { useState } from "react";
import Button from "../Common/Button";
import SimpleInput from "../Common/SimpleInput";
import Subtitle from "../Common/Typography/Subtitle";
import Title from "../Common/Typography/Title";
import Header from "./Navbar/Header";
import Footer from "@/components/Common/Footer/Footer";
import ValidateField from "@/src/func/ValidateField";
import { emailRegex } from "@/src/regex/Regexes";
import MessageModal from "./AdminResetPassword/MessageModal";
import ModalLoading from "../Common/ModalLoading";
import { useRouter } from "next/router";
import Navbar from "../Common/Navbar/Navbar";
import PasswordInput from "../Common/PasswordInput";
import ValidatePassword from "@/src/func/ValidatePassword";

function AdminResetPassword({ token }) {
  const [textInput, setTextInput] = useState("");
  const [format, setFormat] = useState({
    valid: true,
  });
  const [openModal, setOpenModal] = useState(false);
  const [password, setPassword] = useState("");
  const handleInput = (value) => {
    setTextInput(value);
  };
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await ValidatePassword(textInput);
    setFormat(result);
    const pass = {
      token: token,
      password: textInput,
    };
    if (result.valid && textInput !== password) {
      setIsLoading(true);
      try {
        const responsive = await fetch(
          `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/ResetPassword`,
          {
            method: "POST",
            headers: {
              "content-type": "application/json",
              accept: "application/json",
            },
            body: JSON.stringify(pass),
          }
        );
        const data = await responsive.json();
        setIsLoading(false);
        if (data.success) {
          setMessage("");
          setFormat({ valid: true });
          setPassword(textInput);
          setOpenModal(true);
        } else {
          if (data.message === "token not found") {
            setMessage("The link has expired");
          }
        }
      } catch (error) {
        console.log("error is:", error);
      }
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
                <Title className="text-brandBlue">Reset Password</Title>
                <Subtitle className="text-center ">
                  Please enter your new password to update your account
                  security. Make sure it’s something unique and secure that you
                  can remember.
                </Subtitle>
                <div className="flex flex-col gap-2">
                  <PasswordInput
                    autocomplete="password"
                    name="password"
                    id="admin_login_password"
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    isValid={format.valid}
                    type="password"
                    placeholder="Password"
                    className=" placeholder:text-brandZinc-500 focus:outline-none w-full"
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
                {/* <Button
                className="text-brandBlue bg-white border border-brandBlue order-2 lg:order-1"
                onClick={() => router.back()}
              >
                Cancel
              </Button> */}
                <Button
                  className="text-white bg-brandBlue order-1 lg:order-2"
                  onClick={handleSubmit}
                >
                  Submit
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

export default AdminResetPassword;
