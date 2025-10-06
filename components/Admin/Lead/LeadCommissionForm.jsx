import { Button, Input, Spinner } from "@material-tailwind/react";
import React, {useCallback, useContext, useEffect, useMemo, useState} from "react";
import CurrencyInput from "@/components/Common/CurrencyInput";
import useFetchLeadCommissions from "@/src/hooks/useFetchLeadCommissions";
import useUpdateLeadCommission from "@/src/hooks/useUpdateLeadCommission";
import LogStateAccount from "@/components/context";

const formFields = [
    [
        {
            label: "Comprehensive Insurance Commission",
            field: "comprehensive_insurance_commission"
        },
        {
            label: "Finance Commission",
            field: "finance_commission"
        },
        {
            label: "Origination Fee",
            field: "origination_fee"
        }
    ],
    [
        {
            label: "Vehicle Commission",
            field: "vehicle_commission"
        },
        {
            label: "Brokerage Commission",
            field: "brokerage_commission"
        }
    ],
    [
        {
            label: "Aftermarket Sale Price",
            field: "aftermarket_sale_price"
        },
        {
            label: "Aftermarket Cost Price",
            field: "aftermarket_cost_price"
        },
        {
            label: "Aftermarket Margin",
            field: "aftermarket_margin"
        }
    ]
];

const FormField = React.memo(({ label, field, value, onChange, isLoading, disabled }) => {
    return (
        <div>
            <label className="block text-sm font-medium mb-1">
                {label}
            </label>
            {isLoading ? (
                <div className="w-full h-10 bg-gray-100 animate-pulse rounded" />
            ) : (
                <CurrencyInput
                    value={value}
                    onChange={onChange}
                    className="w-full"
                    disabled={disabled}
                />
            )}
        </div>
    );
});

FormField.displayName = 'FormField';

export default function CommissionTab({ leadId, isActive }) {
    const {
        data: commission,
        isLoading,
        error,
    } = useFetchLeadCommissions({ leadId, shouldFetchData: isActive });

    const [localCommission, setLocalCommission] = useState(null);

    useEffect(() => {
        if (commission) {
            setLocalCommission(commission);
        }
    }, [commission]);

    const { mutate: saveCommission, isPending: isSaving } = useUpdateLeadCommission(leadId);

    const totalDealCommission = useMemo(() => {
        if (!localCommission) return "0.00";

        const values = [
            localCommission.comprehensive_insurance_commission,
            localCommission.LTICommission,
            localCommission.WarrantyCommision,
            localCommission.vehicle_commission,
            localCommission.MyInsuranceCommission,
            localCommission.GapInsuranceCommission,
            localCommission.finance_commission,
            localCommission.origination_fee,
            localCommission.brokerage_commission
        ];

        const total = values.reduce((sum, value) => {
            const numValue = typeof value === 'string' ? parseFloat(value) : value;
            return sum + (numValue || 0);
        }, 0);

        return total.toFixed(2);
    }, [localCommission]);

    const handleFieldChange = useCallback((fieldName) => (value) => {
        setLocalCommission(prev => ({
            ...prev,
            [fieldName]: value
        }));
    }, []);

    const handleSave = useCallback(() => {
        if (!localCommission) return;
        saveCommission({
            leadId,
            commission: localCommission
        });
    }, [leadId, localCommission, saveCommission]);

    // Show loading state while waiting for initial data
    const showLoading = isLoading || (!isLoading && !localCommission);

    if (error && error.response?.status !== 404) {
        return (
            <div className="flex items-center justify-center h-64 text-red-500">
                Error: {error.message}
            </div>
        );
    }

    const canUpdate = useContext(LogStateAccount)?.adminAccountInfo?.admin_permissions?.includes("manage enquiries") || false;

    return (
        <form onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
                {formFields.map((column, columnIndex) => (
                    <div key={columnIndex} className="space-y-4">
                        {column.map(({ label, field }) => (
                            <FormField
                                key={field}
                                label={label}
                                field={field}
                                value={localCommission?.[field] ?? 0}
                                onChange={handleFieldChange(field)}
                                isLoading={showLoading}
                                disabled={!canUpdate}
                            />
                        ))}
                        {columnIndex === 1 && (
                            <div>
                                <label className="block text-sm font-black text-black mb-1">
                                    Total Deal Commission
                                </label>
                                {showLoading ? (
                                    <div className="w-full h-10 bg-gray-100 animate-pulse rounded" />
                                ) : (
                                    <Input
                                        type="text"
                                        icon="$"
                                        className="w-full items-center font-black text-black"
                                        value={totalDealCommission.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                                        autoComplete="off"
                                        readOnly
                                        disabled
                                    />
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="flex gap-2 mt-6">
                <Button
                    onClick={handleSave}
                    disabled={isSaving || showLoading || !canUpdate}
                    className="min-w-32 h-12 px-5 justify-center align-middle text-center text-base bg-brandBlue shadow-sm rounded-md normal-case font-bold border-[1px] border-brandBlue text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    {isSaving ? (
                        <div className="flex items-center gap-2">
                            <Spinner className="h-4 w-4" />
                            Saving...
                        </div>
                    ) : (
                        'Save Commission'
                    )}
                </Button>
            </div>
        </form>
    );
}