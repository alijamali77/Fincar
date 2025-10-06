import Modal from "react-modal";
import { useContext, useState } from "react";
import LogStateAccount from "@/components/context";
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

function MessageModal({ close, open, setIsClicked,backUrl }) {
  let subtitle;
  const account = useContext(LogStateAccount);
  const router = useRouter();

  const handleCreate = () => {
    console.log("window history:",window.history)
    if(window.history.length > 2){
      router.back();
    } else {
      backUrl && router.push(backUrl) 
    }   
    close();
    setIsClicked(false);
  };

  return (
    <div className="">
      <Modal isOpen={open} onRequestClose={close} style={customStyles}>
        <div
          ref={(_subtitle) => (subtitle = _subtitle)}
          className="  z-40 px-20px py-30px shadow-light w-[280px] smd:w-[335px]  lg:w-760px  max-w-760px h-fit flex flex-col items-center font-roboto bg-brandWhite rounded-8px gap-30px"
        >
          <div className="flex flex-col gap-10px">
            <h2 className="text-brandBlue text-28px font-semibold text-center leading-36px lg:text-32px lg:leading-40px">
              Your account has been saved successfully!
            </h2>
          </div>
          <button
            onClick={handleCreate}
            className="bg-brandYellow shadow-brandYellow hover:bg-brandYellow-600 hover:shadow-brandButton tracking-0.1 cursor-pointer text-white rounded-4px text-14px font-roboto font-extrabold text-center px-24px py-10px w-full"
          >
            Okay
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default MessageModal;
