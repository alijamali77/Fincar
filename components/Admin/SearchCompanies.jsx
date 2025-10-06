import compareQuote from "@/src/hooks/compareQuote";
import H1 from "../Common/Typography/H1";
import ModalLoading from "../Common/ModalLoading";
import Text3Thin from "../Common/Typography/Text3Thin";
import Button from "../Common/Button";
import Link from "next/link";
import styled from "@emotion/styled";
import Text3 from "../Common/Typography/Text3";
import CompanyCard from "./Company/CompanyCard";
import useCompanies from "@/src/hooks/useCompanies";
import RemoveModal from "./Company/RemoveModal";
import { useEffect, useRef, useState } from "react";
import AddModal from "./Company/AddModal";
import { useQueryClient } from "react-query";
import useListCompanies from "@/src/hooks/useListCompanies";
import Pagination from "../Common/Pagination";
import { back_url } from "@/src/enviroments";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import Text4 from "../Common/Typography/Text4";
import LogoImage from "../Common/LogoImage";
import { useRouter } from "next/router";
import Title from "../Common/Typography/Title";
import Back from "../Common/Back";
import RedirectWrap from "../Common/RedirectWrap";

const Div = styled.div`
  background-image: url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='%236092DDFF' stroke-width='2' stroke-dasharray='15' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e");
  border-radius: 8px;
`;

function SearchCompanies() {
  const [add, setAdd] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);

  const [pages, setPages] = useState();

  const [companies, setCompanies] = useState();

  const [isLoading, setIsLoading] = useState();

  const [refetch, setRefetch] = useState();

  const ref = useRef();

  const router = useRouter();

  const search = router.query.name;

  useEffect(() => {
    const token = "Bearer " + localStorage.getItem("admin_token");

    if (token) {
      setIsLoading(true);

      fetch(`${back_url}/admin/companies?name=${search}`, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          accept: "application/json",
          Authorization: token,
        },
      })
        .then((response) => response.json())

        .then((data) => {
          if (!data?.meta?.error) {
            setCompanies(data?.data?.companies);

            setPages(data?.data?.total_pages);

            setRefetch(false);

            setIsLoading(false);
          } else {
            console.log("error is:", data?.meta?.msg);
          }
        })

        .catch((error) => console.log("error is:", error));
    }
  }, [currentPage, refetch]);

  //   useEffect(() => {
  //     const handleClickOutSide = (e) => {
  //       if (ref.current && !ref.current.contains(e.target)) setToggle(false);
  //     };

  //     document.addEventListener("mousedown", handleClickOutSide);

  //     return () => {
  //       document.removeEventListener("mousedown", handleClickOutSide);
  //     };
  //   });

  // if (!companies) return null;

  return (
    <div className=" w-full py-60px">
      <div className="container flex flex-col gap-30px lg:gap-60px">
        <Back />
        <H1 className="text-brandBlue">Search Results</H1>
        <RedirectWrap admin>
          <div className="flex flex-col gap-8">
            {companies?.length !== 0 ? (
              companies?.map((company) => (
                <CompanyCard company={company} setRefetch={setRefetch} />
              ))
            ) : (
              <div className="h-[500px] flex items-center justify-center">
                <Title className="  text-brandGray-150 w-full text-center">
                  No Results Found
                </Title>
              </div>
            )}
          </div>
          <div className="flex justify-center">
            {pages > 1 && (
              <Pagination pages={pages} setCurrentPage={setCurrentPage} />
            )}
          </div>
        </RedirectWrap>

        <ModalLoading open={isLoading} close={isLoading} />
      </div>
      <AddModal
        open={add}
        close={() => setAdd(false)}
        setRefetch={setRefetch}
      />
    </div>
  );
}

export default SearchCompanies;
