import Modal from "react-modal";
import { useContext, useState } from "react";
import LogStateAccount from "../../context";
import Button from "./Form/Button";
import Link from "next/link";
import { useRouter } from "next/router";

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
    zIndex: "20",
  },
};

function LogoutModal({ close, open, closeModal }) {
  let subtitle;
  const isLogin = useContext(LogStateAccount);
  const router = useRouter();

  const handleLogout = () => {
    if (router.pathname === "/novated-lease-calculator/") {
      router.reload();
    } else {
      localStorage.removeItem("partner_data")
      localStorage.removeItem("lodge_token")
      router.push("/novated-lease-calculator/");
    }
    // router.reload();
    localStorage.removeItem("access_token");
    localStorage.removeItem("partner_data");
    localStorage.removeItem("lodge_token")
    isLogin.setLogState(false);
    // close()
    // closeModal()
  };

  return (
    <div className="z-50">
      <Modal isOpen={open} onRequestClose={close} style={customStyles}>
        <div className=" z-40 p-30px  shadow-light border w-full mx-10  max-w-760px  h-fit flex flex-col items-center font-roboto bg-brandWhite rounded-4px">
          <h2
            ref={(_subtitle) => (subtitle = _subtitle)}
            className="text-brandBlue text-32px font-semibold mb-10px"
          >
            Logout
          </h2>
          <div className="text-center mb-30px w-full">
            <span className="text-brandZinc-500 text-16px">
              Are you sure to logout now?
            </span>
          </div>
          <div className="flex w-full gap-20px flex-col lg:flex-row ">
            <Button
              onClick={close}
              type="close"
              className="rounded-4px order-2 lg:order-1   border border-brandBlue text-brandBlue text-14px font-roboto font-extrabold text-center px-24px py-10px w-full"
            >
              No, close
            </Button>
            <Link href="/novated-lease-calculator/" className="w-full">
              <Button
                onClick={handleLogout}
                type="logout"
                className="bg-brandYellow order-1 lg:order-2   cursor-pointer text-white rounded-4px text-14px font-roboto font-extrabold text-center px-24px py-10px w-full"
              >
                Yes, logout
              </Button>
            </Link>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default LogoutModal;
