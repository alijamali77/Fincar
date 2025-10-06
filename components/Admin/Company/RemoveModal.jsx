import Subtitle from "@/components/Common/Typography/Subtitle";
import Modal from "react-modal";
import Title2 from "@/components/Common/Typography/Title2";
import Image from "@/components/Common/NextImage";
import Text4 from "@/components/Common/Typography/Text4";
import Button from "@/components/Common/Button";
import styled from "@emotion/styled";
import Text2 from "@/components/Common/Typography/Text2";
import Text3 from "@/components/Common/Typography/Text3";
import useCompanies from "@/src/hooks/useCompanies";
import { useQueryClient } from "react-query";
import { useState } from "react";
import PlainImg from "@/components/Common/PlainImg";
import ModalLoading from "@/components/Common/ModalLoading";
import LogoImage from "@/components/Common/LogoImage";

const Div = styled.div`
  background-size: cover;
  background-position: center;
  width:200px;
  position: relative;
  overflow: hidden;
  aspect-ratio: ${props => props.aspectRatio};
`;

const customStyles = {
  content: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    padding: "0",
    height: "100%",
    margin: "0 auto",
    padding: "0 20px",
    backgroundColor: "transparent",
    borderWidth: "0",
    inset: "0",
  },
};

function RemoveModal({ open, close, id,company,setRefetch }) {

  const queryClient = useQueryClient();
  const mutation = useCompanies("remove",id);


  const handleRemove = () => {
    mutation.mutate("",{
      onSuccess: data => {

        if (!data?.data?.meta?.error) {

          queryClient.invalidateQueries({ queryKey: ["list-companies"] });

          setRefetch(true)

          close();

        } else {

          console.log("error is:",data?.data?.meta?.msg)

        }
      },
      onError : error => {
        console.log("error is:",error)
      }
    })
  }
  return (
    <Modal isOpen={open} onRequestClose={close} style={customStyles}>
      <div className="bg-white p-30px rounded-8px shadow-light border max-w-[760px] h-auto flex flex-col gap-20px w-full">
        <div className="flex flex-col gap-4">
          <Title2 className="text-brandBlue"> Remove Company</Title2>
          <Subtitle className="text-brandZinc-500 text-center">
            Are you sure to remove this Company?
          </Subtitle>
        </div>
        <div className="flex justify-center mb-5">
          <div className=" w-fit">
            <div className=" flex flex-row gap-5 items-center justify-center py-2 px-3  box-border">
              <div className="flex flex-col items-center gap-4 min-w-[300px]">
                <div className="w-[200px]  flex items-center justify-center">
                  <LogoImage
                    alt={`${company?.name}-logo`}
                    src={company?.logo}
                    className="rounded-4px w-full"
                  />
                </div>
                <Text3 className="text-brandBlack-50 text-center">
                  {company?.name}
                </Text3>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-4  flex-col lg:flex-row">
          <Button
            className="text-white bg-brandYellow  lg:order-2"
            type="submit"
            onClick={handleRemove}
          >
            Yes, Remove
          </Button>
          <Button
            className="text-brandBlue bg-white border border-brandBlue  lg:order-1"
            onClick={close}
          >
            No, Cancel
          </Button>
        </div>
        <ModalLoading open={mutation?.isLoading} close={mutation?.isLoading}/>
      </div>
    </Modal>
  );
}

export default RemoveModal;
