import CustomizeNovated from "@/components/CustomizeNovated";
import Head from "next/head";

function CustomizedNovatedLease() {
  return (
    <>
      <Head>
        <title>Novated Lease</title>
        <meta name="description" content="Novated Lease Car Quote" />
      </Head>
      <CustomizeNovated />
    </>
  );
}

export default CustomizedNovatedLease;
