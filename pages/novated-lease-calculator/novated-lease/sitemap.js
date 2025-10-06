import LoadPage from "@/components/Common/LoadPage";
import { redirect } from "next/dist/server/api-utils"
import Head from "next/head";



function admin() {
    return (  <>
        <Head>
          <title>sitemap</title>
          <meta name="description" content="sitemap" />
          <link rel="icon" href="/img/Logo/favicon.png" />
        </Head>
        <main className={`flex min-h-screen flex-col items-center`}>
          <LoadPage isLoading/>
        </main>
      </> );
}

export default admin;


export function getServerSideProps () {
    const url = process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL.split("/")
    return {
        redirect : {
            destination: `https://${url[2]}/sitemap.xml`,
            permanent: false
        }
    }
}