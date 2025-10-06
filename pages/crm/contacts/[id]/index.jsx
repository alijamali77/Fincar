import Navbar from "@/components/Admin/Navbar/Navbar";
import H2 from "@/components/Common/Typography/H2";
import RedirectWrap from "@/components/Common/RedirectWrap";
import Back from "@/components/Common/Back";
import Head from "next/head";
import React, { useState } from "react";
import DetailsTab from "@/components/Admin/Contacts/DetailsTab";
import Tabs from "@/components/Admin/Contacts/Tabs";
import ApplicationsTab from "@/components/Admin/Contacts/ApplicationsTab";

export default function ContactDetails() {
    const [tab, setTab] = useState('customerDetails');

    const handleTabClick = value => {
        setTab(value)
    }

    return (
        <>
            <Head>
                <title>Manage Contact</title>
                <meta name="description" content="FinCar" />
            </Head>
            <Navbar />
            <main className="min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">
                <div className="container">
                    <Back />
                    <H2 className="text-brandBlue mb-30px">Manage Contact</H2>

                    <RedirectWrap admin>
                        <div className="mb-4">
                            <Tabs tab={tab} handleClick={handleTabClick} />
                        </div>
                        <div id='current-content'>
                            {tab === 'customerDetails' && <DetailsTab />}
                            {tab === 'applications' && <ApplicationsTab />}
                        </div>
                    </RedirectWrap>
                </div>
            </main>
        </>
    )
}