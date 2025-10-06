import Title from "./CreateAccount/Title";
import Button from "./CreateAccount/CreateAccountButton";
import styles from "./CreateAccount/CreateAccount.module.css";
import CreateAccountModal from "./CreateAccount/CreateAccountModal";
import SavedMassageModal from "../Common/Navbar/SavedMassageModal";
import { useEffect, useState } from "react";
import CreateLodgeModal from "./CreateAccount/CreateLodgeModal";
import { useRouter } from "next/router";

function CreateAccount() {
  const [modalIsOpen, setIsOpen] = useState(false);
  const [openLodgeModal, setOpenLodgeModal] = useState(false);
  const [isPartner, setIsPartner] = useState();
  const router = useRouter();

  function openModal() {
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }

  const showLodgeModal = () => setOpenLodgeModal(true);
  const closeLodgeModal = () => setOpenLodgeModal(false);
  const handleCustomize = () => {
    router.push("/novated-lease-calculator/preliminary-quote");
  };
  useEffect(() => {
    const partner_data = localStorage.getItem("partner_data");
    if (partner_data !== null) {
      setIsPartner(true);
    }
  }, []);

  return (
    <div className="">
      <div
        className={` flex justify-center items-center flex-col  w-full rounded-8px mb-60px mt-30px lg:mt-0    container ${styles.backgroundImage}`}
        style={{
          backgroundImage: `url('${process.env.NEXT_PUBLIC_BASE_PATH}/img/Background/CreateAccountDesktop.png')`,
        }}
      >
        <div className="flex flex-col justify-center items-center  py-30px  ">
          <Title className="mb-38px" isPartner={isPartner} />
          {/* {!isPartner ? (
            <div className="flex w-full">
              <Button
                className="w-full flex justify-center capitalize"
                onClick={openModal}
                text="create account"
              />
              <span className="text-white text-center flex items-center justify-center">
                or
              </span>
              <Button
                className="w-full flex justify-center capitalize"
                onClick={showLodgeModal}
                text="lodge enquiry"
              />
            </div>
          ) : (
            <Button
              className="w-full flex justify-center capitalize"
              onClick={handleCustomize}
              text="Customize"
            />
          )} */}
          <Button
            className="w-full flex justify-center capitalize"
            onClick={handleCustomize}
            text="Customize"
          />
        </div>
        <CreateAccountModal open={modalIsOpen} closeModal={closeModal} />
        <CreateLodgeModal open={openLodgeModal} closeModal={closeLodgeModal} />
      </div>
    </div>
  );
}

export default CreateAccount;
