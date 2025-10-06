import PlainImg from "@/components/Common/PlainImg";
import { useEffect, useState } from "react";

function Title({ className }) {
  const [date, setDate] = useState("");
  useEffect(() => {
    let date = new Date();
    let Day = date.getDate();
    let Month = date.getMonth();
    let Year = date.getFullYear();
    setDate(`${Day}/${Month + 1}/${Year}`);
  });
  return (
    <div className={`${className} flex justify-between`}>
      <PlainImg src="/img/Logo/Logo.jpg" className="w-[335px]" />
      <div className="flex flex-col gap-14px">
        <h1 className="text-32px leading-40px text-brandZinc-300 font-semibold  ">
          Export Preliminary Quote
        </h1>
        <p className="text-24px font-semibold text-brandGray ">
          Export date {date}
        </p>
      </div>
    </div>
  );
}

export default Title;
