import { useContext, useEffect, useState } from "react";
import LogStateAccount from "../../context";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";

const LogoutNavbar = dynamic(() => import("./LogoutNavbar"), { ssr: false });

const LoginNavbar = dynamic(() => import("./LoginNavbar"), { ssr: false });

function Navbar({ dataCompany }) {
  const isLogin = useContext(LogStateAccount);
  const [partnerData, setPartnerData] = useState();
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    const dataForCompany = JSON.parse(localStorage.getItem("partner_data"));

    setPartnerData(dataForCompany);

    if (router.asPath === "/novated-lease-calculator/" && dataForCompany) {
      localStorage.removeItem("partner_data");
    }
    if(router.asPath === "/novated-lease-calculator/"){
      localStorage.removeItem("lodge_token")
      localStorage.removeItem("dataLanding");
    }
    if(router.asPath.includes("/partner")){
      localStorage.removeItem("lodge_token")
      localStorage.removeItem("dataLanding");
    }

    if (token) {
      isLogin.setLogState(true);
    }
  }, []);
  return (
    <>
      {!isLogin.logState && (
        <LogoutNavbar dataCompany={dataCompany || partnerData?.data} />
      )}
      {isLogin.logState && (
        <LoginNavbar dataCompany={dataCompany || partnerData?.data} />
      )}
    </>
  );
}

export default Navbar;
