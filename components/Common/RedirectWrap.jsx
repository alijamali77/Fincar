import { useEffect, useState } from "react";
import ModalLoading from "./ModalLoading";
import { useRouter } from "next/router";
import { base_path } from "@/src/enviroments";
import Title from "./Typography/Title";

function RedirectWrap({ admin, partner, children }) {
  const [isToken, setIsToken] = useState();

  const [isFirstLoading, setIsFirstLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    const accessToken = admin
        ? localStorage.getItem("admin_token")
        : partner
            ? localStorage.getItem("partner_token")
            : localStorage.getItem("access_token");
    const lodgeToken = localStorage.getItem("lodge_token");
    const partner_data = localStorage.getItem("partner_data");

    // setIsFirstLoading(true);

    if (partner_data) {
      setIsToken(true);
      setIsFirstLoading(false);
      return;
    }

    if (router.asPath === "/novated-lease-calculator/preliminary-quote") {
      setIsToken(true);
      setIsFirstLoading(false);
      return;
    }

    if (accessToken) {
      setIsToken(true);
      setIsFirstLoading(false);
    } else {
      setIsFirstLoading(false);
      setIsToken(false);
      if (admin) {
        router.push(`/crm/login`);
        localStorage.setItem("redirect_page_admin", router.asPath);
      } else if (partner){
        router.push(`/partner/login`);
        localStorage.setItem("redirect_page_partner", router.asPath);
      }
      else {
        router.push(`/novated-lease-calculator/`);
      }
    }
  }, []);

  if (isFirstLoading) {
    return (
      <>
        {children}
        <ModalLoading open={isFirstLoading} close={isFirstLoading} />
      </>
    );
  } else if (!isToken) {
    return (
      <div className=" text-brandBlue font-roboto bg-brandWhite flex  items-center justify-center w-full h-[500px]">
        <Title responsive className="w-full">
          You are redirecting...
        </Title>
      </div>
    );
  } else return children;
}

export default RedirectWrap;
