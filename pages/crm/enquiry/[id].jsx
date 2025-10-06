import Tab from "@/components/Admin/Enquiry/Tab";
import Footer from "@/components/Admin/Footer";
import Navbar from "@/components/Admin/Navbar/Navbar";
import Title from "@/components/Common/Typography/Title";
import NovatedLeaseQuote from "@/components/Common/NovatedLeaseQuote";
import Head from "next/head";
import { useEffect, useState } from "react";
import Back from "@/components/Common/Back";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import ModalLoading from "@/components/Common/ModalLoading";
import useViewQuery from "@/src/hooks/useViewQuiry";
import RedirectWrap from "@/components/Common/RedirectWrap";

const CustomerInfo = dynamic(
  () => import("@/components/Admin/Enquiry/CustomerInfo"),
  {
    ssr: false,
  }
);
const AdminCopy = dynamic(
  () => import("@/components/Admin/Enquiry/AdminCopy"),
  {
    ssr: false,
  }
);

function Enquiry() {
  const [tab, setTab] = useState("Customer details");
  const [query, setQuery] = useState({});

  const router = useRouter();

  const handleClickTab = (input) => {
    setTab(input);
  };

  const handleScroll = () => {
    const quoteDetails = document.getElementById("AdimEnquiry");
    if (quoteDetails) {
      quoteDetails.scrollIntoView({ behavior: "smooth" });
    }
  };

  const { id } = router.query;

  const { data, isFetching, error } = useViewQuery(id);

  useEffect(() => {
    if (error) {
      router.push("/crm/manage-enquiries");
    }
    const fetchData = async () => {
      let access_token = await localStorage.getItem("admin_token");

      if (access_token) {
        localStorage.removeItem("redirect_page_admin");

        const query = {
          customer: { ...data?.data?.customer },
          quote: {
            ...data?.data?.quote,
            residual_value: data?.data?.quote?.residual_value,
          },
        };
        setQuery(query);
      }
    };

    fetchData();
  }, [data, error]);

  return (
    <>
      <Head>
        <title>Manage Enquiries</title>
        <meta name="description" content="FinCar" />
      </Head>
      <Navbar />

      <main className=" min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">
        <div className="container">
          <RedirectWrap admin>
            <div className="flex flex-col gap-20px lg:gap-30px">
              <Back noMargin big />
              <NovatedLeaseQuote
                data={query?.quote}
                isEnquiryAdmin
                handleScroll={handleScroll}
                tab={tab}
              />
              <div
                className="flex flex-col gap-20px lg:gap-30px "
                id="AdimEnquiry"
              >
                <Tab tab={tab} handleClickTab={handleClickTab} />
                {tab === "Customer details" ? (
                  <CustomerInfo query={query} />
                ) : (
                  <AdminCopy query={query} setQuery={setQuery} id={id} />
                )}
              </div>
            </div>
          </RedirectWrap>
        </div>
      </main>

      <Footer className="mb-40px" />
      <ModalLoading open={isFetching} close={isFetching} />
    </>
  );
}

export default Enquiry;
