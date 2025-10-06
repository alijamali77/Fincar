import Modal from "react-modal";
import { useContext, useEffect, useState } from "react";
import SavedMassageModal from "./SavedMassageModal";
// import Input from "./Form/Input";
import Button from "../Button";
import InputPassword from "../Form/InputPassword";
import ModalLoading from "../ModalLoading";
// import { register } from "react-scroll/modules/mixins/scroller";
import Link from "next/link";
// import Input2 from "../Form/Input2";
import ValidatePassword from "@/src/func/ValidatePassword";
import ValidateField from "@/src/func/ValidateField";
import Input1 from "../Form/Input1";
import { emailRegex, phoneRegex } from "@/src/regex/Regexes";
import ForgotPasswordLink from "../ForgotPasswordLink";
import { useRouter } from "next/router";
import LogStateAccount from "@/components/context";
import { back_url } from "@/src/enviroments";
import useLogin from "@/src/hooks/useLogin";
import useRegister from "@/src/hooks/useRegister";
import ErroMessage from "../ErrorMessage";
import validatePostcode from "@/src/func/validatePostcode";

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
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [login, setLogin] = useState(false);
  const [errors, setErrors] = useState({
    email: { valid: true, message: "Input is valid." },
    password: { valid: true, message: "Input is valid." },
    name: { valid: true, message: "Input is valid." },
    mobile: { valid: true, message: "Input is valid." },
    comments: { valid: true, message: "Input is valid." },
  });
  const [isClicked, setIsClicked] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isNewUser, setIsNewUser] = useState(false);
  const [dataForm, setDataForm] = useState();

  const isLogin = useContext(LogStateAccount);

  const router = useRouter();

  const loginMutation = useLogin();

  const registerMutation = useRegister();

  const handleLogin = async (e) => {
    e.preventDefault();
    const quote = await JSON.parse(localStorage.getItem("dataLanding"));

    const partnerData = await JSON.parse(localStorage.getItem("partner_data"));

    let dataLogin = {
      // auto_make_id: quote?.auto_make_id,
      // auto_model_id: quote?.auto_model_id,
      // auto_variant_id: quote?.auto_variant_id,
      // salary: quote?.salary,
      // avg_km: quote?.avg_km,
      // is_ev: quote?.is_new,
      // is_new: quote?.is_new,
      email: dataForm?.email,
      partner_name: partnerData ? partnerData?.data?.company_name : null,
      password: dataForm?.password,
      postcode: dataForm?.comments,
    };

    let dataRegister = {
      // auto_make_id: quote?.auto_make_id,
      // auto_model_id: quote?.auto_model_id,
      // auto_variant_id: quote?.auto_variant_id,
      // salary: quote?.salary,
      // avg_km: quote?.avg_km,
      // is_ev: quote?.is_new,
      // is_new: quote?.is_new,
      email: dataForm?.email,
      password: dataForm?.password,
      mobile: dataForm?.mobile,
      comments: dataForm?.comments,
      name: dataForm?.name,
      partner_name: partnerData ? partnerData?.data?.company_name : null,
    };

    setErrors((prev) => ({
      ...prev,
      status: null,
    }));

    setIsClicked(isClicked + 1);

    const redirect_page = localStorage.getItem("redirect_page");

    const emailStatus = await ValidateField(
      "email",
      dataForm?.email,
      emailRegex
    );

    const passwordStatus = await ValidatePassword(dataForm?.password);

    const nameStatus = await ValidateField("name", dataForm?.name);

    const mobileStatus = await ValidateField(
      "phone number",
      dataForm?.mobile,
      phoneRegex
    );

    const commentsStatus = await ValidateField("Questions/Comments?",dataForm?.comments);

    if (isNewUser) {
      if (
        emailStatus.valid &&
        passwordStatus.valid &&
        nameStatus?.valid &&
        mobileStatus?.valid) {
        registerMutation.mutate(dataRegister, {
          onSuccess: (data) => {
            if (!data.meta.error) {
              setErrors((prev) => ({
                ...prev,
                status: null,
              }));

              if (!data?.data?.new_user) {
                if (redirect_page) {
                  quote ? router.push(`/${redirect_page}`) : null;
                } else {
                  quote ? router.push("/novated-lease-calculator/preliminary-quote") : null;
                }
              }

              localStorage.removeItem("redirect_page");

              // localStorage.removeItem("dataLanding");

              localStorage.setItem(
                "access_token",
                data.data.authentication_credentials.access_token
              );
              handleClose()

              isLogin.setLogState(true);
            } else {
              setErrors((prev) => ({
                ...prev,
                status: data.data,
              }));
            }
          },
          onError: (error) => {
            console.log("error is", error);
          },
        });

        // fetch(`${back_url}/register`, {
        //   method: "POST",
        //   headers: {
        //     "Content-Type": "application/json",
        //     Accept: "application/json",
        //   },
        //   body: JSON.stringify(dataLogin),
        // })
        //   .then((response) => response.json())
        //   .then((data) => {
        //     setIsLoading(false);

        //     if (!data.meta.error) {
        //       setErrors((prev) => ({
        //         ...prev,
        //         status: null,
        //       }));

        //       if (data.data.login) {
        //         if (redirect_page) {
        //           data.data.new_user ? null : router.push(`/${redirect_page}`);
        //         } else {
        //           data.data.new_user ? null : router.push("/novated-lease-calculator/preliminary-quote");
        //         }

        //         localStorage.removeItem("redirect_page");
        //         localStorage.removeItem("dataLanding");
        //       } else {
        //         setLogin(true);
        //       }

        //       localStorage.setItem(
        //         "access_token",
        //         data.data.authentication_credentials.access_token
        //       );

        //       isLogin.setLogState(true);
        //     } else {
        //       if (data.data.email) {
        //         setErrors((prev) => ({
        //           ...prev,
        //           status: data.data.email,
        //         }));
        //       } else {
        //         setErrors((prev) => ({
        //           ...prev,
        //           status: data?.data?.authentication_credentials?.message,
        //         }));
        //       }
        //     }
        //   })
        //   .catch((error) => console.log("error while fetching:", error));
        // setIsLoading(true);
      }
    } else {
      if (emailStatus.valid && passwordStatus.valid) {
        loginMutation.mutate(dataLogin, {
          onSuccess: (data) => {
            if (!data.meta.error) {
              setErrors((prev) => ({
                ...prev,
                status: null,
              }));

              if (quote) router.push("/novated-lease-calculator/preliminary-quote");

              close()

              localStorage.removeItem("redirect_page");

              // localStorage.removeItem("dataLanding");

              localStorage.setItem(
                "access_token",
                data.data.authentication_credentials.access_token
              );

              isLogin.setLogState(true);
            } else {
              if (data?.data?.new_user) {
                setIsNewUser(true);
                setIsClicked(0);
              } else {
                setErrors((prev) => ({
                  ...prev,
                  status: data?.data?.authentication_credentials?.message,
                }));
              }
            }
          },
          onError: (error) => {
            if (error?.data?.new_user) {
              setIsNewUser(true);
              setIsClicked(0);
            } else {
              setErrors((prev) => ({
                ...prev,
                status: error?.data?.authentication_credentials?.message,
              }));
            }
            console.log("error is:", error?.data?.authentication_credentials?.message);
          },
        });
      }
    }
  };

  const handleClose = () => {
    close();

    setIsClicked(0);

    setErrors((prev) => ({
      ...prev,
      email: { valid: true, message: "Input is valid." },
      password: { valid: true, message: "Input is valid." },
      name: { valid: true, message: "Input is valid." },
      mobile: { valid: true, message: "Input is valid." },
      comments: { valid: true, message: "Input is valid." },
    }));

    setDataForm(null);

    setIsNewUser(false);
  };

  const validate = () => {
    if (isNewUser) {
      setErrors((prev) => ({
        ...prev,
        email: ValidateField("email", dataForm?.email, emailRegex),
        password: ValidatePassword(dataForm?.password),
        name: ValidateField("name", dataForm?.name),
        mobile: ValidateField("phone number", dataForm?.mobile, phoneRegex),
        // comments: ValidateField("Questions/Comments?",dataForm?.comments),
      }));
    } else {
      setErrors((prev) => ({
        ...prev,
        email: ValidateField("email", dataForm?.email, emailRegex),
        password: ValidatePassword(dataForm?.password),
      }));
    }
  };

  useEffect(() => {
    if (isClicked >= 1) {
      validate();
      setErrors((prev) => ({
        ...prev,
        status: null,
      }));
    }
  }, [dataForm]);

  useEffect(() => {
    if (isClicked) {
      validate();
    }
  }, [isClicked]);

  return (
    <div className="">
      <Modal isOpen={open} onRequestClose={close} style={customStyles}>
        <div className=" p-30px shadow-light w-full mx-10  max-w-760px  h-fit flex flex-col items-center font-sans bg-brandWhite rounded-4px">
          <h2 className="text-brandBlue text-32px font-semibold mb-30px">
            {isNewUser ? "Register" : "Login"}
          </h2>
          <form
            className="flex flex-col gap-10px w-full"
            onSubmit={handleLogin}
            autoComplete="on"
            id="login-form"
            action="login"
            method="post"
          >
            {isNewUser && (
              <Input1
                autocomplete="name"
                onChange={(e) =>
                  setDataForm((prev) => ({
                    ...prev,
                    name: e.target.value,
                  }))
                }
                value={dataForm?.name}
                name="name"
                id="login-name"
                textInput={email}
                error={errors.name}
                isClicked={isClicked}
                type="text"
                placeholder="Full Name"
                className="rounded-4px focus:outline-none px-4 py-2 border border-brandBlue text-15px font-normal placeholder:text-brandZinc-500"
                type2
              />
            )}
            <Input1
              autocomplete="username"
              onChange={(e) =>
                setDataForm((prev) => ({
                  ...prev,
                  email: e.target.value,
                }))
              }
              value={dataForm?.email}
              name="username"
              id="login-Email"
              textInput={email}
              error={errors.email}
              isClicked={isClicked}
              type="email"
              placeholder="Email Address"
              className="rounded-4px focus:outline-none px-4 py-2 border border-brandBlue text-15px font-normal placeholder:text-brandZinc-500"
              type2
            />
            {isNewUser && (
              <div className="flex flex-col gap-10px ">
                <div className="flex flex-col w-full gap-10px">
                  <Input1
                    autocomplete="mobile"
                    onChange={(e) =>
                      setDataForm((prev) => ({
                        ...prev,
                        mobile: e.target.value.substring(0, 10),
                      }))
                    }
                    value={dataForm?.mobile}
                    name="mobile"
                    id="login-mobile"
                    error={errors.mobile}
                    isClicked={isClicked}
                    type="mobile"
                    placeholder="Phone Number"
                    className="rounded-4px focus:outline-none px-4 py-2 border border-brandBlue text-15px font-normal placeholder:text-brandZinc-500"
                    type2
                    
                  />
                </div>
                <div className="flex flex-col w-full gap-10px">
                  <Input1
                    autocomplete="Questions/Comments?"
                    onChange={(e) =>
                      setDataForm((prev) => ({
                        ...prev,
                        comments: e.target.value,
                      }))
                    }
                    value={dataForm?.comments}
                    name="Questions/Comments?"
                    id="login-Questions/Comments?"
                    error={errors.comments}
                    isClicked={isClicked}
                    type="Questions/Comments?"
                    placeholder="Questions/Comments?"
                    className="rounded-4px focus:outline-none px-4 py-2 border border-brandBlue text-15px font-normal placeholder:text-brandZinc-500"
                    type2
                    textarea
                  />
                </div>
              </div>
            )}
            <InputPassword
              autocomplete="password"
              name="password"
              id="login-password"
              onChange={(e) =>
                setDataForm((prev) => ({
                  ...prev,
                  password: e.target.value,
                }))
              }
              value={dataForm?.password}
              isClicked={isClicked}
              error={errors.password}
              placeholder="Password"
              className=" placeholder:text-brandZinc-500 focus:outline-none w-full"
            />
            {isNewUser
              ? errors.status &&
                Object.values(errors.status).map((error) => (
                  <ErroMessage>{error}</ErroMessage>
                ))
              : errors.status && <ErroMessage>{errors.status}</ErroMessage>}
            <ForgotPasswordLink />
            <div className="flex mt-4 gap-10px lg:gap-20px  w-full flex-col lg:flex-row ">
              <Button
                type="submit"
                className="bg-brandYellow order-1 lg:order-2   text-white "
              >
                {isNewUser ? "Create Account" : "Login"}
              </Button>
              <Button
                onClick={handleClose}
                type="close"
                className="order-2  border border-brandBlue text-brandBlue "
              >
                Close
              </Button>
            </div>
          </form>
          <ModalLoading
            open={loginMutation.isLoading || registerMutation.isLoading}
            close={loginMutation.isLoading || registerMutation.isLoading}
          />
        </div>
      </Modal>
      <SavedMassageModal
        open={login}
        close={() => setLogin(false)}
        setIsClicked={setIsClicked}
        isNewUser={isNewUser}
        closeModal={handleClose}
      />
    </div>
  );
}

export default LoginModal;
