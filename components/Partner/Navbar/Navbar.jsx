import { useContext, useEffect, useState } from "react";
import LogStateAccount from "../../context";
import Header from "@/components/Partner/Navbar/Header";
import LoginNavbar from "@/components/Partner/Navbar/LoginNavbar";

function Navbar() {

 const isLogin = useContext(LogStateAccount);
 

 useEffect(() => {

  const removeRedirectPage = () => {
    localStorage.removeItem("redirect_page_partner")
  }

  window.addEventListener("beforeunload",removeRedirectPage)


    const token = localStorage.getItem("partner_token")

    if(token){

      isLogin.setLogStatePartner(true)
      
    }

    return () => {
      window.removeEventListener("beforeunload",removeRedirectPage)
    }

 },[])
  return (
    <>
      {!isLogin.logStatePartner  && <Header /> }
      {isLogin.logStatePartner && <LoginNavbar /> }
    </>
  );
}

export default Navbar;
