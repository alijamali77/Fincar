import React from "react";
import Title4 from "@/components/Common/Typography/Title4";
import { Button, Dialog } from "@material-tailwind/react";
import useApplicationForms from "@/src/hooks/useApplicationForms";
import Link from "next/link";

function ApplicationListModal({ closeModal, open, userId }) {
    const forms = useApplicationForms()

    return (
        <Dialog
            size="xs"
            open={open}
            handler={closeModal}
            className={`z-50 p-20px bg-brandWhite w-7/12 max-w-[900px] rounded-8px shadow-light gap-30px flex flex-col`}
        >

            <div className="flex flex-wrap justify-center md:flex-nowrap md:justify-between gap-10px">
                <div className="flex items-center gap-10px">
                    <Title4 className="text-brandBlue">Start an application</Title4>
                </div>
            </div>
            <div className={`flex flex-col justify-between gap-3`}>
                {forms.data?.data.forms.map(item => (
                    <Link href={`/crm/contacts/${userId}/applications/${item.id}`} className="block w-full">
                        <Button
                            className={`w-full text-center justify-center normal-case text-base bg-white shadow-sm rounded-md font-semibold border-2 border-brandBlue text-brandBlue p-2 mb-2`}>
                            {item.name}
                        </Button>
                    </Link>
                ))}
            </div>

        </Dialog>
    );
}

export default ApplicationListModal;
