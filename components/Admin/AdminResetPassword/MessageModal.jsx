import ReactModal from "react-modal";
import Title from "@/components/Common/Typography/Title";
import Subtitle from "@/components/Common/Typography/Subtitle";
import Button from "@/components/Common/Button";
import Link from "next/link";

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
  },
};

function MessageModal({ open, close }) {
  return (
    <ReactModal isOpen={open} onRequestClose={close} style={customStyles}>
      <div className="px-3 lg:px-0">
        <div
          onClick={close}
          className="bg-white py-20px px-30px lg:p-40px  flex flex-col gap-6 lg:gap-5 rounded-4px shadow-light items-center"
        >
          <Title className="text-28px lg:text-32px font-roboto leading-36px text-brandBlue">
            Your password has been updated successfully!{" "}
          </Title>
          <Subtitle className="max-w-[400px] text-center">
            We have updated your password. Please log in with your new password.
          </Subtitle>
          <Link href="/crm/login" className="w-full">
            <Button
              onClick={close}
              className="text-brandBlue bg-white border border-brandBlue"
            >
              Okay
            </Button>
          </Link>
        </div>
      </div>
    </ReactModal>
  );
}

export default MessageModal;
