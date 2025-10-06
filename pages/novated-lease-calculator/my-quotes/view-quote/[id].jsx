
import Footer from "@/components/Common/Footer/Footer";
import Navbar from "@/components/Common/Navbar/Navbar";
import ViewQuote from "@/components/ViewQuote";
import Head from "next/head";

function Quote() {
  return (
    <>
      <Head>
        <title>ViewQuote</title>
        <meta name="description" content="FinCar" />
        <link rel="icon" href="/img/Logo/favicon.png" />
      </Head>
      <main className={`bg-white flex min-h-screen flex-col items-center`}>
        <Navbar />
        <ViewQuote />
        <Footer />
      </main>
    </>
  );
}

export default Quote;