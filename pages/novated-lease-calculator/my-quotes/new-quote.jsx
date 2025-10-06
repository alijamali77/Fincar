import CreateNewQuote from "@/components/CreateNewQuote";
import Head from "next/head";

function NewQuote() {
  return (
    <>
      <Head>
        <title>New Quote</title>
        <meta name="description" content="FinCar" />
      </Head>
      <main className={`bg-white flex min-h-screen flex-col items-center`}>
        <CreateNewQuote />
      </main>
    </>
  );
}

export default NewQuote;
