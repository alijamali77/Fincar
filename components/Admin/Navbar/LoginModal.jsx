import Modal from "react-modal";
import { useEffect, useState } from "react";
import SavedMassageModal from "./SavedMassageModal";
import Input from "./Form/Input";
import Button from "./Form/Button";
import InputPassword from "./Form/InputPassword";
import ModalLoading from "@/components/Common/ModalLoading";
import Link from "next/link";
import ForgotPasswordLink from "@/components/Common/ForgotPasswordLink";
const customStyles = {
  content: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    padding: "0",
    height: "100%",
    margin: "0 auto",
    padding: "0 20px",
    backgroundColor: "transparent",
    borderWidth: "0",
    inset: "0",
  },
};

function LoginModal({ close, open, setLogState }) {
  let subtitle;
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [logIn, setLogin] = useState(false);
  const [errors, setErrors] = useState({});
  const [isClicked, setIsClicked] = useState(0);
  const [status, setStatus] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = () => {
    const re =
      /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    let error = {};

    if (!email) {
      error.email = "Email can't be empty";
    } else if (!re.test(email)) {
      error.email = "Please enter a valid email.";
    } else {
      error.email = null;
    }

    setErrors((prevState) => ({
      ...prevState,
      email: error.email,
      status: "",
    }));
  };

  const validatePassword = () => {
    const hasLowercase = /[a-z]/.test(password);
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasLongEnough = password && password.length >= 8;
    let error = {};

    if (!password) {
      error.password = "Password can't be empty";
    }
    //  else if (!hasLowercase) {
    //   error.password = "Password must contain at least one lowercase";
    // } else if (!hasUppercase) {
    //   error.password = "Password must contain at least one uppercase";
    // } else if (!hasNumber) {
    //   error.password = "Password must contain at least one number";
    // }
    else if (!hasLongEnough) {
      error.password = "Password must be at least 8 characters long";
    } else {
      error.password = null;
    }

    setErrors((prevState) => ({
      ...prevState,
      password: error.password,
      status: "",
    }));
  };

  const handleShowPassword = () => {
    setShowPassword(true);
  };
  const handleHiddenPassword = () => {
    setShowPassword(false);
  };

  const handleEmail = (e) => {
    setEmail(e.target.value);
  };
  const handlePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    let dataLogin = {
      email: email,
      password: password,
    };

    setErrors((prev) => ({
      ...prev,
      status: null,
    }));

    setIsClicked(isClicked + 1);

    setErrors((prev) => ({
      ...prev,
      status: null,
    }));

    if (password && email) {
      if (errors && !errors.email && !errors.password) {
        setIsLoading(true);
        fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(dataLogin),
        })
          .then((response) => response.json())
          .then((data) => {
            setIsLoading(false);
            if (!data.meta.error) {
              setLogin(true);
              setErrors((prev) => ({
                ...prev,
                status: null,
              }));

              localStorage.setItem(
                "access_token",
                data.data.authentication_credentials.access_token
              );
            } else {
              if (data.data.email) {
                setErrors((prev) => ({
                  ...prev,
                  status: data.data.email,
                }));
              } else {
                setErrors((prev) => ({
                  ...prev,
                  status: data.data.authentication_credentials.message,
                }));
              }
            }
          })
          .catch((error) => console.log("error while fetching:", error));
      }
    }
  };

  const handleClose = () => {
    close();
    setIsClicked(0);
  };

  const handleEnter = (e) => {
    if (e.target.value === "enter") {
      handleLogin();
    }
  };

  useEffect(() => {
    validateEmail();
  }, [email]);

  useEffect(() => {
    validatePassword();
  }, [password]);

  return (
    <div className="">
      <Modal isOpen={open} onRequestClose={close} style={customStyles}>
        <div className=" p-30px shadow-light w-full mx-10  max-w-760px   h-fit flex flex-col items-center font-roboto bg-brandWhite rounded-4px">
          <h2
            ref={(_subtitle) => (subtitle = _subtitle)}
            className="text-brandBlue text-32px font-semibold mb-30px"
          >
            Login
          </h2>
          <form
            className="flex flex-col gap-15px w-full"
            onSubmit={handleLogin}
            autoComplete="on"
            id="login-form"
            action="login"
          >
            <div>
              <Input
                autocomplete="username"
                onChange={handleEmail}
                name={"email"}
                id={"loginEmail"}
                textInput={email}
                errors={errors}
                isClicked={isClicked}
                type="email"
                placeholder="Email Address"
                className="rounded-4px focus:outline-none px-4 py-2 border border-brandBlue text-15px font-normal placeholder:text-brandZinc-500"
              />
              {errors.email && isClicked !== 0 && (
                <span className="text-12px text-red-600 ">{errors.email}</span>
              )}
            </div>
            <div>
              <InputPassword
                autocomplete="password"
                name={"password"}
                id={"loginpassword"}
                onChange={handlePassword}
                textInput={password}
                errors={errors}
                type="password"
                isClicked={isClicked}
                placeholder="Password"
                className=" placeholder:text-brandZinc-500 focus:outline-none w-full"
              />
              {errors.password && isClicked !== 0 && (
                <span className="text-12px text-red-600 ">
                  {errors.password}
                </span>
              )}
              {errors.status && (
                <span className="text-12px text-red-600 ">{errors.status}</span>
              )}
            </div>
            <ForgotPasswordLink admin />
            <div className="flex pt-30px gap-10px lg:gap-20px  w-full flex-col lg:flex-row ">
              <Button
                type="Login"
                className="bg-brandYellow order-1 lg:order-2  cursor-pointer text-white rounded-4px text-14px font-roboto font-extrabold text-center px-24px py-10px w-full"
              >
                Login
              </Button>
              <Button
                onClick={handleClose}
                type="close"
                className="rounded-4px order-2 lg:order-1 xl:order-1 2xl:order-1  xl:mr-10px 2xl:mr-10px border border-brandBlue text-brandBlue text-14px font-roboto font-extrabold text-center px-24px py-10px w-full"
              >
                Close
              </Button>
            </div>
          </form>

          <ModalLoading open={isLoading} close={isLoading} />
        </div>
      </Modal>
      <SavedMassageModal
        open={logIn}
        close={() => setLogin(false)}
        setLogState={setLogState}
        setIsClicked={setIsClicked}
        email={email}
        password={password}
      />
    </div>
  );
}

export default LoginModal;
