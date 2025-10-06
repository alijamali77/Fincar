import separateNumber from "@/src/func/separateNumber";
import Td from "./Td";
import { handlePay } from "@/src/func/handlePay";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faTimeline, faTimes } from "@fortawesome/free-solid-svg-icons";

function Tr({data,height}) {
  return (
    <tr
      className={`border-b-2 border-brandBlue-100 `}
      style={{ height: `${height}px` }}
    >
      <Td>{data?.is_new ? "New" : "Used"}</Td>
      <Td>${handlePay("week", data?.you_pay)}</Td>
      <Td>${separateNumber(data?.you_save)}</Td>
      <Td>
        {" "}
        {data?.is_ev ? (
          <span className="flex items-center gap-1">
            <FontAwesomeIcon icon={faCheck} className="text-[12px]" /> Yes
          </span>
        ) : (
          <span className="flex items-center gap-1">
            <FontAwesomeIcon icon={faTimes} className="text-[12px]" /> no
          </span>
        )}
      </Td>
      <Td>{separateNumber(data?.avg_km)} KM</Td>
      <Td>${separateNumber(data?.salary)}</Td>
      <Td>{data?.term_of_lease} years</Td>
      <Td>{data?.employer}</Td>
      <Td>{data?.employer_type}</Td>
      <Td>{data?.length_employment} years</Td>
      <Td>${separateNumber(data?.fuel_cost)}</Td>
      <Td>${separateNumber(data?.servicing_maintenance_cost)}</Td>
      <Td>${separateNumber(data?.annual_tires_cost)}</Td>
      <Td>${separateNumber(data?.comprehensive_insurance_cost)}</Td>
      <Td>${separateNumber(data?.roadside_assistance)}</Td>
      <Td>${separateNumber(data?.registration_ctp_cost)}</Td>
      <Td>%{separateNumber(data?.interest_rate)}</Td>
    </tr>
  );
}

export default Tr;
