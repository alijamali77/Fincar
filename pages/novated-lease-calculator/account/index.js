import Head from "next/head";
import UserAccount from "@/components/UserAccount";

function Account() {
  return (
    <>
      <Head>
        <title>Account</title>
        <meta name="description" content="Novated Lease Car quote" />
      </Head>
      <UserAccount />
    </>
  );
}

export default Account;

