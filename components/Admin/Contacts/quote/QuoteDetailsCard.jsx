import React, {useState} from 'react';
import { Tabs, Tab, TabsHeader, TabsBody, TabPanel } from "@material-tailwind/react";
import { BallotOutlined, DeleteOutline } from '@mui/icons-material';
import CommissionTab from "@/components/Admin/Lead/LeadCommissionForm";
import Title4 from "@/components/Common/Typography/Title4";
import FinanceForm from "@/components/Admin/Lead/LeadFinanceForm";
import useDeleteEnquiry from "@/src/hooks/useDeleteEnquiry";

// Utility function for number formatting
const separateNumber = (number) => {
    return number?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") || "0";
};

// Header Component
const QuoteHeader = ({ lastUpdate, onDelete, onEdit }) => (
    <div className="flex flex-col md:flex-row justify-between gap-10px">
        <div className="flex items-center gap-10px">
            <BallotOutlined style={{ fontSize: 40 }} className="text-brandBlue" />
            <Title4 className="text-brandBlue">Quote Details</Title4>
        </div>
        <div className="flex flex-row items-center gap-10px">
            <p className="text-brandGray-150">Last updated: {lastUpdate}</p>
            <button
                onClick={onDelete}
                className="h-10 px-5 justify-center align-middle text-center text-base bg-white shadow-sm rounded-md normal-case font-bold border-[1px] border-brandRed text-brandRed"
            >
                <DeleteOutline />
            </button>
            <button
                onClick={onEdit}
                className="h-10 px-5 justify-center align-middle text-center text-base bg-white shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-brandBlue"
            >
                Edit
            </button>
        </div>
    </div>
);

// Details Section Component
const QuoteDetailsSection = ({ quote }) => (
    <div className="p-6">
        <div className="flex flex-col gap-4">
            <VehicleDetails quote={quote} />
            <EmploymentDetails quote={quote} />
            <CostDetails quote={quote} />
            <AdditionalDetails quote={quote} />
        </div>
    </div>
);

// Vehicle Details Component
const VehicleDetails = ({ quote }) => (
    <div className="leading-[50px]">
        <DetailRow label="Make" value={quote.auto_make_name} />
        <DetailRow label="Model" value={quote.auto_model_name} inline />
        { quote.auto_variant_id &&  <DetailRow label="Variant" value={quote.auto_variant_name} inline />}
        <DetailRow label="Price" value={`$${separateNumber(quote.price)}`} inline />
        <DetailRow label="Electric Vehicle" value={quote.is_ev ? "Yes" : "No"} />
        <DetailRow label="Average Annual KMs" value={`${separateNumber(quote.avg_km)} KM`} />
        <DetailRow label="Salary (before tax)" value={`$${separateNumber(quote.salary)}`} />
    </div>
);

// Employment Details Component
const EmploymentDetails = ({ quote }) => (
    <div className="leading-[50px]">
        <DetailRow label="Term of lease" value={quote.term_of_lease} />
        <DetailRow label="Employer" value={quote.employer} />
        <DetailRow label="Employer Type" value={quote.employer_type} />
        <DetailRow label="Length Of Employment" value={quote.length_employment} />
    </div>
);

// Cost Details Component
const CostDetails = ({ quote }) => (
    <div className="leading-[50px]">
        <DetailRow label="Fuel Cost/litre" value={`$${separateNumber(quote.fuel_cost)}`} />
        <DetailRow label="Annual Servicing Cost" value={`$${separateNumber(quote.annual_service_cost)}`} />
        <DetailRow label="Annual Tyres Cost" value={`$${separateNumber(quote.annual_tires_cost)}`} />
        <DetailRow label="Comprehensive Insurance Cost" value={`$${quote.comprehensive_insurance_cost}`} />
    </div>
);

// Additional Details Component
const AdditionalDetails = ({ quote }) => (
    <div className="leading-[50px]">
        <DetailRow label="Roadside Assistance" value={quote.roadside_assistance} />
        <DetailRow label="Registration/CTP costs" value={`$${separateNumber(quote.registration_ctp_cost)}`} />
        <DetailRow label="Interest Rate" value={`${quote.interest_rate}%`} />
        <DetailRow label="Residual Value" value={quote.residual_value} />
    </div>
);

// Detail Row Component
const DetailRow = ({ label, value, inline }) => (
    <p className={inline ? 'inline' : ''}>
        <span className="font-bold text-lg pe-2">{label}:</span>
        <span className="text-lg text-brandZinc-500">{value}</span>
        {inline && <span className="px-2" />}
    </p>
);

// Main Component
const QuoteDetailsCard = ({
                          quote,
                          refetchContactData,
                          editingItemId,
                          setEditingItemId,
                          contactId,
                          refetchContact
                      }) => {

    const [activeTab, setActiveTab] = useState("details");
    const tabs = [
        { label: "Details", value: "details", },
        { label: "Finance", value: "finance"},
        { label: "Commission", value: "commission"},
    ];

    const deleteQuoteMutation = useDeleteEnquiry({leadId: quote.id}, refetchContactData)

    const handleDelete = () => {
        // Show confirmation dialog
        if (window.confirm('Are you sure you want to delete this quote?')) {
            deleteQuoteMutation.mutate();
        }
    };

    if (deleteQuoteMutation.isLoading) {
        return (
            <div className="p-20px rounded-8px shadow-light flex items-center justify-center">
                <p>Deleting quote...</p>
            </div>
        );
    }

    if (editingItemId === quote.id) {
        return null;
    }

    return (
        <div
            className="p-20px rounded-8px shadow-light gap-30px flex flex-col"
            id="quoteDetails"
        >
            <QuoteHeader
                lastUpdate={quote.last_update}
                onDelete={handleDelete}
                onEdit={() => setEditingItemId(quote.id)}
            />

            <div className="w-full">
                <Tabs value={activeTab}>
                    <TabsHeader
                        className="bg-brandBlue bg-opacity-100 items-center"
                        indicatorProps={{
                            className: "bg-white/90 shadow-none",
                        }}
                    >
                        {tabs.map(({ label, value }) => (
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
                            <QuoteDetailsSection quote={quote} />
                        </TabPanel>
                        <TabPanel key="commission" value="commission" className="p-4">
                            <div className="p-3">
                                <CommissionTab
                                    isActive={activeTab === "commission"}
                                    leadId={quote.id}
                                />
                            </div>
                        </TabPanel>
                        <TabPanel key="finance" value="finance" className="p-4">
                            <div className="p-3">
                                <FinanceForm
                                    leadId={quote.id}
                                    isActive={activeTab === "finance"}
                                    contactId={contactId}
                                    refetchContact={refetchContact}
                                />
                            </div>
                        </TabPanel>
                    </TabsBody>
                </Tabs>
            </div>
        </div>
    );
};

export default QuoteDetailsCard;