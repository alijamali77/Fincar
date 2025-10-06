import separateNumber from "@/src/func/separateNumber";
import CarImages from "./CarImages";
import Estimate from "./Estimate";
import Title from "./Title";
import TitleAdminEnquiry from "./TitleAdminEnquiry";
import CarImage from "../CarImage";

function NovatedLeaseQuote({
  data,
  isPreliminaryquote,
  isEnquiryAdmin,
  msrp,
  handleScroll,
  tab,
  ViewQuote,
  setOpenLodgeModal,
  isPreliminaryPage,
  handleSendEnquiry,
  comment,
  setSendEnquiry,
  handleComment,
  showEnquireButton = true
}) {
  return (
    <div className="bg-brandWhite">
      <div
        className={`${
          isEnquiryAdmin || ViewQuote ? "" : "pt-60px  lg:pt-60px lg:pb-20px"
        }`}
      >
        {isEnquiryAdmin ? (
          <TitleAdminEnquiry data={data} />
        ) : (
          <Title
            className="text-center mb-30px lg:mb-48px"
            ViewQuote={ViewQuote}
          />
        )}

        <div className="flex flex-col gap-30px lg:flex-row">
          <div className="flex flex-col items-center justify-center gap-30px lg:gap-20px lg:w-1/2">
            <CarImage
              src={data?.make_model_variant_image}
              alt={
                data?.make_model_variant_name || data?.auto_variant_name
                  ? `novated-lease/${
                      data?.make_model_variant_name || data?.auto_variant_name
                    }`
                  : "FinCar/novated-lease"
              }
              className="w-full max-w-[450px] lg:max-w-full"
              priority="true"
            />
            <div className="flex flex-col gap-2">
              <h4 className="text-22px font-semibold leading-28px text-black lg:text-28px lg:leading-36px text-center">
                {data?.make_model_variant_name || data?.auto_variant_name}
              </h4>
              {data?.msrp && (
                <p className="text-center text-20px font-medium text-brandGray-200 uppercase">
                  ${separateNumber(data.msrp)} RRP
                </p>
              )}
            </div>
          </div>
          <div className="lg:w-2/3">
            <Estimate
              data={data}
              isPreliminaryquote={isPreliminaryquote}
              isEnquiryAdmin={isEnquiryAdmin}
              handleScroll={handleScroll}
              tab={tab}
              ViewQuote={ViewQuote}
              setOpenLodgeModal={setOpenLodgeModal}
              isPreliminaryPage={isPreliminaryPage}
              handleSendEnquiry={handleSendEnquiry}
              comment={comment}
              setSendEnquiry={setSendEnquiry}
              handleComment={handleComment}
              showEnquireButton={showEnquireButton}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default NovatedLeaseQuote;
