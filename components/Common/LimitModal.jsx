import Modal from "react-modal";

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

function LimitModal({ close, open ,errorMessage}) {
  let subtitle;


  const handleCreate = () => {

    close();
  
  };

  return (
    <div className="">
      <Modal isOpen={open} onRequestClose={close} style={customStyles}>
        <div
          ref={(_subtitle) => (subtitle = _subtitle)}
          className="  z-40 px-20px py-30px shadow-light mx-10   w-full  max-w-760px h-fit flex flex-col items-center font-roboto bg-brandWhite rounded-8px gap-30px"
        >
          <div className="flex flex-col gap-10px">
            <h2 className="text-brandBlue text-28px font-semibold text-center leading-36px lg:text-32px lg:leading-40px ">
                {errorMessage || 'You have reached the limit'}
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

export default LimitModal;
