import CustomizeNovated from "@/components/CustomizeNovated";
import SEOLandingPage from "@/components/SEOLandingPage";
import { redirect } from "next/dist/server/api-utils";
import Head from "next/head";

function Models(props) {
  return (
    <>
      <Head>
        <title>Car Make Model Novated Lease Page</title>
        <meta name="description" content="Car Make Model Novated Lease Page" />
      </Head>
      <SEOLandingPage
        dataSEO={props.dataSEO}
        otherModel={props.otherModel}
        similarModels={props.similarModels}
      />
    </>
  );
}

export default Models;

export async function getServerSideProps(context) {
  const { make, model } = await context.params;

  const fetchData = async () => {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/seo/${make}/${model}`
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message);
    }

    const data = await response.json();
    return data;
  };

  const fetchOtherModel = async () => {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/seo/models/others/${make}`
    );

    if (!response.ok) throw new Error("Network response was not ok");

    const data = await response.json();
    return data;
  };

  const fetchSimilarModels = async () => {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/seo/models/similar/${model}`
    );

    if (!response.ok) throw new Error("Network response was not ok");

    const data = await response.json();
    return data;
  };

  let dataSEO;
  let otherModel;
  let similarModels;

  try {
    dataSEO = await fetchData();
    otherModel = await fetchOtherModel();
    similarModels = await fetchSimilarModels();
  } catch (error) {
    console.error("Failed to fetch data:", error.message);
    if (error.message === "No matching auto model found") {
      return {
        notFound: true,
      };
    } else {
      return {
        redirect: {
          destination: "/novated-lease-calculator/",
          permanent: false,
        },
      };
    }
  }

  return {
    props: {
      dataSEO,
      otherModel,
      similarModels,
    },
  };
}
