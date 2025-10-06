import { useContext, useEffect, useState } from "react";
import LoginNavbar from "./LoginNavbar";
import LogStateAccount from "../../context";
import Header from "./Header";

function Navbar() {

 const isLogin = useContext(LogStateAccount);
 

 useEffect(() => {

  const removeRedirectPage = () => {
    localStorage.removeItem("redirect_page_admin")
  }

  window.addEventListener("beforeunload",removeRedirectPage)


    const token = localStorage.getItem("admin_token")

    if(token){

      isLogin.setLogStateAdmin(true)
      
    }

    return () => {
      window.removeEventListener("beforeunload",removeRedirectPage)
    }

 },[])
  return (
    <>
      {!isLogin.logStateAdmin  && <Header /> }
      {isLogin.logStateAdmin && <LoginNavbar /> }
    </>
  );
}

export default Navbar;
