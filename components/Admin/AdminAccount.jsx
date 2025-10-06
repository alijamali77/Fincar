import Input from "../Common/Input";
import Button from "./Account/Form/Button";
import PasswordInput from "../Common/PasswordInput";
import Navbar from "./Navbar/Navbar";
import Footer from "./Footer";
import MessageModal from "./Account/MessageModal";
import { useEffect, useState } from "react";
import ModalLoading from "../Common/ModalLoading";
import { useRouter } from "next/router";
import ValidateField from "@/src/func/ValidateField";
import ValidatePassword from "@/src/func/ValidatePassword";
import ErroMessage from "../Common/ErrorMessage";
import Title from "../Common/Typography/Title";
import PlainImg from "../Common/PlainImg";
import RedirectWrap from "../Common/RedirectWrap";
import Selectors from "../Common/Form/Selective/Selectors";
import Selective from "../Common/Form/Selective/Selective";

// var infoAccount = [
//   { name: "Name", value: "John" },
//   { name: "Email Address", value: "john.wells@gmail.com" },
//   { name: "Phone Number", value: "0412345678" },
//   { name: "Postcode", value: "2000" },
//   { name: "Create Your Password", value: "32156" },
// ];

const emailRegex =
  /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const phoneNumberRegex = /^(\+?61|0)4\d{8}$/;

function AdminAccount({ data }) {
  const [infoAccount, setInfoAccount] = useState({});
  const [updateInfoAccount, setUpdateInfoAccount] = useState({});
  const [openMessage, setOpenMessage] = useState(false);
  const [errors, setErrors] = useState({});
  const [isClicked, setIsClicked] = useState(false);
  const [disable, setDisable] = useState(true);
  const [updateStatus, setUpdateStatus] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [format, setFormat] = useState({
    admin_first_name: { valid: true },
    admin_last_name: { valid: true },
    admin_email: { valid: true },
    admin_mobile: { valid: true },
    password: { valid: true },
  });
  const router = useRouter();

  const UpdateAccount = async () => {
    var isEqual =
      JSON.stringify(updateInfoAccount) === JSON.stringify(infoAccount);

    setIsClicked(true);

    let token = localStorage.getItem("admin_token");

    const resultFirstName = await ValidateField(
      "first name",
      updateInfoAccount.admin_first_name
    );

    const resultLastName = await ValidateField(
      "last name",
      updateInfoAccount.admin_last_name
    );

    const resultPassword = await ValidatePassword(updateInfoAccount.password);

    const resultEmail = await ValidateField(
      "email",
      updateInfoAccount.admin_email,
      emailRegex
    );

    const phoneNumberResult = await ValidateField(
      "phone number",
      updateInfoAccount.admin_mobile,
      phoneNumberRegex
    );

    setFormat((prev) => ({
      ...prev,
      admin_first_name: resultFirstName,
      admin_email: resultEmail,
      admin_mobile: phoneNumberResult,
      password: resultPassword,
    }));

    if (
      resultFirstName.valid &&
      resultEmail.valid &&
      phoneNumberResult.valid &&
      resultPassword.message !== "Password must be at least 8 characters long"
    ) {
      if (isEqual) {
        setOpenMessage(false);
      } else {
        setIsLoading(true);

        const updateAccount = {
          first_name: updateInfoAccount.admin_first_name,
          last_name: updateInfoAccount.admin_last_name,
          email: updateInfoAccount.admin_email,
          password: updateInfoAccount.password,
          mobile: updateInfoAccount.admin_mobile,
          gender: updateInfoAccount.admin_gender,
        };

        fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/account`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            authorization: "Bearer " + token,
          },
          body: JSON.stringify(updateAccount),
        })
          .then((response) => response.json())

          .then((data) => {
            setIsLoading(false);

            if (data.message === "Admin Has Been Updated Successfully") {
              setOpenMessage(true);

              setInfoAccount(updateInfoAccount);
            } else {
              setUpdateStatus(data.data);
            }
          })

          .catch((error) => console.log("error while fetching:", error));
      }
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      var isEqual =
        JSON.stringify(updateInfoAccount) === JSON.stringify(infoAccount);
      const resultFirstName = await ValidateField(
        "first name",
        updateInfoAccount.admin_first_name
      );

      const resultPassword = await ValidatePassword(updateInfoAccount.password);

      const resultEmail = await ValidateField(
        "email",
        updateInfoAccount.admin_email,
        emailRegex
      );

      const phoneNumberResult = await ValidateField(
        "phone number",
        updateInfoAccount.admin_mobile,
        phoneNumberRegex
      );

      if (
        !isEqual &&
        resultFirstName.valid &&
        resultEmail.valid &&
        phoneNumberResult.valid &&
        resultPassword.message !== "Password must be at least 8 characters long"
      ) {
        setDisable(false);
      }
      if (isClicked) {
        const resultFirstName = await ValidateField(
          "first name",
          updateInfoAccount.admin_first_name
        );

        const resultLastName = await ValidateField(
          "last name",
          updateInfoAccount.admin_last_name
        );

        const resultPassword = await ValidatePassword(
          updateInfoAccount.password
        );

        const resultEmail = await ValidateField(
          "email",
          updateInfoAccount.admin_email,
          emailRegex
        );

        const phoneNumberResult = await ValidateField(
          "phone number",
          updateInfoAccount.admin_mobile,
          phoneNumberRegex
        );

        setFormat((prev) => ({
          ...prev,
          admin_first_name: resultFirstName,
          admin_email: resultEmail,
          admin_mobile: phoneNumberResult,
          password: resultPassword,
        }));
      }
    };

    fetchData();
  }, [updateInfoAccount, isClicked]);

  useEffect(() => {
    let access_token = localStorage.getItem("admin_token");

    if (access_token) {
      try {
        setIsLoading(true);
        fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/account`, {
          method: "GET",
          headers: {
            "content-type": "appliction/json",
            accept: "appliction/json",
            authorization: "Bearer " + access_token,
          },
        })
          .then((res) => res.json())
          .then((data) => {
            setInfoAccount({ ...data, password: "" }),
              setUpdateInfoAccount({ ...data, password: "" });

            setIsLoading(false);
          });
      } catch (error) {
        console.log("error is:", error);
      }
    }
  }, []);

  return (
    <main
      className={`flex  flex-col  min-h-screen items-center font-roboto bg-white`}
    >
      <Navbar />

      <div className=" flex justify-center items-center py-30px lg:py-60px bg-brandWhite w-full">
        <div className="flex justify-center items-center flex-col gap-30px lg:gap-60px px-20px w-full">
          <div>
            <h1 className="text-brandBlue text-45px lg:text-57px font-semibold text-center">
              Account settings
            </h1>
          </div>
          <RedirectWrap admin>
            <div className=" z-40 p-30px shadow-light h-fit  w-full max-w-[950px]  gap-30px  flex flex-col items-center font-roboto bg-brandWhite rounded-8px">
              <div className="flex gap-10px justify-start w-full">
                <PlainImg src="/img/Icon/person2.svg" className="" />
                <h2 className="text-brandBlue text-28px font-semibold ">
                  Your Details
                </h2>
              </div>
              <form className={`flex flex-col w-full gap-30px `}>
                <div className="flex flex-col gap-2">
                  <Input
                    autocomplete="admin_name"
                    name="admin_first_name"
                    type="text"
                    inputMode="text"
                    isValid={format.admin_first_name.valid}
                    placeholder="First Name"
                    value={updateInfoAccount.admin_first_name}
                    onChange={(e) =>
                      setUpdateInfoAccount((prevState) => ({
                        ...prevState,
                        admin_first_name: e.target.value,
                      }))
                    }
                  />
                  {!format.admin_first_name.valid && (
                    <ErroMessage className="mt-2">
                      {format.admin_first_name.message}
                    </ErroMessage>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <Input
                    autocomplete="admin_name"
                    name="admin_last_name"
                    type="text"
                    inputMode="text"
                    isValid={format.admin_last_name.valid}
                    placeholder="Last Name"
                    value={updateInfoAccount.admin_last_name}
                    onChange={(e) =>
                      setUpdateInfoAccount((prevState) => ({
                        ...prevState,
                        admin_last_name: e.target.value,
                      }))
                    }
                  />
                  {!format.admin_last_name.valid && (
                    <ErroMessage className="mt-2">
                      {format.admin_last_name.message}
                    </ErroMessage>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <Input
                    autocomplete="email"
                    name="email"
                    type="text"
                    inputMode="text"
                    isValid={format.admin_email.valid}
                    placeholder="email address"
                    value={updateInfoAccount.admin_email}
                    onChange={(e) =>
                      setUpdateInfoAccount((prevState) => ({
                        ...prevState,
                        admin_email: e.target.value,
                      }))
                    }
                  />
                  {!format.admin_email.valid && (
                    <ErroMessage className="mt-2">
                      {format.admin_email.message}
                    </ErroMessage>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <Input
                    autocomplete="mobile"
                    name="mobile"
                    type="text"
                    inputMode="text"
                    isValid={format.admin_mobile.valid}
                    placeholder="Phone Number"
                    value={updateInfoAccount.admin_mobile}
                    onChange={(e) =>
                      setUpdateInfoAccount((prevState) => ({
                        ...prevState,
                        admin_mobile: e.target.value
                          .replace(/[\D]/g, "")
                          .substring(0, 10),
                      }))
                    }
                  />
                  {!format.admin_mobile.valid && (
                    <ErroMessage className="mt-2">
                      {format.admin_mobile.message}
                    </ErroMessage>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <PasswordInput
                    autocomplete="password"
                    name="password"
                    id="admin_login_password"
                    inputMode="numeric"
                    value={updateInfoAccount?.password}
                    onChange={(e) =>
                      setUpdateInfoAccount((prevState) => ({
                        ...prevState,
                        password: e.target.value,
                      }))
                    }
                    isValid={
                      format.password.message !==
                      "Password must be at least 8 characters long"
                    }
                    type="password"
                    placeholder="Create your password"
                  />
                  {format.password.message ===
                    "Password must be at least 8 characters long" && (
                    <ErroMessage className="mt-2">
                      {format.password.message}
                    </ErroMessage>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <Selective
                    placeholder="Gender"
                    value={
                      updateInfoAccount.admin_gender === "M" ? "Male" : "Female"
                    }
                    values={["Male", "Female"]}
                    handleValue={(option) =>
                      setUpdateInfoAccount((prevState) => ({
                        ...prevState,
                        admin_gender: option[0],
                      }))
                    }
                  />
                </div>
              </form>
              <div className="flex w-full gap-20px flex-col ">
                <Button
                  type="close"
                  onClick={UpdateAccount}
                  disabled={disable}
                  className={`hover:bg-slate-100`}
                >
                  Update Details
                </Button>
                <Button
                  onClick={() => router.back()}
                  className={`hover:bg-slate-100`}
                >
                  Back
                </Button>
              </div>
            </div>
          </RedirectWrap>

          <Footer className="absolute bottom-10 lg:static" />
        </div>
      </div>

      <MessageModal
        open={openMessage}
        close={() => setOpenMessage(false)}
        setIsClicked={setIsClicked}
        backUrl="/crm/contacts"
      />
      <ModalLoading open={isLoading} close={isLoading} />
    </main>
  );
}

export default AdminAccount;
