import { useEffect, useState } from "react";
import Selectives from "../../Form/Selective/Selective";
import { handlePay, handleSave } from "@/src/func/handlePay";

function Spend({ data }) {
  const [optionPay, setOptionPay] = useState("Per week");
  const [optionSave, setOptionSave] = useState("Per year");

  // function formatDecimal(number) {
  //   let parts = number.toString().split(".");
  //   if (parts.length < 2) {
  //     return number;
  //   }
  //   let decimalPart = parts[1];
  //   let formattedDecimal = "";
  //   for (let i = 0; i < decimalPart.length; i++) {
  //     if (i > 0 && i % 3 === 0) {
  //       formattedDecimal += ",";
  //     }
  //     formattedDecimal += decimalPart[i];
  //   }
  //   return parts[0] + "." + formattedDecimal;
  // }

  // const handlePay = (optionPay, pay) => {
  //   if (pay) {
  //     let value;
  //     switch (optionPay) {
  //       case "month":
  //         value = (pay * 26) / 12;
  //         break;
  //       case "week":
  //         value = (pay * 26) / 52;
  //         break;
  //       case "year":
  //         value = pay * 26;
  //         break;
  //       default:
  //         value = pay;
  //         break;
  //     }

  //     if (value != Math.floor(value)) {
  //       let parts = Number(value).toFixed(2).toString().split(".");
  //       parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  //       return parts.join(".");
  //     } else {
  //       return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  //     }
  //   }
  // };
  // const handleSave = (optionSave, save) => {
  //   if (save) {
  //     let value;
  //     switch (optionSave) {
  //       case "overLife":
  //         value = data.term_of_lease ? save * data.term_of_lease : save * 5;
  //         break;
  //       default:
  //         value = save;
  //         break;
  //     }

  //     if (value != Math.floor(value)) {
  //       let parts = Number(value).toFixed(2).toString().split(".");
  //       parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  //       return parts.join(".");
  //     } else {
  //       return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  //     }
  //   }
  // };

  return (
    <div className="flex flex-col w-full gap-30px">
      <div className="flex flex-col w-full gap-20px items-center sm:flex-row lg:gap-0">
        <span className="text-22px    font-semibold leading-28px text-brandZinc-500 lg:mr-30px whitespace-nowrap">
          You pay
        </span>
        <h3 className="flex-grow text-brandBlue text-45px leading-52px font-semibold text-center  lg:text-left lg:mr-30px">
          ${handlePay(optionPay, data?.you_pay)}
        </h3>
        <div className="w-full max-w-[220px]">
          <Selectives
            placeholder="You pay"
            setOptionPay={setOptionPay}
            value={optionPay}
            handleValue={setOptionPay}
            novatedLeaseQuote
          />
        </div>
      </div>
      <div className="flex flex-col  gap-20px items-center sm:flex-row lg:gap-0">
        <span className="text-22px   font-semibold leading-28px text-brandZinc-500 lg:mr-30px flex items-center whitespace-nowrap">
          You save
        </span>
        <h3 className="flex-grow text-brandBlue text-45px leading-52px font-semibold text-center lg:text-left lg:mr-30px">
          ${handleSave(optionSave, data?.you_save, data?.term_of_lease)}
        </h3>
        <div className="w-full max-w-[220px]">
          <Selectives
            placeholder="You save"
           value={optionSave}
           handleValue={setOptionSave}
            term_of_lease={data?.term_of_lease}
            novatedLeaseQuote
          />
        </div>
      </div>
    </div>
  );
}

export default Spend;
