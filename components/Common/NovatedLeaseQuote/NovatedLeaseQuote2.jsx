import CarImages from "@/components/Common/NovatedLeaseQuote/CarImages";
import Image from "@/components/Common/NextImage";
import Estimate2 from "./Estimate2";
import separateNumber from "@/src/func/separateNumber";
import PlainImg from "../PlainImg";

function NovatedLeasequote2({ data }) {
  return (
    <div className="">
      <div className=" ">
        <div className="flex gap-[24px]">
          <div className="flex flex-col items-center justify-between w-2/5 gap-[10px]">
            <PlainImg
              src={
                data?.make_model_variant_image
                  ? data?.make_model_variant_image
                  : ""
              }
              className="w-[300px]  rounded-8px"
              alt={
                data?.make_model_variant_name
                  ? `novated-lease/${data?.make_model_variant_name}`
                  : "FinCar/novated-lease"
              }
              priority="true"
            />
            {/* <Image
              src={
                data?.make_model_variant_image
                  ? data?.make_model_variant_image
                  : ""
              }
              className="w-[258px] rounded-8px"
              width="300"
              height="300"
              loading="eager"
            /> */}
            <div className="flex flex-col gap-2">
              <h4 className="font-semibold  text-black text-28px leading-36px text-center">
                {data?.make_model_variant_name}
              </h4>
              {data?.msrp && (
                <p className="text-center text-20px font-medium text-brandGray-200 uppercase">
                  ${separateNumber(data.msrp)} RRP
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-10px w-[650px]">
            <Estimate2 data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default NovatedLeasequote2;
