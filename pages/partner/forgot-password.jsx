import AdminForgotPassword from "@/components/Admin/AdminForgotPassword";
import ForgotPassword from "@/components/ForgotPassword";
import Head from "next/head";
import PartnerForgotPassword from "@/components/Partner/PartnerForgotPassword";

function ForgotPasswordPage() {
  return (
    <>
      <Head>
        <title>Forgot Password</title>
        <meta name="description" content="Novated Lease Car quote" />
      </Head>
      <PartnerForgotPassword />
    </>
  );
}

export default ForgotPasswordPage;
