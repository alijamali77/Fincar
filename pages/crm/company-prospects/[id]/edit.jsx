import Head from "next/head";
import Navbar from "@/components/Admin/Navbar/Navbar";
import RedirectWrap from "@/components/Common/RedirectWrap";
import Back from "@/components/Common/Back";
import EditForm from "@/components/Admin/CompanyProspects/EditForm";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import ModalLoading from "@/components/Common/ModalLoading";
import React from "react";
export default function EditProspectPage() {
  const router = useRouter();
  const { id } = router.query;
  const [initial, setInitial] = useState(null);
    // اوورلی خاکستری ورود به صفحه (۱ ثانیه)
    const [overlayActive, setOverlayActive] = React.useState(true);
    React.useEffect(() => {
      const OVERLAY_MS = 1000; // <-- زمان نمایش اوورلی (به میلی‌ثانیه)
      const t = setTimeout(() => setOverlayActive(false), OVERLAY_MS);
      return () => clearTimeout(t);
    }, []);

  useEffect(() => {
    if (!id) return;
    try {
      const s = sessionStorage.getItem("selected_company_prospect");
      if (s) {
        const parsed = JSON.parse(s);
        if (parsed?.id?.toString() === id?.toString()) {
          setInitial(parsed);
          return;
        }
      }
    } catch {}
  }, [id]);

  return (
    <>
      <Head>
        <title>Edit Prospect</title>
        <meta name="description" content="FinCar" />
      </Head>
      <Navbar />
      <main className="min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">
        <div className="container">
          <RedirectWrap admin>
            <Back />
            <EditForm id={id} initial={initial} />
          </RedirectWrap>
        </div>
      </main>
      {/* اوورلی لودینگ ورود */}
      <ModalLoading open={overlayActive} close={overlayActive} />
    </>
  );
}
