import Modal from "react-modal";
import Button from "../Common/Button";
import Title2 from "../Common/Typography/Title2";
import { useState } from "react";
import Selective from "../Common/Form/Selective/Selective";

const customStyles = {
  content: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    padding: "0",
    height: "100%",
    margin: "0 auto",
    padding: "0 20px",
    backgroundColor: "transparent",
    borderWidth: "0",
    inset: "0",
  },
};

function ChooseModal({ open, close, listCars, setId, carId }) {
  const [idCar, setIdCar] = useState();

  const [carName, setCarName] = useState();

  const selectQuote = () => {
    if (idCar !== carId) {
      setId(idCar);

      close();
    } else {
      close();
    }
    setCarName(null);
    setIdCar(null);
  };
  return (
    <Modal isOpen={open} onRequestClose={close} style={customStyles}>
      <div className="bg-white p-30px rounded-8px shadow-light border max-w-[760px] h-auto flex flex-col gap-30px w-full">
        <Title2 className="text-brandBlue"> Choose Quote to compare</Title2>
        <Selective
          placeholder="Quote"
          values={listCars}
          value={carName}
          handleValue={(name, id) => {
            setIdCar(id), setCarName(name);
          }}
          novatedLeaseQuote
        />
        <div className="flex gap-4  flex-col lg:flex-row">
          <Button
            className="text-white bg-brandBlue lg:order-2"
            type="submit"
            onClick={selectQuote}
          >
            Select Quote
          </Button>
          <Button
            className="text-brandBlue bg-white border border-brandBlue lg:order-1"
            onClick={close}
          >
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default ChooseModal;
