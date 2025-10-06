import LoadPage from "@/components/Common/LoadPage";
import { redirect } from "next/dist/server/api-utils"
import Head from "next/head";



function partner() {
    return (  <>
        <Head>
          <title>FinCar</title>
          <meta name="description" content="FinCar" />
          <link rel="icon" href="/img/Logo/favicon.png" />
        </Head>
        <main className={`flex min-h-screen flex-col items-center`}>
          <LoadPage isLoading/>
        </main>
      </> );
}

export default partner;


export function getServerSideProps () {
    return {
        redirect : {
            destination: "/partner/login",
            permanent: false
        }
    }
}