import LoadPage from "@/components/Common/LoadPage";
import { redirect } from "next/dist/server/api-utils"
import Head from "next/head";



function admin() {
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

export default admin;


export function getServerSideProps () {
    return {
        redirect : {
            destination: "/crm/login",
            permanent: false
        }
    }
}