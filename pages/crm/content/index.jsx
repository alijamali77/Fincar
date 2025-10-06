import Title from "@/components/Common/Typography/Title";
import RedirectWrap from "@/components/Common/RedirectWrap";
import AddContentCard from "@/components/CustomizeNovatedLease/Content/AddContentCard";
import Head from "next/head";
import Navbar from "@/components/Admin/Navbar/Navbar";
import Back from "@/components/Common/Back";
import Footer from "@/components/Admin/Footer";
import withRole from "@/src/hoc/withRole";
import ContentsList from "@/components/CustomizeNovatedLease/Content/ContentsList";

function ManageContents() {

    return (
        <>
            <Head>
                <title>Add Content</title>
                <meta name="description" content="FinCar" />
            </Head>
            <Navbar />

            <main className=" min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">
                <div className="container">
                    <RedirectWrap admin>
                        <div className="flex flex-col gap-20px lg:gap-30px">
                            <Back noMargin big />

                            <div
                                className="flex flex-col gap-20px lg:gap-30px "
                                id="AdimEnquiry"
                            >
                                <div className="flex items-center justify-between">
                                    <Title className="text-brandBlue !text-left text-4xl">Manage Contents</Title>
                                </div>
                                <ContentsList/>
                            </div>
                        </div>
                    </RedirectWrap>
                </div>
            </main>
        </>
    );
}

export default withRole(ManageContents, 'content-writer');
