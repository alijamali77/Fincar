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
import PlainImg from "../Common/PlainImg";
import RedirectWrap from "../Common/RedirectWrap";

const Div = styled.div`
  background-image: url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='%236092DDFF' stroke-width='2' stroke-dasharray='15' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e");
  border-radius: 8px;
`;

function Companies() {
  const [add, setAdd] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);

  const [pages, setPages] = useState();

  const [companies, setCompanies] = useState();

  const [isLoading, setIsLoading] = useState();

  const [refetch, setRefetch] = useState();

  const [search, setSearch] = useState("");

  const [isSearchEmpty, setIsSearchEmpty] = useState(false);

  const [toggle, setToggle] = useState(false);

  const ref = useRef();

  const router = useRouter();

  const queryClient = useQueryClient();

  const { data: dataSearch, isFetching, error } = useListCompanies("", search);

  const handleSearch = (name) => {
    setSearch("");
    router.push(`/crm/manage-companies/search?name=${name}`);
  };

  const submitSearch = () => {
    if (!search) setIsSearchEmpty(true);
    setSearch("");
    if (search) {
      router.push(`/crm/manage-companies/search?name=${search}`);
      setIsSearchEmpty(false);
    }
  };

  useEffect(() => {
    const token = "Bearer " + localStorage.getItem("admin_token");

    if (token) {
      setIsLoading(true);

      fetch(`${back_url}/admin/companies?page=${currentPage}`, {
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

  useEffect(() => {


    const handleClickOutSide = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setToggle(false);
        setSearch("");
        setIsSearchEmpty(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutSide);

    return () => {
      document.removeEventListener("mousedown", handleClickOutSide);
    };
  }, []);


  return (
    <div className=" w-full py-60px">
      <div className="container flex flex-col gap-30px lg:gap-60px">
        <H1 className="text-brandBlue">Manage Companies</H1>
        <RedirectWrap admin>
          <div className="flex flex-col lg:flex-row justify-between gap-30px">
            <div className="w-full lg:w-[300px]">
              <Button
                className=" text-white bg-brandBlue"
                onClick={() => setAdd(true)}
              >
                Add Company
              </Button>
            </div>
            <div className="flex gap-2 relative flex-1" ref={ref}>
              <div
                className={`flex items-center border  rounded-4px p-2 gap-4 flex-1 ${
                  isSearchEmpty ? "border-red-500" : "border-gray-300"
                }`}
                onClick={() => setToggle(true)}
              >
                <FontAwesomeIcon
                  icon={faSearch}
                  className="text-brandZinc-500 text-24px"
                ></FontAwesomeIcon>
                <input
                  className="focus:outline-none rounded-4px flex-1   text-black font-medium text-16px  placeholder:text-15px  placeholder:text-brandZinc-500"
                  name="name"
                  placeholder="Search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value), setIsSearchEmpty(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setIsSearchEmpty(false);
                      submitSearch();
                    }
                  }}
                />
              </div>
              <div className=" w-[100px]">
                <Button
                  className="bg-brandBlue text-white"
                  onClick={submitSearch}
                >
                  Search
                </Button>
              </div>
              {dataSearch && toggle && search && (
                <div className="absolute top-full mt-1 py-2  rounded-8px bg-white border border-gray-300 shadow-Elevation text-brandZinc-500 w-full  max-h-64 overflow-y-auto z-30 flex flex-col items-center justify-center gap-2">
                  {isFetching ? (
                    <PlainImg
                      src="/img/Loading/Loading3.gif"
                      width={80}
                      height={80}
                    />
                  ) : dataSearch?.data?.companies.length !== 0 ? (
                    dataSearch?.data?.companies.map((company) => (
                      <div
                        className="flex justify-between items-center hover:bg-brandIndigo cursor-pointer px-3 w-full"
                        onClick={() => handleSearch(company?.name)}
                        key={company?.id}
                      >
                        <Text4 className=" cursor-pointer text-brandGray-150">
                          {company?.name}
                        </Text4>
                        <div className="w-[100px]">
                          <LogoImage
                            src={company?.logo}
                            alt={`${company?.name}-logo`}
                          />
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="flex justify-between items-center  px-3 w-full h-50px">
                      <Text4 className="  text-brandGray-150 w-full text-center">
                        No Results Found
                      </Text4>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-8">
            {companies
              ? companies?.map((company) => (
                  <CompanyCard
                    key={company?.id}
                    company={company}
                    setRefetch={setRefetch}
                  />
                ))
              : null}
          </div>
          <div className="flex justify-center">
            {pages && pages !== 1 && (
              <Pagination pages={pages} setCurrentPage={setCurrentPage} />
            )}
          </div>
        </RedirectWrap>
      </div>
      <ModalLoading
        open={isLoading }
        close={isLoading }
      />
      <AddModal
        open={add}
        close={() => setAdd(false)}
        setRefetch={setRefetch}
      />
    </div>
  );
}

export default Companies;
