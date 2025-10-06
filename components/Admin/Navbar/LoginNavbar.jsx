import { useEffect, useRef, useState } from "react";
import LogoutModal from "./LogoutModal";
import MenueMobileModal from "./MenuMobileModal";
import Link from "next/link";
import PlainImg from "@/components/Common/PlainImg";
import useAdminAccountInfo from "@/src/hooks/useAdminAccountInfo";
import PermissionWrapper from "@/components/Common/PermissionWrapper";
import RoleWrapper from "@/components/Common/RoleWrapper";

function LoginNavbar({ setLogState }) {
  const [show, setShow] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [showMenueMobile, setShowMenuMobile] = useState(false);
  const [name, setName] = useState("");
  const ref = useRef(null);
  const ref2 = useRef(null);

  const handleShowLogout = () => {
    setShowLogout(true);
  };
  const handleMenueMobileModal = () => {
    setShowMenuMobile(true);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setShow(false);
      } else if (ref2.current && ref2.current.contains(event.target)) {
        setShow(!show);
      } else {
        setShow(true);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const { data: accountInfo, isLoading } = useAdminAccountInfo()

  let firstName = ''

  if (!isLoading){
    firstName = accountInfo?.admin_first_name;
  }

  return (
      <div className="bg-brandBlue  font-roboto py-20px w-full smm:py-10px sm:py-10px md:py-10px">
        <div className="container flex justify-between items-center w-full ">
          <div className="smm:w-[101.176px] sm:w-[101.176px] md:w-[101.176px] lg:w-[172px] xl:w-[172px] 2xl:w-[172px]">
            <Link href="/crm">
              <PlainImg src="/img/Logo/LogoWhite.png" />
            </Link>
          </div>
          <div ref={ref}>
            <div className="rounded-4px bg-brandBlue-700 p-10px hidden lg:block xl:block 2xl:block cursor-pointer relative">
              <div className="flex gap-10px" ref={ref2}>
                <PlainImg src="/img/Icon/person.svg" />
                <span className="text-16px font-semibold text-white">
                {`Hi ${firstName.charAt(0).toUpperCase() + firstName.slice(1)}!`}
              </span>
                <PlainImg src="/img/Icon/keyboard_arrow_down2.svg" />
              </div>
              <div>
                {show && (
                    <div className="absolute z-20 w-[200px] flex flex-col py-2 rounded-4px  bg-white right-0 top-9 shadow-light">
                      {/* <Link
                    href="/NewQuote"
                    className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                  >
                    My Quotes
                  </Link> */}
                      <Link
                          href="/crm/account"
                          className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                      >
                        My Account
                      </Link>
                      <PermissionWrapper permission={'manage enquiries'}>
                        <Link
                            href="/crm/manage-enquiries"
                            className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                        >
                          Manage Enquiries
                        </Link>
                      </PermissionWrapper>
                      <PermissionWrapper permission={'manage companies'}>
                        <Link
                            href="/crm/manage-companies"
                            className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                        >
                          Manage Companies
                        </Link>
                      </PermissionWrapper>

                      <PermissionWrapper permission={'view all contacts'}>
                        <Link
                            href="/crm/company-prospects"
                            className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                        >
                         Company Prospects
                        </Link>
                      </PermissionWrapper>

                      



                      <PermissionWrapper permission={'view all contacts'}>
                        <Link
                            href="/crm/contacts"
                            className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                        >
                          All Contacts
                        </Link>
                      </PermissionWrapper>
                      <PermissionWrapper permission={'view my contacts'}>
                        <Link
                            href="/crm/contacts/my-contacts"
                            className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                        >
                          My Contacts
                        </Link>
                      </PermissionWrapper>
                        <PermissionWrapper permission={'lead allocation'}>
                            <Link
                                href="/crm/lead-allocate"
                                className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                            >
                                Lead Allocation
                            </Link>
                        </PermissionWrapper>
                      <PermissionWrapper permission={'manage employees'}>
                        <Link
                            href="/crm/employees"
                            className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                        >
                          Manage Employees
                        </Link>
                      </PermissionWrapper>
                      <PermissionWrapper permission={'sales report'}>
                        <Link
                            href="/crm/reports/sales"
                            className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                        >
                          Sales Reports
                        </Link>
                      </PermissionWrapper>
                      <PermissionWrapper permission={'current pipeline report'}>
                        <Link
                            href="/crm/reports/pipeline"
                            className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                        >
                          Pipeline Reports
                        </Link>
                      </PermissionWrapper>
                      <PermissionWrapper permission={'view all clients'}>
                        <Link
                            href="/crm/clients"
                            className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                        >
                          All Clients
                        </Link>
                      </PermissionWrapper>
                      <PermissionWrapper permission={'view my clients'}>
                        <Link
                            href="/crm/clients/my-clients"
                            className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                        >
                          My Clients
                        </Link>
                      </PermissionWrapper>
                      <RoleWrapper role={'content-writer'}>
                        <Link
                            href="/crm/content"
                            className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer"
                        >
                          Content Writer
                        </Link>
                      </RoleWrapper>
                      <span
                          className="px-3 py-2 hover:bg-slate-100 text-14px font-roboto font-normal text-brandZinc-500 cursor-pointer z-20"
                          onClick={handleShowLogout}
                      >
                    Logout
                  </span>
                    </div>
                )}
              </div>

              <LogoutModal
                  open={showLogout}
                  close={() => setShowLogout(false)}
                  setLogState={setLogState}
              />
            </div>
          </div>

          <div className="lg:hidden xl:hidden 2xl:hidden cursor-pointer">
            <PlainImg src="/img/Icon/menu.svg" onClick={handleMenueMobileModal} />
            {showMenueMobile && (
                <MenueMobileModal
                    close={() => setShowMenuMobile(false)}
                    open={showMenueMobile}
                    setLogState={setLogState}
                />
            )}{" "}
          </div>
        </div>
      </div>
  );
}

export default LoginNavbar;
