import Footer from "@/components/Common/Footer/Footer";
import Navbar from "@/components/Common/Navbar/Navbar";
import CompareQuote from "@/components/CompareQuote";
import Head from "next/head";

function CompareQuotePage() {
  return (
    <>
      <Head>
        <title>Compare Quotes</title>
        <meta name="description" content="FinCar/CompareQuote" />
      </Head>
      <main className={`flex min-h-screen flex-col items-center bg-white`}>
        <Navbar />
        <CompareQuote />
        <Footer />
      </main>
    </>
  );
}

export default CompareQuotePage;
