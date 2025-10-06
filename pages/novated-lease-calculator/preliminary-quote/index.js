import { useEffect } from "react";
import Preliminary from "../../../components/Preliminary";
import Head from "next/head";

function Preliminaryquote() {
  return (
    <>
      <Head>
        <title>Preliminary Quote</title>
        <meta name="description" content="Novated Lease Car quote" />
      </Head>
      <div>
        <Preliminary />
      </div>
    </>
  );
}

export default Preliminaryquote;
