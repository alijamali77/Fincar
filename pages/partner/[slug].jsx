import Landing from "@/components/Landing";
import LandingCompany from "@/components/LandingCompany";
import { back_url } from "@/src/enviroments";
import Head from "next/head";
import { useEffect } from "react";

export default function CompanyLanding({ data }) {
  useEffect(() => {
    window.localStorage.setItem("partner_data", JSON.stringify(data));
  }, [data]);
  return (
    <>
      <Head>
        <title>Novated Lease Calculator</title>
        <meta name="description" content="FinCar" />
      </Head>
      <main className={`flex min-h-screen flex-col items-center`}>
        <LandingCompany dataCompany={data?.data} company />
      </main>
    </>
  );
}

export async function getServerSideProps(context) {
  const { slug } = context.params;
  const response = await fetch(`${back_url}/companies/${slug}`, {
    method: "GET",
    headers: {
      "Content-type": "application/json",
      accept: "application/json",
    },
  });

  try {
    const data = await response.json();

    if (Array.isArray(data) && data[0] === "Company not found") {
      return {
        redirect: {
          destination: "/novated-lease-calculator/",
          permanent: false,
        },
      };
    }
    return {
      props: {
        data,
      },
    };
  } catch (error) {
    console.error("Failed to fetch data:", error);
    return {
      redirect: {
        destination: "/novated-lease-calculator/",
        permanent: false,
      },
    };
  }
}
