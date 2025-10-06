// pages/crm/company-prospects/create.jsx
import Navbar from "@/components/Admin/Navbar/Navbar";
import Footer from "@/components/Admin/Footer";
import Head from "next/head";
import RedirectWrap from "@/components/Common/RedirectWrap";
import Back from "@/components/Common/Back";
import CreateCompanyProspectForm from "@/components/Admin/CompanyProspects/CreateForm";
import ModalLoading from "@/components/Common/ModalLoading";
import React from "react";

export default function CreateCompanyProspectPage() {
  // اوورلی خاکستری ورود به صفحه (۱ ثانیه)
  const [overlayActive, setOverlayActive] = React.useState(true);
  React.useEffect(() => {
    const OVERLAY_MS = 1000; // <-- زمان نمایش اوورلی (به میلی‌ثانیه)
    const t = setTimeout(() => setOverlayActive(false), OVERLAY_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Head>
        <title>Add Company Prospect</title>
        <meta name="description" content="FinCar" />
      </Head>

      <Navbar />

      <main className="min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">
        <div className="container">
          <RedirectWrap admin>
            <div className="flex flex-col gap-20px lg:gap-30px">
              <Back noMargin big />
              <CreateCompanyProspectForm />
            </div>
          </RedirectWrap>
        </div>
      </main>

      <Footer className="mb-40px" />

      {/* اوورلی لودینگ ورود */}
      <ModalLoading open={overlayActive} close={overlayActive} />
    </>
  );
}
