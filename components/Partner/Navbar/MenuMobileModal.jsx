import Modal from "react-modal";
import { useState } from "react";
import MenueMobile from "./MenueMobileModal/MenueMobile";

function MenueMobileModal({ close, open, setLogState }) {
  const customStyles = {
    content: {
      display: "flex",
      alignItems: "center",
      width: "fit-content",
      padding: "0",
      margin: "0",
      height: "fit-content",
      margin: "0 auto",
      backgroundColor: "transparent",
      borderWidth: "0",
    },
  };
  let subtitle;

  const [showLogout, setShowLogout] = useState(false);

  const handleShowLogout = () => {
    setShowLogout(true);
  };

  return (
    <div className="">
      <Modal isOpen={open} onRequestClose={close} style={customStyles}>
        <MenueMobile
          close={close}
          open={open}
          setLogState={setLogState}
          handleShowLogout={handleShowLogout}
          showLogout={showLogout}
          setShowLogout={setShowLogout}
        />
      </Modal>
    </div>
  );
}

export default MenueMobileModal;
