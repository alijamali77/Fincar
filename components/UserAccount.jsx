import Input from "./Account/Form/Input";
import Button from "./Account/Form/Button";
import InputPassword from "./Account/Form/InputPassword";
import Navbar from "./Common/Navbar/Navbar";
import Footer from "./Common/Footer/Footer";
import MessageModal from "./Account/MessageModal";
import { useEffect, useState } from "react";
import ModalLoading from "./Common/ModalLoading";
import { useRouter } from "next/router";
import PlainImg from "./Common/PlainImg";
import RedirectWrap from "./Common/RedirectWrap";

const emailRegex =
  /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const phoneNumberRegex = /^(\+?61|0)4\d{8}$/;

function UserAccount({ data }) {
  const [infoAccount, setInfoAccount] = useState([]);
  const [updateInfoAccount, setUpdateInfoAccount] = useState([]);
  const [openMessage, setOpenMessage] = useState(false);
  const [errors, setErrors] = useState({});
  const [isClicked, setIsClicked] = useState(false);
  const [token, setToken] = useState("");
  const [updateStatus, setUpdateStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const validateEmail = () => {
    const hasValidateEmail = emailRegex.test(updateInfoAccount[1].value);
    let error = {};
    if (!updateInfoAccount[1].value) {
      error.email = "Email can't be empty";
    } else if (!hasValidateEmail) {
      error.email = "Please enter a valid email.";
    } else {
      error.email = null;
    }

    setErrors((prevState) => ({
      ...prevState,
      email: error.email,
    }));
  };

  const validatePassword = () => {
    const hasLowercase = /[a-z]/.test(updateInfoAccount[4].value);
    const hasUppercase = /[A-Z]/.test(updateInfoAccount[4].value);
    const hasNumber = /\d/.test(updateInfoAccount[4].value);
    const hasLongEnough = updateInfoAccount[4].value.length >= 8;
    let error = {};

    // if (!hasLowercase) {
    //   error.password = "Password must contain at least one lowercase";
    // } else if (!hasUppercase) {
    //   error.password = "Password must contain at least one uppercase";
    // } else if (!hasNumber) {
    //   error.password = "Password must contain at least one number";
    // } else
    if (!hasLongEnough) {
      error.password = "Password must be at least 8 characters long";
    } else {
      error.password = null;
    }

    setErrors((prevState) => ({
      ...prevState,
      password: error.password,
    }));
  };

  const validatePhoneNumber = () => {
    let error;
    const hasValidatePhoneNumber = phoneNumberRegex.test(
      updateInfoAccount[2].value
    );

    if (!hasValidatePhoneNumber) {
      error = "Please enter a valid phone number";
    } else {
      error = null;
    }
    setErrors((prevState) => ({
      ...prevState,
      phoneNumber: error,
    }));
  };

  const validatePostCode = () => {
    let error;

    if (!updateInfoAccount[3].value) {
      error = "This field can't be empty";
    } 
    setErrors((prev) => ({
      ...prev,
      comments: error,
    }));
  };

  function compareArrays(arr1, arr2) {
    if (arr1.length !== arr2.length) {
      return false;
    }
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i].name !== arr2[i].name || arr1[i].value !== arr2[i].value) {
        return false;
      }
    }
    return true;
  }

  const Click = async () => {
    var isEqual = compareArrays(infoAccount, updateInfoAccount);

    setUpdateStatus(null);

    const updatAccount = {
      name: updateInfoAccount[0].value,
      email: updateInfoAccount[1].value,
      password: updateInfoAccount[4].value,
      mobile: updateInfoAccount[2].value,
      comments: updateInfoAccount[3].value,
    };

    setIsClicked(true);
    
    if (!Object.values(errors).some((format) => format !== null)) {
      if (isEqual) {
        setOpenMessage(false);
      } else if (updateInfoAccount.length !== 0) {
        setIsLoading(true);
        fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/profile`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            authorization: "Bearer " + token,
          },
          body: JSON.stringify(updatAccount),
        })
          .then((response) => response.json())
          .then((data) => {
            setIsLoading(false);
            if (!data.meta.error) {
              setOpenMessage(true);
              setInfoAccount(updateInfoAccount);
            } else {
              setUpdateStatus(data.data);
            }
          })
          .catch((error) => console.log("error while fetching:", error));

        // infoAccount = updateInfoAccount
      }
    }
  };

  useEffect(() => {
    if (isClicked) {
      if (updateInfoAccount[4].value) {
        validatePassword();
      }
      validateEmail();
      validatePhoneNumber();
    }
  }, [updateInfoAccount]);

  useEffect(() => {
    var info = [];

    let access_token = localStorage.getItem("access_token");

    if (access_token) {
      setToken(access_token);

      try {
        setIsLoading(true);
        fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/profile`, {
          method: "GET",
          headers: {
            "content-type": "appliction/json",
            accept: "appliction/json",
            authorization: "Bearer " + access_token,
          },
        })
          .then((res) => res.json())
          .then((data) => {
            if (!data.meta.error) {
              (info = [
                { name: "Name", value: data.data.profile.name },
                { name: "Email Address", value: data.data.profile.email },
                { name: "Phone Number", value: data.data.profile.mobile },
                { name: "Questions/Comments?", value: data.data.profile.comments },
                { name: "Update Your Password", value: "" },
              ]),
                setInfoAccount(info),
                setUpdateInfoAccount(info);
              setIsLoading(false);
            } else {
              console.log("error is:", data.data.message);
            }
          });
      } catch (error) {
        console.log("error is:", error);
      }
    }
  }, []);

  return (
    <main className={`flex  flex-col  min-h-screen items-center font-roboto`}>
      <Navbar />
      <div className=" flex justify-center items-center py-30px lg:py-60px bg-brandWhite w-full border-b border-brandNeutral ">
        <div className="flex justify-center items-center flex-col gap-30px px-20px w-full">
          <div>
            <h1 className="text-brandBlue smm:text-36px lg:text-57px font-semibold text-center">
              My Account
            </h1>
          </div>
          <RedirectWrap>
            <div className=" z-40 p-30px shadow-light h-fit  w-full max-w-[950px]  gap-30px  flex flex-col items-center font-roboto bg-brandWhite rounded-8px">
              <div className="flex gap-10px justify-start w-full">
                <PlainImg src="/img/Icon/person2.svg" className="" />
                <h2 className="text-brandBlue text-28px font-semibold ">
                  Your Details
                </h2>
              </div>
              <form
                className={`flex flex-col w-full gap-30px `}
                autoComplete="on"
              >
                {updateInfoAccount[0] && (
                  <div>
                    <Input
                      setUpdateInfoAccount={setUpdateInfoAccount}
                      infoAccount={updateInfoAccount}
                      placeholder={updateInfoAccount[0].name}
                      updateInfoAccount={updateInfoAccount}
                      index={0}
                      errors={errors}
                      type="name"
                    >
                      {updateInfoAccount[0].value}
                    </Input>
                    {!updateInfoAccount[0].value && isClicked && (
                      <span className="text-12px text-red-600 ">
                        This field can't be empty
                      </span>
                    )}
                  </div>
                )}
                {updateInfoAccount[1] && (
                  <div>
                    <Input
                      autocomplete="username"
                      setUpdateInfoAccount={setUpdateInfoAccount}
                      infoAccount={updateInfoAccount}
                      placeholder={updateInfoAccount[1].name}
                      updateInfoAccount={updateInfoAccount}
                      index={1}
                      errors={errors}
                      type="email"
                    >
                      {updateInfoAccount[1].value}
                    </Input>
                    {errors.email && isClicked && (
                      <span className="text-12px text-red-600 ">
                        {errors.email}
                      </span>
                    )}
                  </div>
                )}
                {updateInfoAccount[2] && updateInfoAccount[3] && (
                  <div
                    className={`flex flex-col  gap-x-10px gap-y-30px `}
                  >
                    <div className="w-full">
                      <Input
                        setUpdateInfoAccount={setUpdateInfoAccount}
                        infoAccount={updateInfoAccount}
                        placeholder={updateInfoAccount[2].name}
                        updateInfoAccount={updateInfoAccount}
                        index={2}
                        errors={errors}
                        type="phoneNumber"
                      >
                        {updateInfoAccount[2].value}
                      </Input>
                      {errors.phoneNumber && isClicked && (
                        <span className="text-12px text-red-600 ">
                          {errors.phoneNumber}
                        </span>
                      )}
                    </div>

                    <div className="w-full">
                      <Input
                        setUpdateInfoAccount={setUpdateInfoAccount}
                        infoAccount={updateInfoAccount}
                        placeholder={updateInfoAccount[3].name}
                        updateInfoAccount={updateInfoAccount}
                        index={3}
                        errors={errors}
                        type="Questions/Comments?"
                        textarea
                        notRequired
                      >
                        {updateInfoAccount[3].value}
                      </Input>
                    
                    </div>
                  </div>
                )}
                <div>
                  {updateInfoAccount[4] && (
                    <InputPassword
                      autocomplete="password"
                      setUpdateInfoAccount={setUpdateInfoAccount}
                      updateInfoAccount={updateInfoAccount}
                      infoAccount={infoAccount}
                      validatePassword={validatePassword}
                      placeholder={updateInfoAccount[4].name}
                      errors={errors}
                      type="password"
                      index={4}
                    >
                      {updateInfoAccount[4].value}
                    </InputPassword>
                  )}
                  {errors.password && isClicked && (
                    <span className="text-12px text-red-600 ">
                      {errors.password}
                    </span>
                  )}
                </div>
                {updateStatus && (
                  <div className="flex flex-col gap-10px">
                    {Object.values(updateStatus).map((error) => (
                      <span className="text-12px text-red-600 ">{error}</span>
                    ))}
                  </div>
                )}
              </form>
              <div className="flex  w-full gap-20px flex-col lg:flex-row ">
                <Button
                  type="close"
                  onClick={Click}
                  className={`hover:bg-slate-100`}
                >
                  Update Details
                </Button>
              </div>
            </div>
          </RedirectWrap>

          <MessageModal
            open={openMessage}
            close={() => setOpenMessage(false)}
            setIsClicked={setIsClicked}
          />
        </div>
        <ModalLoading open={isLoading} close={isLoading} />
      </div>
      <Footer />
    </main>
  );
}

export default UserAccount;
