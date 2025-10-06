import EnquiryCard from "@/components/Admin/EnquiryCard";
import Footer from "@/components/Admin/Footer";
import Navbar from "@/components/Admin/Navbar/Navbar";
import ModalLoading from "@/components/Common/ModalLoading";
import Title from "@/components/Common/Typography/Title";
import manageEnquiries from "@/src/hooks/manageEnquiries";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Head from "next/head";
import { useRouter } from "next/router";
import { use, useEffect, useState } from "react";
import Pagination from "../../components/Common/Pagination";
import RedirectWrap from "@/components/Common/RedirectWrap";
import withPermission from "@/src/hoc/withPermission";

function ManageEnquiries() {
  const [quiries, setQuiries] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const [pages, setPages] = useState();



  const { data, isFetching, error } = manageEnquiries(currentPage);

  const handlePage = (number) => {
    setCurrentPage(number);
  };

  useEffect(() => {
    if (data) {
      setQuiries(data?.data?.data?.Enquiries);
      setPages(data?.pageNumbers);
    }
  }, [data]);

  return (
    <>
      <Head>
        <title>Manage Enquiries</title>
        <meta name="description" content="FinCar" />
      </Head>
      <Navbar />
      <main className=" min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">
        <Title className="text-brandBlue mb-30px">Manage Enquiries</Title>
        <RedirectWrap admin>
          <div className="container  ">
            <div className="flex flex-col gap-20px lg:gap-30px">
              {quiries?.map((query) => (
                <EnquiryCard key={query.id} query={query} />
              ))}
            </div>
          </div>
          {pages && pages !== 1 && (
            <Pagination
              pages={pages}
              currentPage={currentPage}
              handlePage={handlePage}
              setCurrentPage={setCurrentPage}
            />
          )}
        </RedirectWrap>
        <ModalLoading open={isFetching} close={isFetching} />
      </main>

      <Footer className="mb-40px" />
    </>
  );
}

export default withPermission(ManageEnquiries, 'manage enquiries');
