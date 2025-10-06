import Image from "@/components/Common/NextImage";
import styled from "@emotion/styled";
import Estimate3 from "./Estimate3";
import separateNumber from "@/src/func/separateNumber";
import CarImage from "../CarImage";

const Div = styled.div`
  background-size: cover;
  background-position: center;
  width: 19vw;
  position: relative;
  overflow: hidden;
  aspect-ratio: 1.8;
`;

function NovatedLeaseQuote3({ data }) {
  return (
    <div className="">
      <div className=" ">
        <div className="flex gap-[1.7vw]">
          <div className="flex flex-col items-center  w-2/5 gap-[1vw]">
            <div className="w-[19vw]">
              <CarImage
                className="w-full"
                src={
                  data?.make_model_variant_image
                    ? data?.make_model_variant_image
                    : ""
                }
                priority="true"
              />
            </div>
            <div className="flex flex-col gap-[0.5vw]">
              <h4 className="font-semibold  flex items-center text-black text-[1.8vw] leading-[2.3vw] text-center">
                {data?.make_model_variant_name}
              </h4>
              {data?.msrp && (
                <p className="text-center text-[1vw] leading-[2vw] font-medium text-brandGray-200 uppercase">
                  ${separateNumber(data.msrp)} RRP
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-10px w-3/5">
            <Estimate3 data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default NovatedLeaseQuote3;
