import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import PhoneIcon from "../../Icon/Phone";
import LoginModal from "./LoginModal";
import PlainImg from "../PlainImg";
import LogoImage from "../LogoImage";
import Text4Bold from "../Typography/Text4Bold";
import Text5 from "../Typography/Text5";
import ModalLoading from "../ModalLoading";
import useLandingCompany from "@/src/hooks/useLandingCompany";
import NextImage from "../NextImage";

function LogoutNavbar({ setLogState, dataCompany }) {
  const [modalIsOpen, setIsOpen] = useState(false);




  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);



  return (
    <div className="w-full font-roboto text-brandBlue bg-white">
      {/* Desktop Mode */}
      <div className="hidden lg:block">
        <div className="container py-20px flex justify-between">
          <div className="flex items-center justify-center gap-4">
            <Link href="/novated-lease-calculator/" className="">
              <NextImage
                src="/img/Logo/Logo.png"
                alt="FinCar/novated-lease"
                loading="eager"
                width="172"
                height="51"
                className={` ${dataCompany ? "w-[100px] h-[30px]" : "w-[172px] h-[51px]"}`}
                priority="true"
              />
            </Link>
            {dataCompany && (
              <div className="flex items-center gap-2">
                <Text4Bold className="text-brandBlack pt-6 lg:pt-[18px]">
                  In partnership with
                </Text4Bold>
                <div className="w-[100px]">
                  <LogoImage
                    src={dataCompany?.company_logo}
                    alt={`${dataCompany?.company_name}-logo`}
                    priority="true"
                  />
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center">
            {/* <button
              onClick={openModal}
              className="flex items-center justify-center font-roboto px-6 py-2.5 text-14px font-extrabold mr-30px border border-brandBlue rounded-4px"
            >
              Login/Register
            </button> */}
            <LoginModal
              open={modalIsOpen}
              close={closeModal}
            />
            <div className="mr-1">
              <PhoneIcon size="32px" />
            </div>
            <span className="font-semibold text-22px">
              <a href="tel:1300346227" className="cursor-pointer">
                Call 1300 346 227
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Mode */}
      
      <div className="block lg:hidden">
        <div
          className={`flex items-center justify-between  px-10px py-10px ${
            dataCompany ? "flex-col sm:flex-row gap-2" : "gap-[3px]"
          }`}
        >
          <div
            className={`flex gap-4 justify-between sm:justify-start ${
              dataCompany ? "w-full items-center sm:flex-1" : "hidden"
            }`}
          >
            <Link href="/novated-lease-calculator/" className="">
              <NextImage
                src="/img/Logo/Logo.png"
                alt="FinCar/novated-lease"
                width="102"
                height="31"
                priority="true"
              />
            </Link>
            {dataCompany && (
              <div className="flex items-center ml-2 gap-2">
                <Text5 className="text-brandBlack whitespace-nowrap pt-[18px]">In partnership with</Text5>
                <div className="w-[80px]">
                  <LogoImage
                    src={dataCompany?.company_logo}
                    alt={`${dataCompany?.company_name}-logo`}
                    priority="true"
                  />
                </div>
              </div>
            )}
          </div>
          <div
            className={`flex ${
              dataCompany ? "w-full sm:flex-1 justify-between sm:justify-end gap-4" : "flex-1  justify-between"
            }`}
          >
            <div
              className={`flex justify-between w-[20vw] max-w-[102px] ${
                dataCompany ? "hidden" : "items-center"
              }`}
            >
              <Link href="/novated-lease-calculator/" className="">
                <NextImage
                  src="/img/Logo/Logo.png"
                  alt="FinCar/novated-lease"
                  width="102"
                  height="31"
                  priority="true"
                />
              </Link>
            </div>
            <div className="flex items-center gap-[3px] md:gap-10px">
              <PhoneIcon size={dataCompany ? "20px" : "4vw"} />
              <span className="text-[3vw] smd:text-14px font-medium tracking-0.1">
                <a href="tel:1300346227" className="cursor-pointer">
                  Call 1300 346 227
                </a>
              </span>
            </div>
            {/* <button
              onClick={openModal}
              className="flex items-center justify-center px-[5px] py-[7px] smd:text-14px sm:px-24px sm:py-10px text-[3vw] font-extrabold border border-brandBlue rounded-4px font-roboto"
            >
              Login/Register
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LogoutNavbar;
