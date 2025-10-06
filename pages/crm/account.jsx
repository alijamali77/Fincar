import Head from "next/head";
import UserAccount from "@/components/UserAccount";
import AdminAccount from "@/components/Admin/AdminAccount";

function Account() {
  return (
    <>
      <Head>
        <title>Account</title>
        <meta name="description" content="Novated Lease Car quote" />
      </Head>
      <AdminAccount />
    </>
  );
}

export default Account;
