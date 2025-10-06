import Footer from "@/components/Common/Footer/Footer";
import Navbar from "@/components/Common/Navbar/Navbar";
import Quotes from "@/components/Quotes";
import Head from "next/head";

function MyQuotes() {
  return (
    <>
      <Head>
        <title>My Quotes</title>
        <meta name="description" content="FinCar/CompareQuote" />
      </Head>
      <main className={`flex min-h-screen flex-col items-center bg-white`}>
        <Navbar />
        <Quotes />
        <Footer />
      </main>
    </>
  );
}

export default MyQuotes;
