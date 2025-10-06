import separateNumber from "@/src/func/separateNumber";

function Spend3({ data }) {
  return (
    <>
      <div className="flex flex-col w-full gap-[4vw]">
        <div className="flex  w-full  items-center  ">
          <span className="font-semibold text-[1.4vw]  text-brandZinc-500 lg:mr-[1.7vw] ">
            You pay
          </span>
          <h3 className="flex flex-grow h-[2vw] items-center justify-center text-black text-[3vw]  font-semibold text-center  ">
            ${separateNumber(data?.you_pay)}
          </h3>
          <span className="text-[1.1vw] font-semibold text-brandBlack tracking-0.15 ">
            Per fortnight
          </span>
        </div>
        <div className="flex  w-full  items-center ">
          <span className="font-semibold text-[1.4vw] text-brandZinc-500 flex items-center">
            You save
          </span>
          <h3 className="flex-grow flex h-[2vw] items-center justify-center text-black text-[3vw]  font-semibold text-center ">
            ${separateNumber(data?.you_save)}
          </h3>
          <span className="text-[1.1vw] font-semibold text-brandBlack tracking-0.15 ">
            over {data?.term_of_lease} years of lease
          </span>
        </div>
      </div>
    </>
  );
}

export default Spend3;
