import { useContext, useEffect, useRef, useState } from "react";
import LogoutModal from "./LogoutModal";
import Link from "next/link";
import { useRouter } from "next/router";
import ModalLoading from "../ModalLoading";
import profile from "@/src/hooks/profile";
import LogoImage from "../LogoImage";
import Text5 from "../Typography/Text5";
import useLandingCompany from "@/src/hooks/useLandingCompany";
import dynamic from "next/dynamic";
import PlainImg from "../PlainImg";
import NextImage from "../NextImage";
import LogStateAccount from "@/components/context";

const MenuMobileModal = dynamic(() => import("./MenuMobileModal"), {
  ssr: false,
});

function LoginNavbar({ setLogState, dataCompany }) {
  const [show, setShow] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [showMenuMobile, setShowMenuMobile] = useState(false);
  const [name, setName] = useState("");
  const ref = useRef(null);
  const ref2 = useRef(null);
  const isLogin = useContext(LogStateAccount);

  const { data, isLoading, error } = profile();

  const handleShowLogout = () => {
    setShowLogout(true);
  };
  const handleMenuMobileModal = () => {
    setShowMenuMobile(true);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setShow(false);
      } else if (ref2.current && ref2.current.contains(event.target)) {
        setShow(!show);
      } else {
        setShow(true);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    let firstName;
    let lastName;
    if (data?.data?.profile?.name) {
      isLogin.setAccountInfo(data?.data?.profile);
      [firstName, lastName] = data?.data?.profile?.name.split(" ");
      setName(firstName.charAt(0).toUpperCase() + firstName.slice(1));
    } else if (data?.meta?.error) {
      localStorage.removeItem("access_token");
      isLogin.setLogState(false);
    }
  }, [data]);

  return (
    <div className="bg-brandBlue  font-roboto py-20px w-full smm:py-10px sm:py-10px md:py-10px">
      <div className="container flex justify-between sml:items-center w-full gap-2">
        <div className="flex  flex-col sml:flex-row sml:items-center flex-wrap  gap-4 ">
          <div className={` flex items-center ${dataCompany ? "w-[100px] h-[30px] lg:w-[100px] lg:h-[30px]" : "w-[100px] h-[30px] lg:w-[172px] lg:h-[51px]"}`}>
            <Link href="/novated-lease-calculator/">
              <NextImage
                width="150"
                height="30"
                src="/img/Logo/LogoWhite.png"
                alt="FinCar/novates-lease"
                className="w-full"
                priority="true"
              />
            </Link>
          </div>
          {/* {dataCompany && (
            <Text5 className="text-white lg:text-14px lg:font-extrabold">
              In partnership with
            </Text5>
          )} */}
          {dataCompany && (
            <div className="flex items-end sml:items-center gap-2">
              <Text5 className="text-white lg:text-14px lg:font-extrabold whitespace-nowrap sml:pt-[18px]">
                In partnership with
              </Text5>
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
        <div ref={ref}>
          <div className="rounded-4px bg-brandBlue-700 p-10px hidden lg:block  cursor-pointer h-[42px] relative">
            <div className="flex gap-10px" ref={ref2}>
              <PlainImg
                src="/img/Icon/person.svg"
                width="20"
                height="25"
                priority="true"
              />
              <span className="text-16px font-semibold text-white">
                {`Hi ${name ? name : ""}!`}
              </span>
              <PlainImg
                src="/img/Icon/keyboard_arrow_down2.svg"
                width="25"
                height="25"
                priority="true"
              />
            </div>
            <div>
              {show && (
                <div className="absolute z-20 w-[200px] flex flex-col py-2 rounded-4px  bg-white right-0 top-9 shadow-light">
                  <Link
                    href="/novated-lease-calculator/my-quotes"
                    className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                  >
                    My Quotes
                  </Link>
                  <Link
                    href="/novated-lease-calculator/account"
                    className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                  >
                    My Account
                  </Link>
                  <span
                    className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer z-20"
                    onClick={handleShowLogout}
                  >
                    Logout
                  </span>
                </div>
              )}
            </div>
            <LogoutModal
              open={showLogout}
              close={() => setShowLogout(false)}
              setLogState={setLogState}
            />
          </div>
        </div>
        <div className="lg:hidden h-full cursor-pointer flex justify-center items-center">
          <NextImage
            src="/img/Icon/menu.svg"
            onClick={handleMenuMobileModal}
            priority="true"
            width="35"
            height="35"
          />
          {showMenuMobile && (
            <MenuMobileModal
              close={() => setShowMenuMobile(false)}
              open={showMenuMobile}
              setLogState={setLogState}
            />
          )}{" "}
        </div>
      </div>
    </div>
  );
}

export default LoginNavbar;
