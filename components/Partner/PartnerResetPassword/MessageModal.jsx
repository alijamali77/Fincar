import ReactModal from "react-modal";
import Title from "../../Common/Typography/Title";
import Subtitle from "../../Common/Typography/Subtitle";
import Button from "../../Common/Button";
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
  },
};

function MessageModal({ open, close }) {
  const router = useRouter();

  const handleOkay = () => {
    close();
    router.push("/partner/login");
  };

  return (
    <ReactModal isOpen={open} onRequestClose={handleOkay} style={customStyles}>
      <div className="px-3 lg:px-0">
        <div
          onClick={handleOkay}
          className="bg-white py-20px px-30px lg:p-40px flex flex-col gap-6 lg:gap-5 rounded-4px shadow-light items-center"
        >
          <Title className="text-28px lg:text-32px font-roboto leading-36px text-brandBlue">
            Your password has been updated successfully!
          </Title>
          <Subtitle className="max-w-[400px] text-center">
            We have updated your password. Please log in with your new password.
          </Subtitle>
          <Button
            onClick={handleOkay}
            className="text-brandBlue bg-white border border-brandBlue"
          >
            Okay
          </Button>
        </div>
      </div>
    </ReactModal>
  );
}

export default MessageModal;
