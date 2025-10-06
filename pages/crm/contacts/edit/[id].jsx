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
import CreateContactForm from "@/components/Admin/Contacts/CreateForm";
import Text3 from "@/components/Common/Typography/Text3";
import Button from "@/components/Common/Button";
import useShowContact from "@/src/hooks/useShowContact";
import EditCustomerForm from "@/components/Admin/Contacts/EditCustomerForm";
import EditQuoteForm from "@/components/Admin/Contacts/EditQuoteForm";

function Enquiry() {
  const [query, setQuery] = useState({});

  const router = useRouter();

  const { id } = router.query;

  const {data, isFetching} = useShowContact(id);

  const contact = data?.data?.contact;

//   useEffect(() => {
//     if (error) {
//       router.push("/crm/manage-enquiries");
//     }
//     const fetchData = async () => {
//       let access_token = await localStorage.getItem("admin_token");

//       if (access_token) {
//         localStorage.removeItem("redirect_page_admin");

//         const query = {
//           customer: { ...data?.data?.customer },
//           quote: {
//             ...data?.data?.quote,
//             residual_value: data?.data?.quote?.residual_value,
//           },
//         };
//         setQuery(query);
//       }
//     };

//     fetchData();
//   }, [data, error]);

  return (
    <>
      <Head>
        <title>Edit Contact</title>
        <meta name="description" content="FinCar" />
      </Head>
      <Navbar />

      <main className=" min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">
        <div className="container">
          <RedirectWrap admin>
            <div className="flex flex-col gap-20px lg:gap-30px">
              <Back noMargin big />

              <div
                className="flex flex-col gap-20px lg:gap-30px "
                id="AdimEnquiry"
              >
                {/* <EditContactForm id={id} data={contact} /> */}
                {/* <EditCustomerForm data={contact} /> */}
                <EditQuoteForm data={contact} />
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
