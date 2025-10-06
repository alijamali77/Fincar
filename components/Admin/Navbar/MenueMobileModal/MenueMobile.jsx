import Link from "next/link";
import LogoutModal from "../LogoutModal";
import Modal from "react-modal";
import PlainImg from "@/components/Common/PlainImg";
import getCurrentYear from "@/src/func/getCurrentYear";
import PermissionWrapper from "@/components/Common/PermissionWrapper";

const customStyles = {
    content: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        padding: "0",
        margin: "0",
        height: "100%",
        margin: "0 auto",
        backgroundColor: "white",
        borderWidth: "0",
        inset: "0",
    },
};

function MenueMobile({
                         close,
                         open,
                         setLogState,
                         handleShowLogout,
                         showLogout,
                         setShowLogout,
                     }) {
    let subtitle;
    return (
        <Modal
            isOpen={open}
            onRequestClose={close}
            style={customStyles}
            className="fixed z-[1] w-full h-full left-0 top-0 bg-white"
        >
            <div
                ref={(_subtitle) => (subtitle = _subtitle)}
                className="  p-20px font-roboto  w-full h-full"
            >
                <div className="flex flex-col justify-between h-full w-full">
                    <div className="flex flex-col gap-16">
                        <div className="flex justify-between">
                            <PlainImg src="/img/Logo/Logo.png"/>
                            <PlainImg
                                src="/img/Icon/close.svg"
                                className="cursor-pointer "
                                onClick={close}
                            />
                        </div>

                        <div className="flex flex-col ">
                            {/* <Link
                href="#"
                className="text-16px w-full font-roboto font-normal py-2 px-3 text-brandBlack hover:bg-brandIndigo"
              >
                <span className="">My Quotes</span>
              </Link> */}
                            <Link
                                href="/crm/account"
                                className="text-16px w-full font-roboto font-normal py-2 px-3 text-brandBlack hover:bg-brandIndigo"
                            >
                                <span className="">My Account</span>
                            </Link>
                            <PermissionWrapper permission={'manage enquiries'}>
                                <Link
                                    href="/crm/manage-enquiries"
                                    className="text-16px w-full font-roboto font-normal py-2 px-3 text-brandBlack hover:bg-brandIndigo"
                                >
                                    <span className="">Manage Enquiries</span>
                                </Link>
                            </PermissionWrapper>
                            <PermissionWrapper permission={'manage companies'}>
                                <Link
                                    href="/crm/manage-companies"
                                    className="text-16px w-full font-roboto font-normal py-2 px-3 text-brandBlack hover:bg-brandIndigo"
                                >
                                    Manage Companies
                                </Link>
                            </PermissionWrapper>
                            <PermissionWrapper permission={'view all contacts'}>
                                <Link
                                    href="/crm/contacts"
                                    className="text-16px w-full font-roboto font-normal py-2 px-3 text-brandBlack hover:bg-brandIndigo"
                                >
                                    All Contacts
                                </Link>
                            </PermissionWrapper>
                            <PermissionWrapper permission={'view my contacts'}>
                                <Link
                                    href="/crm/contacts/my-contacts"
                                    className="text-16px w-full font-roboto font-normal py-2 px-3 text-brandBlack hover:bg-brandIndigo"
                                >
                                    My Contacts
                                </Link>
                            </PermissionWrapper>
                            <PermissionWrapper permission={'lead allocation'}>
                            <Link
                                href="/crm/lead-allocate"
                                    className="text-16px w-full font-roboto font-normal py-2 px-3 text-brandBlack hover:bg-brandIndigo"
                                >
                                Lead Allocation
                            </Link>
                            </PermissionWrapper>

                            <PermissionWrapper permission={'manage employees'}>
                            <Link
                                href="/crm/employees"
                                    className="text-16px w-full font-roboto font-normal py-2 px-3 text-brandBlack hover:bg-brandIndigo"
                                >
                                Manage Employees
                            </Link>
                            </PermissionWrapper>

                            <PermissionWrapper permission={'sales report'}>
                            <Link
                                href="/crm/reports/sales"
                                    className="text-16px w-full font-roboto font-normal py-2 px-3 text-brandBlack hover:bg-brandIndigo"
                                >
                                Sales Reports
                            </Link>
                            </PermissionWrapper>

                            <PermissionWrapper permission={'view all clients'}>
                            <Link
                                href="/crm/clients"
                                    className="text-16px w-full font-roboto font-normal py-2 px-3 text-brandBlack hover:bg-brandIndigo"
                                >
                                All Clients
                            </Link>
                            </PermissionWrapper>

                            <PermissionWrapper permission={'view my clients'}>
                            <Link
                                href="/crm/clients/my-clients"
                                    className="text-16px w-full font-roboto font-normal py-2 px-3 text-brandBlack hover:bg-brandIndigo"
                                >
                                My Clients
                            </Link>
                            </PermissionWrapper>
                            <span
                                onClick={handleShowLogout}
                                className="cursor-pointer text-16px font-roboto font-normal py-2 px-3 text-brandBlack hover:bg-brandIndigo"
                            >
                Logout
              </span>
                            <LogoutModal
                                open={showLogout}
                                close={() => setShowLogout(false)}
                                setLogState={setLogState}
                            />
                        </div>
                    </div>

                    <span className="text-14px text-brandBlack font-medium text-center">
            All Rights Reserved © {getCurrentYear()} Fincar Finance
          </span>
                </div>
            </div>
        </Modal>
    );
}

export default MenueMobile;
