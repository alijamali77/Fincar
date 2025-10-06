import Landing from "@/components/Landing";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function FinCarLanding() {
  // const router = useRouter();
  
  // useEffect(() => {
  //   const dataForCompany = JSON.parse(localStorage.getItem("partner_data"));

  //   if (dataForCompany) {
  //     router.push(`/partner/${dataForCompany?.data?.company_name}`);
  //   }
  // }, []);
  return (
    <>
      <Head>
        <title>Novated Lease Calculator</title>
        <meta name="description" content="FinCar" />
      </Head>
      <main className={`flex min-h-screen flex-col items-center`}>
        <Landing />
      </main>
    </>
  );
}
