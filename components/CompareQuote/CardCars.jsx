import Image from "@/components/Common/NextImage";
import Text4 from "../Common/Typography/Text4";
import Text5 from "../Common/Typography/Text5";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSyncAlt, faTrash } from "@fortawesome/free-solid-svg-icons";
import separateNumber from "@/src/func/separateNumber";
import Text6 from "../Common/Typography/Text6";
import { handlePay, handleSave } from "@/src/func/handlePay";
import Text4Bold from "../Common/Typography/Text4Bold";
import styled from "@emotion/styled";
import CarImage from "../Common/CarImage";

const Div = styled.div`
  background-size: cover;
  background-position: center;
  width: 80px;
  position: relative;
  overflow: hidden;
  aspect-ratio: 1.8;
`;

function CardCars({ data, remove, isQuote2, id, setIdCompare, change }) {
  return (
    <div className="border border-gray-200 " id={id}>
      <div className=" flex flex-col gap-2 items-center justify-center py-2 px-3 w-[150px] lg:w-[180px] box-border">
        <div className="flex flex-col items-center gap-2 w-full ">
            <CarImage
              style={{ objectFit: "cover", objectPosition: "center" }}
              fill
              src={data?.make_model_variant_image}
              className="rounded-4px w-full max-w-[100px] lg:max-w-[150px]"
            />

          <Text4 className="text-brandBlack-50 text-center">
            {data?.make_model_variant_name}
          </Text4>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Text5 className="text-brandZinc-300 text-center">
            You pay (per month)
          </Text5>
          <Text4 className="text-brandBlue font-semibold text-center">
            ${handlePay("month", data?.you_pay)}
          </Text4>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Text5 className="text-brandZinc-300 text-center">
            You save (in {data?.term_of_lease} years )
          </Text5>
          <Text4 className="text-brandBlue font-semibold text-center">
            ${handleSave("overLife", data?.you_save, data?.term_of_lease)}
          </Text4>
        </div>
        {isQuote2 ? (
          <>
            <div
              className="text-brandRed-100 flex gap-2 items-center cursor-pointer"
              onClick={remove}
            >
              <FontAwesomeIcon
                icon={faTrash}
                className="text-14px font-extrabold"
              />
              <Text4Bold className="font-extrabold ">Remove</Text4Bold>
            </div>
            <div
              className="text-brandBrown flex gap-2 items-center cursor-pointer"
              onClick={change}
            >
              <FontAwesomeIcon
                icon={faSyncAlt}
                className="text-14px font-extrabold"
              />
              <Text4Bold className="font-extrabold">Change</Text4Bold>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

export default CardCars;
