import separateNumber from "@/src/func/separateNumber";
import SaveMoney from "./FinCarNovatedLeaseQuote/SaveMoney";
import Title from "./FinCarNovatedLeaseQuote/Title";
import Using from "./FinCarNovatedLeaseQuote/Using";

function FinCarNovatedLeaseQuote({
  usingCash,
  usingCar,
  usingFincarLife,
  usingFincarSave,
  term_of_lease,
}) {
  // const separateNumber = (num) => {
  //   if (num) {
  //     return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  //   }
  //   return num;
  // };
  return (
    <div className="py-30px  lg:pb-60px lg:px-0">
      <Title className="text-center mb-30px" />
      <div className="grid grid-cols-1  gric-rows-3  lg:grid-cols-2 lg:grid-rows-1 max-w-5xl  mx-auto">
        {/*<div className="flex flex-col items-center justify-around w-full lg:flex-row ">*/}
        {/*  <Using textUsing="Using CASH (upfront payment)" className="">*/}
        {/*    <div className="flex flex-col gap-2">*/}
        {/*      Total cost over {term_of_lease || "5"} years:{" "}*/}
        {/*      <span className="text-[2{term_of_lease}px]">*/}
        {/*        ${separateNumber(usingCash)}*/}
        {/*      </span>*/}
        {/*    </div>*/}
        {/*  </Using>*/}
        {/*  <div className="border-t border-brandBlue-{term_of_lease}0 w-170px my-20px lg:border-r lg:h-full lg:w-1px lg:my-0"></div>*/}
        {/*</div>*/}
        <div className="flex flex-col justify-around items-center w-full lg:flex-row ">
          <Using textUsing="Using Car Loan" className="">
            <div className="flex flex-col gap-2">
              Total cost over {term_of_lease || "5"} years:{" "}
              <span className="text-[35px]">
                ${separateNumber(usingCar)}
              </span>
            </div>
          </Using>
          <div
              className="border-t border-brandBlue-{term_of_lease}0 w-170px my-20px  lg:border-r  lg:h-full lg:w-1px  lg:my-0 "></div>
        </div>
        <div className=" lg:pl-10px lg:pt-0 flex flex-col gap-20px">
          <Using textUsing="Using FinCar Novated Leasing:">
            <div className="flex flex-col gap-2">
              Total cost over {term_of_lease || "5"} years:{" "}
              <span className="text-[35px]">
                ${separateNumber(usingFincarLife)}
              </span>
            </div>
          </Using>
          <SaveMoney>
            You save{" "}
            <span className="text-brandYellow-600 text-[28px]">
              ${separateNumber(usingFincarSave)}{" "}
            </span>{" "}
            more
          </SaveMoney>
        </div>
      </div>
    </div>
  );
}

export default FinCarNovatedLeaseQuote;
