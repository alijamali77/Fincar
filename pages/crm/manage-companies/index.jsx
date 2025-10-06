import Head from "next/head";
import UserAccount from "@/components/UserAccount";
import AdminAccount from "@/components/Admin/AdminAccount";
import Companies from "@/components/Admin/Companies";
import Navbar from "@/components/Admin/Navbar/Navbar";
import Footer from "@/components/Admin/Footer";
import { useEffect } from "react";
import { back_url } from "@/src/enviroments";
import withPermission from "@/src/hoc/withPermission";

function manageCompanies() {

  return (
    <>
      <Head>
        <title>Company</title>
        <meta name="description" content="Novated Lease Car quote" />
      </Head>
      <main className="min-h-screen bg-white pb-10">
        <Navbar />
        <Companies />
        <Footer />
      </main>
    </>
  );
}

export default withPermission(manageCompanies, 'manage companies');
