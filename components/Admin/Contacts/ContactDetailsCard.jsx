import {PersonOutline} from "@mui/icons-material";
import Title4 from "@/components/Common/Typography/Title4";
import {Chip, Tab, TabPanel, Tabs, TabsBody, TabsHeader} from "@material-tailwind/react";
import React, {useState} from "react";
import CommissionTab from "@/components/Admin/Lead/LeadCommissionForm";
import FinanceForm from "@/components/Admin/Lead/LeadFinanceForm";
import DocumentsTable from "@/components/Admin/Lead/DocumentsTable";
import FCStatusBadge from "@/components/Admin/FCStatusBadge";

export default function ContactDetailsCard({customer, isEditingCustomer, setIsEditingCustomer}) {

    const [activeTab, setActiveTab] = useState("details");
    const tabs = [
        { label: "Details", value: "details", },
        { label: "Documents", value: "documents"},
    ];

    return (
        <div
            className={`p-20px rounded-8px shadow-light gap-30px flex flex-col`}
            id="quoteDetails"
        >
            <div className="flex justify-between gap-10px">
                <div className="flex items-center gap-10px">
                    <PersonOutline style={{fontSize: 40}}
                                   className={'text-brandBlue'}/>
                    <Title4 className="text-brandBlue">
                        <span className={`${customer.is_important_customer ? 'bg-yellow-200' : ''}`}>
                            {customer.first_name + " " + customer.last_name}
                        </span>
                    </Title4>
                </div>
                <div className="flex flex-row items-center gap-10px">
                    <button
                        onClick={() => {
                            setIsEditingCustomer(!isEditingCustomer)
                        }}
                        className="h-10 px-5 justify-center align-middle text-center text-base bg-white shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-brandBlue"
                    >
                        Edit
                    </button>
                </div>
            </div>

            <div className="w-full">
                <Tabs value={activeTab}>
                    <TabsHeader
                        className="bg-brandBlue bg-opacity-100 items-center"
                        indicatorProps={{
                            className: "bg-white/90 shadow-none",
                        }}
                    >
                        {tabs.map(({label, value}) => (
                            <Tab
                                key={value}
                                value={value}
                                onClick={() => setActiveTab(value)}
                                className={`font-bold text-white ${
                                    activeTab === value ? 'text-black' : 'text-white'
                                }`}
                            >
                                {label}
                            </Tab>
                        ))}
                    </TabsHeader>
                    <TabsBody>
                        <TabPanel key="details" value="details" className="p-4">
                            <ContactDetailsTab customer={customer}/>
                        </TabPanel>
                        <TabPanel key="documents" value="documents" className="">
                            <div className="p-3">
                                <DocumentsTable
                                    contactId={customer.id}
                                    isActive={activeTab === "documents"}
                                />
                            </div>
                        </TabPanel>
                    </TabsBody>
                </Tabs>
            </div>
        </div>
    )
}

function ContactDetailsTab({customer}){
    return (
        <div className={'flex flex-row gap-4'}>
            <div className={'relative flex flex-col w-1/2 gap-4'}>
                <div className="leading-[50px]">
                    <p className="break-words">
                                                    <span
                                                        className="font-bold text-lg pe-2">Email Address</span>
                        <span
                            className="text-lg text-brandZinc break-all">{customer.email}</span>
                    </p>

                    <p>
                                                    <span
                                                        className="font-bold text-lg pe-2">Phone Number</span>
                        <span
                            className="text-lg text-brandZinc">{customer.phone}</span>
                    </p>
                    <p>
                                                    <span
                                                        className="font-bold text-lg pe-2">Location</span>
                        <span
                            className="text-lg text-brandZinc">{customer.state}  {customer.post_code}</span>
                    </p>
                    <p>
                                                    <span
                                                        className="font-bold text-lg pe-2">Follow Up Date</span>
                        <span
                            className="text-lg text-brandZinc">{customer.follow_up_date}</span>
                    </p>
                </div>

            </div>
            <div className={'flex flex-col gap-4'}>
                <div className={'leading-[50px]'}>
                                                <span className={'inline-flex items-center justify-center'}>
                                                    <span className={'h-full font-bold text-brandZinc text-lg pe-2'}>FC Status</span>
                                                    <FCStatusBadge status={customer.fc_status} />
                                                </span>
                    <p>
                                                    <span
                                                        className={'font-bold text-lg pe-2'}>Consultant</span><span
                        className={'text-lg text-brandZinc'}>{customer.consultant}</span>
                    </p>
                    <p>
                                                    <span
                                                        className={'font-bold text-lg pe-2'}>Delivery Date</span><span
                        className={'text-lg text-brandZinc'}>{customer.delivery_date}</span>
                    </p>
                    <p>
                                                    <span
                                                        className="font-bold text-lg pe-2">Referral Source</span>
                        <span
                            className="text-lg text-brandZinc">{customer.referer}</span>
                    </p>
                    <p>
                                                    <span
                                                        className="font-bold text-lg pe-2">Content Writer</span>
                        <span
                            className="text-lg text-brandZinc">{customer.assign_writer_role ? "Yes" : "No"}</span>
                    </p>
                </div>
            </div>
        </div>
    )
}