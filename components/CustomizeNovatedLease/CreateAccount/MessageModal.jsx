import Modal from "react-modal";
import { useContext, useEffect, useState } from "react";
import LogStateAccount from "@/components/context";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/router";

const customStyles = {
  content: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    padding: "0",
    margin: "0",
    height: "100%",
    margin: "0 auto",
    backgroundColor: "transparent",
    borderWidth: "0",
    inset: "0",
  },
};

function MessageModal({
  close,
  open,
  closeModal,
  infoAccount,
  text,
  onClick,
  quoteId,
  openPdfModal,
  handleUpdateEnquiry,
  handleSendEnquiry,
  typeButton
}) {
  const router = useRouter();
  let dataLanding;
  if (typeof window !== "undefined") {
    dataLanding = JSON.parse(localStorage.getItem("dataLanding"));
  }

  let subtitle;
  const account = useContext(LogStateAccount);

  const replaceEmailDomain = (email, newDomain) => {
    const [userName, oldDomain] = email.split("@");
    const newEmail = `${userName}@${newDomain}`;
    return newEmail;
  };

  const handleCreate = async () => {
    account.setLogState(true);
    // localStorage.removeItem("dataLanding");
    if (typeButton === "pdf") {
      openPdfModal && openPdfModal(true);
      close();
      closeModal && closeModal();
    } else if (typeButton === "update enquiry") {
      handleUpdateEnquiry && handleUpdateEnquiry();
      close();
      closeModal && closeModal();
    } else if (typeButton === "send enquiry") {
      handleSendEnquiry && handleSendEnquiry();
      close();
      closeModal && closeModal();
    } else {
      close();
      closeModal && closeModal();
    }

    if (quoteId) {
      router.push(`/novated-lease-calculator/my-quotes/view-quote/${quoteId}`);
    }

    // try {
    //   const response = await axios.post("/api/sendmail", {
    //     email: "hly14839@gmail.com",
    //     subject: "Test Message",
    //   });
    //   if (response.status === 200) {
    //     console.log("sending email is successful");
    //   } else {
    //     console.log("there is a error when email is sent");
    //   }
    // } catch (error) {
    //   console.log("there is a error when email is sent", error);
    // }
  };

  useEffect(() => {
    if (infoAccount) {
    }
  }, []);

  return (
    <div className="">
      <Modal isOpen={open} onRequestClose={close} style={customStyles}>
        <div
          ref={(_subtitle) => (subtitle = _subtitle)}
          className="  z-40 p-30px shadow-light w-full mx-10  max-w-760px  h-fit flex flex-col items-center font-roboto bg-brandWhite rounded-8px gap-30px"
        >
          <h2 className="text-brandBlue text-28px font-semibold text-center leading-36px lg:text-32px lg:leading-40px">
            {text || "Your account has been saved successfully!"}
          </h2>
          <Link
            href="/novated-lease-calculator/preliminary-quote"
            className="w-full flex justify-center"
          >
            <button
              onClick={onClick || handleCreate}
              className="bg-brandYellow shadow-brandYellow hover:bg-brandYellow-600 hover:shadow-brandButton tracking-0.1 cursor-pointer text-white rounded-4px text-14px font-roboto font-extrabold text-center px-24px py-10px w-[275px] lg:w-[500px]"
            >
              Continue with my quote
            </button>
          </Link>
        </div>
      </Modal>
    </div>
  );
}

export default MessageModal;
