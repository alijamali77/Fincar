import Modal from "react-modal";
import { useContext, useState } from "react";
import LogStateAccount from "@/components/context";
import Button from "./Form/Button";
import Link from "next/link";
import { data } from "autoprefixer";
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

function SavedMassageModal({
  close,
  open,
  setIsClicked,
  isNewUser,
  closeModal,
}) {
  let subtitle;
  const account = useContext(LogStateAccount);
  const router = useRouter();

  const handleCreate = () => {
    // close();
    // closeModal();
    isNewUser ? router.reload() : router.push("/novated-lease-calculator/preliminary-quote");
    account.setLogState(true);
    setIsClicked(false);
  };

  return (
    <div className="">
      <Modal isOpen={open} onRequestClose={close} style={customStyles}>
        <div
          ref={(_subtitle) => (subtitle = _subtitle)}
          className="  z-40 p-30px shadow-light w-[280px] smd:w-[335px]  lg:w-760px  max-w-760px h-fit flex flex-col items-center font-roboto bg-brandWhite rounded-8px gap-30px"
        >
          <h2 className="text-brandBlue text-28px font-semibold text-center leading-36px lg:text-32px lg:leading-40px">
            Your account has been saved successfully!
          </h2>
          <div className="w-full flex justify-center">
            <Button
              type="submit"
              onClick={handleCreate}
              className="w-[275px] lg:w-[500px]"
            >
              Continue with my quote
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default SavedMassageModal;
