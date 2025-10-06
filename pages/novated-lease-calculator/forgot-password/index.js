import ForgotPassword from "@/components/ForgotPassword";
import Head from "next/head";

function ForgotPasswordPage() {
  return (
    <>
      <Head>
        <title>Forgot Password</title>
        <meta name="description" content="Novated Lease Car quote" />
      </Head>
      <ForgotPassword />
    </>
  );
}

export default ForgotPasswordPage;
