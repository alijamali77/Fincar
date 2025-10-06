// not actually needed, just for early testing
import Footer from "@/components/Admin/Footer";
import Navbar from "@/components/Admin/Navbar/Navbar";
import Head from "next/head";
import Back from "@/components/Common/Back";
import { useRouter } from "next/router";
import RedirectWrap from "@/components/Common/RedirectWrap";
import ApplicationForm from "@/components/Admin/Contacts/applications/ApplicationForm";
import { useEffect } from "react";

function Enquiry() {
  const router = useRouter();

  const { id, userId } = router.query;

  useEffect(()=>{
    const access_token = localStorage.getItem("admin_token");

    if(!access_token) {
      router.push('/crm/login')
    }
  }, [])

  return (
    <>
      <Head>
        <title>Submit Form</title>
        <meta name="description" content="FinCar" />
      </Head>
      <Navbar />

      <main className=" min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">
        <div className="container">
          <RedirectWrap admin>
            <div className="flex flex-col gap-20px lg:gap-30px">
              <Back noMargin big  />

              <div
                className="flex flex-col gap-20px lg:gap-30px "
                id="AdimEnquiry"
              >
                <ApplicationForm />
              </div>
            </div>
          </RedirectWrap>
        </div>
      </main>

      <Footer className="mb-40px" />
    </>
  );
}

export default Enquiry;
