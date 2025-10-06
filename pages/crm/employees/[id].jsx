import Navbar from "@/components/Admin/Navbar/Navbar";
import H2 from "@/components/Common/Typography/H2";
import RedirectWrap from "@/components/Common/RedirectWrap";
import Back from "@/components/Common/Back";
import Head from "next/head";
import React, {useEffect, useMemo, useState} from "react";
import {useRouter} from "next/router";
import ModalLoading from "@/components/Common/ModalLoading";
import useViewEmployee from "@/src/hooks/useViewEmployee";
import EditEmployeeForm from "@/components/Admin/Employee/EditEmployeeForm";

export default function ContactDetails() {

    const [id, setId] = useState(null);

    const router = useRouter()

    const {
        data,
        isFetching,
        refetch,
        error,
        isLoading
    } = useViewEmployee({
        employee_id: id
    });

    useEffect(() => {
        setId(router.query.id);
    }, [router.query.id]);

    useEffect(() => {
        if (error) {
            router.push("/crm/employees");
        }
    }, [error]);

    const employee = useMemo(() => data, [data]);

    return (
        <>
            <Head>
                <title>Manage Employee</title>
                <meta name="description" content="FinCar"/>
            </Head>
            <Navbar/>
            <main className="min-h-screen bg-white flex flex-col items-center py-40px lg:py-60px">
                {
                    data && <div className="container">
                        <Back/>
                        <H2 className="text-brandBlue mb-30px">Manage Employee</H2>

                        <RedirectWrap admin>
                            <div className={'flex flex-row gap-10 justify-between'}>
                                <div className={'w-full flex flex-col gap-5'}>
                                    <EditEmployeeForm
                                        data={employee}
                                        callback={()=>{
                                            router.push("/crm/employees");
                                        }}
                                    />
                                </div>
                            </div>
                        </RedirectWrap>
                    </div>
                }
            </main>
            <ModalLoading open={isFetching} close={isFetching}/>
        </>
    )
}