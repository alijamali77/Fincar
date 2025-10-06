import React, {useCallback, useContext, useEffect, useState} from "react";
import { Button, Input, Spinner, Select, Option } from "@material-tailwind/react";
import CurrencyInput from "@/components/Common/CurrencyInput";
import useFetchLeadFinance from "@/src/hooks/useFetchLeadFinance";
import useUpdateLeadFinance from "@/src/hooks/useUpdateLeadFinance";
import LogStateAccount from "@/components/context";

export const financierOptions = [
    { label: "AFS", value: "AFS" },
    { label: "Alphera", value: "Alphera" },
    { label: "Alphabet", value: "Alphabet" },
    { label: "ANZ", value: "ANZ" },
    { label: "Axsesstoday", value: "Axsesstoday" },
    { label: "BOQ", value: "BOQ" },
    { label: "Capital", value: "Capital" },
    { label: "CommBank", value: "CommBank" },
    { label: "Fleet Partners", value: "Fleet Partners" },
    { label: "Genesis", value: "Genesis" },
    { label: "Latitude Finance", value: "Latitude Finance" },
    { label: "Macquarie Bank", value: "Macquarie Bank" },
    { label: "Metro Finance", value: "Metro Finance" },
    { label: "Mildura Finance", value: "Mildura Finance" },
    { label: "Other", value: "Other" },
    { label: "Pepper Finance", value: "Pepper Finance" },
    { label: "St George", value: "St George" },
    { label: "Westpac", value: "Westpac" },
    { label: "VWFS", value: "VWFS" },
    { label: "Liberty Finance", value: "Liberty Finance" },
    { label: "Plenti", value: "Plenti" },
    { label: "Angle Finance", value: "Angle Finance" },
    { label: "Car Clarity", value: "Car Clarity" },
];

export const financeProductOptions = [
    { label: "Chattel Mortgage", value: "Chattel Mortgage" },
    { label: "Commercial Hire Purchase", value: "Commercial Hire Purchase" },
    { label: "Consumer Loan", value: "Consumer Loan" },
    { label: "Internal", value: "Internal" },
    { label: "Lease", value: "Lease" },
    { label: "Novated Lease", value: "Novated Lease" },
    { label: "Operating Lease", value: "Operating Lease" },
    { label: "Other", value: "Other" },
    { label: "Rental Agreement", value: "Rental Agreement" },
];

export const complaintsRegisterOptions = [
    { label: "Current", value: "Current" },
    { label: "Referred", value: "Referred" },
    { label: "Resolved", value: "Resolved" },
];



const formFields = [
    // First Column (1-9)
    {
        label: "Financier",
        field: "financier",
        type: "select",
        options: financierOptions
    },
    {
        label: "Term(Months)",
        field: "term",
        type: "number"
    },
    {
        label: "Residual Value",
        field: "residual_value",
        type: "currency"
    },
    {
        label: "Documents Received",
        field: "documents_received",
        type: "date"
    },
    {
        label: "Approval Date",
        field: "approval_date",
        type: "date"
    },
    {
        label: "Amount Financed",
        field: "amount_financed",
        type: "currency"
    },
    {
        label: "Finance Product",
        field: "finance_product",
        type: "select",
        options: financeProductOptions
    },
    {
        label: "Documents Sent",
        field: "document_sent",
        type: "date"
    },
    {
        label: "Complaints Register",
        field: "complaints_register",
        type: "select",
        options: complaintsRegisterOptions
    },

    // Second Column (10-18)
    {
        label: "Finance Contract Number",
        field: "finance_contract_number",
        type: "text"
    },
    {
        label: "Repayment Amount",
        field: "repayment_amount",
        type: "currency"
    },
    {
        label: "Base Rate (%)",
        field: "base_rate",
        type: "number"
    },
    {
        label: "Admin Clerk",
        field: "admin_clerk",
        type: "text"
    },
    {
        label: "Estimated Commission",
        field: "estimated_commission",
        type: "currency"
    },
    {
        label: "Approval Advice Sent",
        field: "approval_advice_sent",
        type: "date"
    },
    {
        label: "Invoice Requested",
        field: "invoice_requested",
        type: "date"
    },
    {
        label: "Payment to Dealer",
        field: "payment_to_dealer",
        type: "currency"
    },
    {
        label: "Document Fees Changed",
        field: "document_fees_changed",
        type: "currency"
    },

    // Third Column (19-26)
    {
        label: "Referred By",
        field: "referred_by",
        type: "text"
    },
    {
        label: "Fin Start Date",
        field: "fin_start_date",
        type: "date"
    },
    {
        label: "Customer Rate (%)",
        field: "customer_rate",
        type: "number"
    },
    {
        label: "Settlement Date",
        field: "settlement_date",
        type: "date"
    },
    {
        label: "1st Payment Date",
        field: "1st_payment_date",
        type: "date"
    },
    {
        label: "Finalisation Date",
        field: "finalisation_date",
        type: "date"
    },
    {
        label: "Invoice Received",
        field: "invoice_received",
        type: "date"
    },
    {
        label: "Payment to PF",
        field: "payment_to_pf",
        type: "currency"
    }
];

// Split fields into columns
const columns = [
    formFields.slice(0, 9),    // First column
    formFields.slice(9, 18),   // Second column
    formFields.slice(18)       // Third column
];

const FormField = React.memo(({ label, field, type, value, onChange, options, disabled }) => {
    const commonProps = {
        id: field,
        // label: label,
        disabled,
        className: "w-full"
    };

    switch (type) {
        case 'currency':
            return (
                <div>
                    <label className="block text-sm font-medium mb-1">
                        {label}
                    </label>
                    <div className="w-full">
                        <CurrencyInput
                            {...commonProps}
                            value={value || ""}
                            onChange={(val) => onChange(field)(val)}
                        />
                    </div>
                </div>
            );
        case 'date':
            return (
                <div>
                    <label className="block text-sm font-medium mb-1">
                        {label}
                    </label>
                    <div className="w-full">
                        <Input
                            {...commonProps}
                            type="date"
                            value={value || ""}
                            onChange={(e) => onChange(field)(e.target.value)}
                        />
                    </div>
                </div>
            );
        case 'select':
            return (
                <div>
                    <label className="block text-sm font-medium mb-1">
                        {label}
                    </label>
                    <div className="w-full">
                        <Select
                            {...commonProps}
                            value={value || ""}
                            onChange={(val) => {
                                onChange(field)(val)
                            }}
                        >
                            {options.map((option) => (
                                <Option value={option.value}>
                                    {option.label}
                                </Option>
                            ))}
                        </Select>
                    </div>
                </div>
            );
        case 'number':
            return (
                <div>
                    <label className="block text-sm font-medium mb-1">
                        {label}
                    </label>
                    <div className="w-full">
                        <Input
                            {...commonProps}
                            type="number"
                            value={value || ""}
                            onChange={(e) => onChange(field)(e.target.value)}
                        />
                    </div>
                </div>
            );
        default:
            return (
                <div>
                    <label className="block text-sm font-medium mb-1">
                        {label}
                    </label>
                    <div className="w-full">
                        <Input
                            {...commonProps}
                            type={type}
                            value={value || ""}
                            onChange={(e) => onChange(field)(e.target.value)}
                        />
                    </div>
                </div>
            );
    }
});

FormField.displayName = 'FormField';

export default function FinanceForm({leadId, isActive, contactId, refetchContact}) {
    const {
        data: finance,
        isLoading,
        error,
    } = useFetchLeadFinance({leadId, shouldFetchData: isActive });

    const [localFinance, setLocalFinance] = useState(null);

    useEffect(() => {
        if (finance) {
            setLocalFinance(finance);
        }
    }, [finance]);

    const { mutate: saveFinance, isPending: isSaving } = useUpdateLeadFinance({leadId, refetchContact});

    const handleFieldChange = useCallback((fieldName) => (value) => {
        setLocalFinance(prev => {
            if (!prev) return prev;
            return {
                ...prev,
                [fieldName]: value
            };
        });
    }, []);

    const handleSave = useCallback(() => {
        if (!localFinance) return;
        saveFinance({
            leadId,
            finance: localFinance
        });
    }, [leadId, localFinance, saveFinance]);

    // Show loading state while waiting for initial data
    const showLoading = isLoading || (!isLoading && !localFinance);

    if (error && error.response?.status !== 404) {
        return (
            <div className="flex items-center justify-center h-64 text-red-500">
                Error: {error.message}
            </div>
        );
    }

    if (!isActive) return null;

    const canUpdate = useContext(LogStateAccount)?.adminAccountInfo?.admin_permissions?.includes("manage enquiries") || false;

    return (
        <>
            {showLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
                    {formFields.flat().map((field, index) => (
                        <div key={index} className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse" />
                            <div className="h-10 bg-gray-100 rounded animate-pulse" />
                        </div>
                    ))}
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
                        {columns.map((column, colIndex) => (
                            <div key={colIndex} className="space-y-4">
                                {column.map(({label, field, type, options}) => {
                                    // console.log(field, localFinance?.[field])
                                    return (
                                        <FormField
                                            key={field}
                                            label={label}
                                            field={field}
                                            type={type}
                                            options={options}
                                            value={localFinance?.[field]}
                                            onChange={handleFieldChange}
                                            disabled={isSaving || !canUpdate}
                                        />
                                    )
                                })}
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-2 mt-6">
                        <Button
                            onClick={handleSave}
                            disabled={isSaving || !localFinance || !canUpdate}
                            className="min-w-32 h-12 px-5 justify-center align-middle text-center text-base bg-brandBlue shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {isSaving ? (
                                <div className="flex items-center gap-2">
                                    <Spinner className="h-4 w-4"/>
                                    Saving...
                                </div>
                            ) : (
                                'Save Finance Details'
                            )}
                        </Button>
                    </div>
                </>
            )}
        </>
    );
}