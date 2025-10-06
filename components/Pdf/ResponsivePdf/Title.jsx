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
  }, []);
  return (
    <div className={`${className} flex justify-between`}>
      {/* <img src="/img/Logo/Logo.jpg" className="w-[335px]"/> */}
      <PlainImg src="/img/Logo/Logo.jpg" className="w-[22vw] h-[6vw]" />
      <div className="flex flex-col gap-[2vw]">
        <h1 className="text-[2.1vw] h-[2vw] flex items-center leading-40px text-brandZinc-300 font-semibold  ">
          Export Preliminary Quote
        </h1>
        <p className="text-[1.6vw] font-semibold text-brandGray  h-[2vw] flex items-center">
          Export date {date}
        </p>
      </div>
    </div>
  );
}

export default Title;
