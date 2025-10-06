import Head from "next/head";
import Title from "@/components/Common/Typography/Title";
import PasswordInput from "@/components/Common/PasswordInput";
import Button from "@/components/Common/Button";
import { useContext, useEffect, useState } from "react";
import ValidateField from "@/src/func/ValidateField";
import ValidatePassword from "@/src/func/ValidatePassword";
import Input from "@/components/Common/Input";
import dynamic from "next/dynamic";
import Text1 from "@/components/Common/Typography/Text2";
import { useRouter } from "next/router";
import ModalLoading from "@/components/Common/ModalLoading";
import LogStateAccount from "@/components/context";
import Footer from "@/components/Partner/Footer";
import Header from "@/components/Partner/Header";
import ForgotPasswordLink from "@/components/Common/ForgotPasswordLink";

const ErroMessage = dynamic(() => import("@/components/Common/ErrorMessage"), {
  loading: () => <p>Loading...</p>,
  ssr: false,
});

function Login() {
  const router = useRouter();
  const [dataForm, setDataForm] = useState({});
  const [format, setFormat] = useState({
    email: { valid: true },
    password: { valid: true },
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState();
  const isLogin = useContext(LogStateAccount);
  const [isToken, setIsToken] = useState();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const page = await localStorage.getItem("redirect_page_partner");
    
    localStorage.removeItem("redirect_page");

    const resultName = await ValidateField("Name", dataForm.email);
    const resultPassword = await ValidatePassword(dataForm.password);

    setFormat({
      email: resultName,
      password: resultPassword,
    });

    if (resultName.valid && resultPassword.valid) {
      setIsLoading(true);

      fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/partner/login`, {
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
          if (data.token) {
            if (page !== null) {
              router.push(`${page}`);
              localStorage.removeItem("redirect_page_partner")
            } else {
              router.push("/partner/dashboard");
            }

            localStorage.setItem("partner_token", data.token);
            isLogin.setLogStatePartner(true);
          } else {
            setMessage(data.message);
          }
        })
        .catch((error) => console.log("error while fetching:", error));
    }
  };

  useEffect(() => {
    setIsLoading(true);
    let access_token = localStorage.getItem("partner_token");

    if (access_token) {
      setIsLoading(false);
      setIsToken(true);
      router.push(`/partner/dashboard`);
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
                    autocomplete="email"
                    name="email"
                    type="text"
                    inputMode="text"
                    isValid={format.email.valid}
                    placeholder="Email"
                    value={dataForm.email}
                    onChange={(e) =>
                      setDataForm((prevState) => ({
                        ...prevState,
                        email: e.target.value,
                      }))
                    }
                  />
                  {!format.email.valid && (
                    <ErroMessage>{format.email.message}</ErroMessage>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <PasswordInput
                    autocomplete="password"
                    name="password"
                    id="partner_login_password"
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
                <ForgotPasswordLink partner />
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
        <Footer className="px-20px mb-40px" />
      </main>
    </>
  );
}

export default Login;
