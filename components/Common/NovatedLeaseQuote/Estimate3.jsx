import { useEffect, useState } from "react";
import Spend3 from "./Estimate/Spend3";
import ImageFBT from "./ImageFBT";

function Estimate3({ data }) {
  return (
    <>
      <div className="flex flex-col gap-[1vw] relative">
        <div className="bg-brandGray-50 rounded-[0.5vw] p-[1.8vw] flex flex-col gap-[1.8vw] w-full ">
          <Spend3 data={data} />
          <div className="w-full">
            <p className="text-[1vw] h-[2vw] flex items-center justify-center font-normal text-brandZinc-500 leading-16px text-center">
              Estimate includes finance, insurance, fuel and running costs.
            </p>
          </div>
        </div>
        <ImageFBT
          is_fbt={data?.is_fbt}
          className="w-[15vw] absolute bottom-[-1.8vw] right-[-2.5vw]"
        />
      </div>
    </>
  );
}

export default Estimate3;
