import Text2 from "@/components/Common/Typography/Text2";
import Text5 from "@/components/Common/Typography/Text5";
import Button from "@/components/Common/Button";
import Text1 from "@/components/Common/Typography/Text1";
import Link from "next/link";
import styled from "@emotion/styled";
import CarImage from "@/components/Common/CarImage";
import { handlePay, handleSave } from "@/src/func/handlePay";
import { useQueryClient } from "react-query";
import useDeleteQuote from "@/src/hooks/useDeleteQuote";
import ModalLoading from "@/components/Common/ModalLoading";
import PlainImg from "@/components/Common/PlainImg";
import NextImage from "@/components/Common/NextImage";
import AddModal from "./AddModal";
import { useState } from "react";
import EditModal from "./EditModal";
import RemoveModal from "./RemoveModal";
import LogoImage from "@/components/Common/LogoImage";

const Div = styled.div`
  background-size: cover;
  background-position: center;
  width: 100%;
  max-width: 260px;
  position: relative;
  overflow: hidden;
  aspect-ratio: 1.8;
`;

function CompanyCard({ company , setRefetch , key }) {
  const deleteQuote = useDeleteQuote(company.id);
  const queryClient = useQueryClient();
  const [edit, setEdit] = useState(false);

  const [remove, setRemove] = useState(false);
  const [id, setId] = useState();

  const handleedit = (id) => {
    setEdit(true);
    setId(id);
  };

  const handleRemove = (id) => {
    setId(id);
    setRemove(true);
  };

  return (
    <div className="p-20px rounded-4px shadow-Elevation border border-gray-200" key={key}>
      <div className="flex flex-col lg:flex-row gap-30px items-center justify-center">
        <div className=" w-full lg:w-1/4">
          <LogoImage src={company?.logo} alt={`${company?.logo}-logo`} />
        </div>
        <div className="flex flex-col flex-1 gap-3 w-full">
          <div className="flex flex-col lg:flex-row justify-between gap-5 w-full mb-2">
            <Text2 className="text-brandBlack">{company.name}</Text2>
          </div>
          <div className="flex gap-4  flex-col lg:flex-row">
            <Button
              className="text-white bg-brandBlue "
              onClick={() => handleedit(company?.id)}
            >
              Edit Company
            </Button>
            <Button
              className="text-white bg-brandBlue  order-1"
              onClick={() => handleRemove(company?.id)}
            >
              Delete Company
            </Button>
          </div>
        </div>
      </div>
      <EditModal
        open={edit}
        close={() => setEdit(false)}
        id={id}
        company={company}
        setRefetch = {setRefetch}
      />

      <RemoveModal
        open={remove}
        close={() => setRemove(false)}
        id={id}
        company={company}
        setRefetch = {setRefetch}
      />
      <ModalLoading
        open={deleteQuote.isLoading || queryClient.isLoading}
        close={deleteQuote.isLoading || queryClient.isLoading}
        setRefetch = {setRefetch}
      />
    </div>
  );
}

export default CompanyCard;
