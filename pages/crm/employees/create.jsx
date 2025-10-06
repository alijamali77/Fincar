import Footer from "@/components/Admin/Footer";
import Navbar from "@/components/Admin/Navbar/Navbar";
import Head from "next/head";
import { useEffect, useState } from "react";
import Back from "@/components/Common/Back";
import { useRouter } from "next/router";
import ModalLoading from "@/components/Common/ModalLoading";
import useViewQuery from "@/src/hooks/useViewQuiry";
import RedirectWrap from "@/components/Common/RedirectWrap";
import CreateContactForm from "@/components/Admin/Contacts/CreateForm";
import CreateEmployeeForm from "@/components/Admin/Employee/CreateForm";

function AddEmployee() {
  const [query, setQuery] = useState({});

  return (
    <>
      <Head>
        <title>Add Employee</title>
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
                <CreateEmployeeForm query={query} setQuery={setQuery} />
              </div>
            </div>
          </RedirectWrap>
        </div>
      </main>

      <Footer className="mb-40px" />
    </>
  );
}

export default AddEmployee;
