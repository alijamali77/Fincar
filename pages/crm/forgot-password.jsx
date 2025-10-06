import AdminForgotPassword from "@/components/Admin/AdminForgotPassword";
import ForgotPassword from "@/components/ForgotPassword";
import Head from "next/head";

function ForgotPasswordPage() {
  return (
    <>
      <Head>
        <title>Forgot Password</title>
        <meta name="description" content="Novated Lease Car quote" />
      </Head>
      <AdminForgotPassword />
    </>
  );
}

export default ForgotPasswordPage;
