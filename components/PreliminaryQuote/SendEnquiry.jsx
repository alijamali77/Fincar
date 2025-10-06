import { useState } from "react";
import Button from "../Common/Button";
import Message from "./Message/Message";
import ModalLoading from "../Common/ModalLoading";
import PlainImg from "../Common/PlainImg";

function SendEnquiry({
  handleSendEnquiry,
  handleUpdateButton,
  sendEnquiry,
  comment,
  handleComment,
  setSendEnquiry,
  isToken,
  isLodge,
  isPreliminaryPage
}) {
  const [openModal, setOpenModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="lg:pb-60px">
      {!sendEnquiry && (
        <div className="flex flex-col md:flex-row shadow-Elevation rounded-8px ">
          <PlainImg
            src="/img/SendEnquiry/SendEnquiry.png"
            className=" rounded-tl-8px rounded-bl-8px  hidden md:block flex-1"
            alt="FinCar/novated-lease"
          />
          <PlainImg
            src="/img/SendEnquiry/SendEnquiryMobile.png"
            className=" rounded-t-8px h-[257px] sm:h-[350px] block md:hidden"
            alt="FinCar/novated-lease"
          />
          <div className="p-20px gap-20px lg:p-30px flex flex-col lg:gap-30px items-center justify-center w-full">
            <div className="flex flex-col gap-10px">
              <h4 className="text-center text-brandBlue text-28px font-semibold leading-36px ">
                Ready to start your novated lease?
              </h4>
              <p className="text-center text-brandBlack-500 text-16px leading-24px font-semibold tracking-0.15">
                Come and chat with one of our friendly FinCar Car Finance
                Specialist!
              </p>
            </div>
            <input
              noPlaceholder={true}
              value={comment}
              onChange={handleComment}
              placeholder={"Any comments? (optional)"}
              className="px-4 py-10px border border-brandBlue placeholder:text-brandZinc-500 placeholder:text-15px rounded-4px focus:outline-none w-full text-brandBlack text-16px font-normal"
            />
            <Button
              className="bg-brandYellow shadow-brandYellow hover:bg-brandYellow-600 hover:shadow-brandButton active:shadow-none text-white "
              onClick={() => handleSendEnquiry(setOpenModal, setIsLoading)}
            >
              {isPreliminaryPage && !isToken && !isLodge ? "Send Enquiry And Lodge Enquiry" : "Send Enquiry"}
            </Button>
          </div>
        </div>
      )}
      {sendEnquiry && (
        <div className="flex flex-col lg:flex-row shadow-Elevation rounded-8px">
          <PlainImg
            src="/img/SendEnquiry/SendEnquiry.png"
            className=" rounded-tl-8px rounded-bl-8px  hidden lg:block"
          />
          <PlainImg
            src="/img/SendEnquiry/SendEnquiryMobile.png"
            className=" rounded-t-8px h-[257px] block lg:hidden"
          />
          <div className="p-30px flex flex-col gap-30px items-center justify-center w-full">
            <div className="flex flex-col gap-10px">
              <h4 className="text-center text-brandBlue text-28px font-semibold leading-36px ">
                You have a successfully enquired about this quote
              </h4>
              <p className="text-center text-brandBlack-500 text-16px leading-24px font-normal tracking-0.5">
                Our team is reviewing your enquiry and will get in touch with
                you shortly.
              </p>
            </div>
            <div>
              <p className="text-brandBlack-500 text-center text-16px leading-24px font-normal tracking-0.5">
                Meanwhile, you can keep updating your quote. Don’t worry, the
                team will see the exact updates you make.
              </p>
            </div>
            <Button
              className="bg-brandYellow shadow-brandYellow hover:bg-brandYellow-600 hover:shadow-brandButton active:shadow-none text-white"
              onClick={() => handleUpdateButton(setOpenModal, setIsLoading)}
            >
              Update my quote
            </Button>
          </div>
        </div>
      )}
      <Message
        open={openModal}
        close={() => setOpenModal(false)}
        setSendEnquiry={setSendEnquiry}
      />
      <ModalLoading open={isLoading} close={isLoading} />
    </div>
  );
}

export default SendEnquiry;
