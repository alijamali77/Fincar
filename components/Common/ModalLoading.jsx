import Image from "@/components/Common/NextImage";
import Modal from "react-modal";
import PlainImg from "./PlainImg";

const customStyles = {
    content: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      height: "100%",
      margin: "0 auto",
      padding: "0 20px",
      backgroundColor: "transparent",
      borderWidth: "0",
      inset: "0",
    },
  };

function ModalLoading({open,close}) {
    return ( 
        <Modal ariaHideApp={false} isOpen={open} onRequestClose={()=>close} style={customStyles}>
            <PlainImg src="/img/Loading/Loading3.gif" width={100} height={100}  />
        </Modal>
     );
}

export default ModalLoading;