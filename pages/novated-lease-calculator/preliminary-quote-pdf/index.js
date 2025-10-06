import UnresponsivePdf from "@/components/Pdf/UnresponsivePdf";
import { data } from "autoprefixer";
import axios from "axios";
import Head from "next/head";
import { useState, useEffect } from "react";

function PreliminaryquotePdf(props) {
  const [fetchComplete, setFetchComplete] = useState(false);

  useEffect(() => {
    setFetchComplete(true);
    console.log(props.data);
  }, [props.data]);

  return (
    <>
      <Head>
        <body data-fetch-complete={fetchComplete ? "true" : "false"} />
      </Head>
      <div
        className="w-full"
        data-fetch-complete={fetchComplete ? "true" : "false"}
        id="fetch"
      >
        <UnresponsivePdf data={props.data} />
      </div>
    </>
  );
}

export default PreliminaryquotePdf;

export async function getServerSideProps(context) {
  let dataPdf = null;
  let info = null;
  let firstName = null;
  let lastName = null;
  let pageData;
  // const token = context.query.token;
  const objectString = await context.query.objectString;

  // console.log('url: ', `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/api/v1/export-quote-pdf-info`);

  // const { data } = await axios.post(
  //   `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/export-quote-pdf-info`,
  //   {},
  //   {
  //     headers: {
  //       "content-type": "application/json",
  //       Authorization: token,
  //     },
  //   }
  // );

  // if (!data.meta.error) {
  //   pageData = data.data
  // } else {
  //   console.log("error is:",data.meta.error);
  // }

  return {
    props: {
      data: JSON.parse(objectString),
      // data: pageData
    },
  };
}
