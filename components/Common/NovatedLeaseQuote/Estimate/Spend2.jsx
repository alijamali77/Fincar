import separateNumber from "@/src/func/separateNumber";

function Spend2({ data }) {
  return (
    <div className="flex flex-col w-full gap-30px">
      <div className="flex flex-col w-full gap-20px items-center sm:flex-row lg:gap-0">
        <span className="font-semibold leading-28px text-brandZinc-500 lg:mr-30px ">
          You save
        </span>
        <h3 className="flex-grow text-black text-45px leading-52px font-semibold text-center  ">
        ${separateNumber(data?.you_pay)}
        </h3>
        <span className="text-16px font-semibold text-brandBlack tracking-0.15 ">
          Per fortnight
        </span>
      </div>
      <div className="flex  items-center  gap-0">
        <span className="font-semibold leading-28px text-brandZinc-500 mr-30px flex items-center">
          You save
        </span>
        <h3 className="flex-grow text-black text-45px leading-52px font-semibold text-center ">
        ${separateNumber(data?.you_save)}
        </h3>
        <span className="text-16px font-semibold text-brandBlack tracking-0.15 ">
          over 5 years of lease
        </span>
      </div>
    </div>
  );
}

export default Spend2;
