import Link from "next/link";
import PhoneIcon from "../../Icon/Phone";
import LoginModal from "./LoginModal";
import { useContext, useState } from "react";
import PlainImg from "@/components/Common/PlainImg";

function LogoutNavbar({ setLogState }) {
  const [modalIsOpen, setIsOpen] = useState(false);
  function openModal() {
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }
  return (
    <div className=" w-full font-roboto text-brandBlue bg-white">
      {/* for desktop mode */}

      <div className="hidden lg:block xl:block 2xl:block">
        <div className="container py-20px flex justify-between ">
          <div>
            <Link href="/novated-lease-calculator/">
              <PlainImg src="/img/Logo/Logo.png" />
            </Link>
          </div>
          <div className="flex justify-end items-center">
            <button
              onClick={openModal}
              className="flex items-center justify-center font-roboto px-6 py-2.5 text-14px  font-extrabold mr-30px border border-brandBlue rounded-4px "
            >
              Login/Register
            </button>
            <LoginModal
              open={modalIsOpen}
              close={closeModal}
              setLogState={setLogState}
            />
            <div className="mr-1">
              <PhoneIcon size={"32px"} />
            </div>
            <span className="font-semibold text-22px">
              <a href="tel:1300346227" className="cursor-pointer">
                Call 1300 346 227
              </a>
            </span>
          </div>
        </div>
      </div>

      {/*  For mobile mode */}

      <div className="block lg:hidden">
        <div className="flex items-center justify-between gap-[3px] px-10px py-10px ">
          <div className="w-[101.176px]">
            <Link href="/novated-lease-calculator/">
              <PlainImg src="/img/Logo/Logo.png" />
            </Link>
          </div>
          <div className="flex  smm:gap-[3px] md:gap-10px ">
            <div>
              <PhoneIcon size={"20px"} />
            </div>
            <span className="  text-14px font-medium ">
              <a href="tel:1300346227" className="cursor-pointer">
                Call 1300 346 227
              </a>
            </span>
          </div>
          <button
            onClick={openModal}
            className="flex items-center justify-center px-24px py-10px text-14px font-extrabold border border-brandBlue rounded-4px font-roboto "
          >
            Login/Register
          </button>
        </div>
      </div>
    </div>
  );
}

export default LogoutNavbar;
