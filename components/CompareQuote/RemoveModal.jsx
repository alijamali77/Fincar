import Subtitle from "../Common/Typography/Subtitle";
import Modal from "react-modal";
import Title2 from "../Common/Typography/Title2";
import Image from "@/components/Common/NextImage";
import Text4 from "../Common/Typography/Text4";
import Text5 from "../Common/Typography/Text5";
import Text6 from "../Common/Typography/Text6";
import Button from "../Common/Button";
import { handlePay, handleSave } from "@/src/func/handlePay";
import styled from "@emotion/styled";

const Div = styled.div`
  background-size: cover;
  background-position: center;
  width: 80px;
  position: relative;
  overflow: hidden;
  aspect-ratio: 1.8;
`;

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

function RemoveModal({ open, close, quote, setQuote }) {
  const handleRomve = () => {
    close();
    setQuote(null);
  };
  return (
    <Modal isOpen={open} onRequestClose={close} style={customStyles}>
      <div className="bg-white p-30px rounded-8px shadow-light border max-w-[760px] h-auto flex flex-col gap-30px w-full">
        <div className="flex flex-col gap-4">
          <Title2 className="text-brandBlue"> Remove Quote</Title2>
          <Subtitle className="text-brandZinc-500 text-center">
            Are you sure to remove this quote?
          </Subtitle>
        </div>
        <div className="flex justify-center">
          <div className="border border-gray-200 w-fit">
            <div className=" flex flex-row gap-5 items-center justify-center py-2 px-3  box-border">
              <div className="flex flex-col items-center gap-2">
                <Div>
                  <Image
                    fill
                    style={{ objectFit: "cover", objectPosition: "center" }}
                    src={quote?.make_model_variant_image}
                    className="rounded-4px"
                  />
                </Div>
                <Text4 className="text-brandBlack-50 text-center">
                  {quote?.make_model_variant_name}
                </Text4>
              </div>
              <div className="flex flex-col lg:flex-row gap-5">
                <div className="flex flex-col items-center gap-2">
                  <Text5 className="text-brandZinc-300 text-center">
                    You pay (per month)
                  </Text5>
                  <Text6 className="text-brandBlue text-center font-semibold">
                    ${handlePay("month", quote?.you_pay)}
                  </Text6>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Text5 className="text-brandZinc-300 text-center">
                    You save (in {quote?.term_of_lease} years )
                  </Text5>
                  <Text6 className="text-brandBlue text-center font-semibold">
                    $
                    {handleSave(
                      "overLife",
                      quote?.you_save,
                      quote?.term_of_lease
                    )}
                  </Text6>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4  flex-col lg:flex-row">
          <Button
            className="text-white bg-brandYellow  lg:order-2"
            type="submit"
            onClick={handleRomve}
          >
            Yes, Remove
          </Button>
          <Button
            className="text-brandBlue bg-white border border-brandBlue  lg:order-1"
            onClick={close}
          >
            No, Cancel
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default RemoveModal;
