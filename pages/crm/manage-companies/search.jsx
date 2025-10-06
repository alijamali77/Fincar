import Head from "next/head";
import UserAccount from "@/components/UserAccount";
import AdminAccount from "@/components/Admin/AdminAccount";
import Companies from "@/components/Admin/Companies";
import Navbar from "@/components/Admin/Navbar/Navbar";
import Footer from "@/components/Admin/Footer";

import SearchCompanies from "@/components/Admin/SearchCompanies";

function manageCompanies() {
  return (
    <>
      <Head>
        <title>Company</title>
        <meta name="description" content="Novated Lease Car quote" />
      </Head>
      <div className="pb-10">
        <Navbar />
        <main className="min-h-screen bg-white ">
          <SearchCompanies />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default manageCompanies;
