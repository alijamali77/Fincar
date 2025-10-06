import { Button, Input, Option, Select } from "@material-tailwind/react";
import React, { useContext, useEffect, useRef, useState } from "react";
import LogStateAccount from "@/components/context";
import CurrencyInput from "@/components/Common/CurrencyInput";
import {
    complaintsRegisterOptions,
    financeProductOptions,
    financierOptions
} from "@/components/Admin/Lead/LeadFinanceForm";

export default function LeadFinanceFilterPanel({ isOpen, setIsOpen, filters, submitCallback }) {
    // states
    const [tempFilters, setTempFilters] = useState(filters);
    const [showAdvancedFilters, setShowAdvancedFilter] = useState(false);

    // ref
    const dropdown = useRef(null);

    const setTempFilter = (filterName, filterValue) => {
        setTempFilters((prevTempFilters) => {
            // Create a new object with the previous filters
            const newFilters = { ...prevTempFilters };

            // Handle empty values
            if (
                filterValue === '' ||
                filterValue === null ||
                filterValue === undefined ||
                (Array.isArray(filterValue) && filterValue.length === 0)
            ) {
                delete newFilters[filterName];
            } else {
                newFilters[filterName] = filterValue;
            }

            return newFilters;
        });
    };

    const resetATempFilter = (filterKey) => {
        setTempFilters((prevTempFilters) => {
            const newFilters = { ...prevTempFilters };
            delete newFilters[filterKey];
            return newFilters;
        });
    };

    const resetAllTempFilters = () => {
        setTempFilters({});
    };

    const applyFilters = () => {
        // Remove keys with empty values
        const cleanedFilters = Object.entries(tempFilters)
            .filter(([key, value]) => value !== '' && value !== null && value !== undefined)
            .reduce((acc, [key, value]) => {
                acc[key] = value;
                return acc;
            }, {});

        submitCallback(cleanedFilters);
    };

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdown.current && !dropdown.current.contains(event.target)) {
                setIsOpen(false);
                setTempFilters(filters);
            }
        }

        // Add event listener only when the dropdown is open
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        // Cleanup listener on unmount or when `isOpen` changes
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, filters]);

    const canUpdate = useContext(LogStateAccount)?.adminAccountInfo?.admin_permissions?.includes("manage enquiries") || false;

    if (!isOpen)
        return null

    return (
        <div className={'w-full md:w-[500px]'}>
            <div className={'shadow-light p-4 h-full rounded-md'}>
                <div className={'mb-2 pb-4 border-b-[1px] border-brandSky-100'}>
                    <h6 className={'font-bold text-lg'}>Finance Filters</h6>
                </div>
                <div className={`flex flex-col justify-between gap-4 py-2`}>
                    <div className={`mainFilter flex flex-col justify-between`}>
                        {/* Financier Filter */}
                        <div className={`financier flex flex-col justify-between gap-2`}>
                            <div className={`flex flex-row justify-between`}>
                                <div className={`flex items-end text-center`}>
                                    <h6 className={'font-semibold text-sm'}>Financier</h6>
                                </div>
                                <div className={`flex items-end text-center`}>
                                    <button
                                        className={`font-bold text-brandBlue text-base`}
                                        onClick={() => resetATempFilter('financier')}
                                    >
                                        Reset
                                    </button>
                                </div>
                            </div>
                            <div className={`flex flex-row justify-between gap-1`}>
                                <Select
                                    value={tempFilters.financier || ''}
                                    name={'financier'}
                                    onChange={(value) => setTempFilter('financier', value)}
                                    className={'h-[52px] align-middle items-center'}
                                    variant="outlined"
                                    label="Select Financier"
                                >
                                    {financierOptions.map((option) => (
                                        <Option key={option.value} value={option.value}>
                                            {option.label}
                                        </Option>
                                    ))}
                                </Select>
                            </div>
                        </div>

                        {/* Finance Product Filter */}
                        <div className={`financeProduct flex flex-col justify-between gap-2`}>
                            <div className={`flex flex-row justify-between`}>
                                <div className={`flex items-end pt-4 text-center`}>
                                    <h6 className={'font-semibold text-sm'}>Finance Product</h6>
                                </div>
                                <div className={`flex items-end pt-4 text-center`}>
                                    <button
                                        className={`font-bold text-brandBlue text-base`}
                                        onClick={() => resetATempFilter('finance_product')}
                                    >
                                        Reset
                                    </button>
                                </div>
                            </div>
                            <div className={`flex flex-row justify-between gap-1`}>
                                <Select
                                    value={tempFilters.finance_product || ''}
                                    name={'finance_product'}
                                    onChange={(value) => setTempFilter('finance_product', value)}
                                    className={'h-[52px] align-middle items-center'}
                                    variant="outlined"
                                    label="Select Product"
                                >
                                    {financeProductOptions.map((option) => (
                                        <Option key={option.value} value={option.value}>
                                            {option.label}
                                        </Option>
                                    ))}
                                </Select>
                            </div>
                        </div>

                        {/* Amount Financed Range */}
                        <div className={`amountFinanced flex flex-col justify-between gap-2`}>
                            <div className={`flex flex-row justify-between`}>
                                <div className={`flex items-end pt-4 text-center`}>
                                    <h6 className={'font-semibold text-sm'}>Amount Financed</h6>
                                </div>
                                <div className={`flex items-end pt-4 text-center`}>
                                    <button
                                        className={`font-bold text-brandBlue text-base`}
                                        onClick={() => {
                                            resetATempFilter('amount_financed_min');
                                            resetATempFilter('amount_financed_max');
                                        }}
                                    >
                                        Reset
                                    </button>
                                </div>
                            </div>
                            <div className={`flex flex-row justify-between gap-1`}>
                                <div className="w-1/2">
                                    <CurrencyInput
                                        id="amount_financed_min"
                                        value={tempFilters.amount_financed_min || ""}
                                        onChange={(val) => setTempFilter('amount_financed_min', val)}
                                        className="w-full"
                                        label="Min Amount"
                                    />
                                </div>
                                <div className="w-1/2">
                                    <CurrencyInput
                                        id="amount_financed_max"
                                        value={tempFilters.amount_financed_max || ""}
                                        onChange={(val) => setTempFilter('amount_financed_max', val)}
                                        className="w-full"
                                        label="Max Amount"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {showAdvancedFilters && (
                        <div className={`advancedFilterFilter flex flex-col justify-between`}>
                            {/* Settlement Date Range */}
                            <div className={`settlementDate flex flex-col justify-between gap-2`}>
                                <div className={`flex flex-row justify-between`}>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <h6 className={'font-semibold text-sm'}>Settlement Date</h6>
                                    </div>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <button
                                            className={`font-bold text-brandBlue text-base`}
                                            onClick={() => {
                                                resetATempFilter('settlement_date_start');
                                                resetATempFilter('settlement_date_end');
                                            }}
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                                <div className={`flex flex-row justify-between gap-1`}>
                                    <Input
                                        size={'lg'}
                                        type={'date'}
                                        className={'h-[52px]'}
                                        name={'settlement_date_start'}
                                        label={'Start date'}
                                        value={tempFilters.settlement_date_start || ''}
                                        onChange={(e) => setTempFilter('settlement_date_start', e.target.value)}
                                    />
                                    <Input
                                        size={'lg'}
                                        type={'date'}
                                        className={'h-[52px]'}
                                        name={'settlement_date_end'}
                                        label={'End date'}
                                        placeholder={'End date'}
                                        value={tempFilters.settlement_date_end || ''}
                                        onChange={(e) => setTempFilter('settlement_date_end', e.target.value)}
                                        min={tempFilters.settlement_date_start}
                                    />
                                </div>
                            </div>

                            {/* Term Range */}
                            <div className={`term flex flex-col justify-between gap-2`}>
                                <div className={`flex flex-row justify-between`}>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <h6 className={'font-semibold text-sm'}>Term (Months)</h6>
                                    </div>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <button
                                            className={`font-bold text-brandBlue text-base`}
                                            onClick={() => {
                                                resetATempFilter('term_min');
                                                resetATempFilter('term_max');
                                            }}
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                                <div className={`flex flex-row justify-between gap-1`}>
                                    <Input
                                        size={'lg'}
                                        type={'number'}
                                        className={'h-[52px]'}
                                        name={'term_min'}
                                        label={'Min Term'}
                                        value={tempFilters.term_min || ''}
                                        onChange={(e) => setTempFilter('term_min', e.target.value)}
                                    />
                                    <Input
                                        size={'lg'}
                                        type={'number'}
                                        className={'h-[52px]'}
                                        name={'term_max'}
                                        label={'Max Term'}
                                        value={tempFilters.term_max || ''}
                                        onChange={(e) => setTempFilter('term_max', e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Complaints Register */}
                            <div className={`complaintsRegister flex flex-col justify-between gap-2`}>
                                <div className={`flex flex-row justify-between`}>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <h6 className={'font-semibold text-sm'}>Complaints Register</h6>
                                    </div>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <button
                                            className={`font-bold text-brandBlue text-base`}
                                            onClick={() => resetATempFilter('complaints_register')}
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                                <div className={`flex flex-row justify-between gap-1`}>
                                    <Select
                                        value={tempFilters.complaints_register || ''}
                                        name={'complaints_register'}
                                        onChange={(value) => setTempFilter('complaints_register', value)}
                                        className={'h-[52px] align-middle items-center'}
                                        variant="outlined"
                                        label="Select Status"
                                    >
                                        {complaintsRegisterOptions.map((option) => (
                                            <Option key={option.value} value={option.value}>
                                                {option.label}
                                            </Option>
                                        ))}
                                    </Select>
                                </div>
                            </div>

                            {/* Approval Date Range */}
                            <div className={`approvalDate flex flex-col justify-between gap-2`}>
                                <div className={`flex flex-row justify-between`}>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <h6 className={'font-semibold text-sm'}>Approval Date</h6>
                                    </div>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <button
                                            className={`font-bold text-brandBlue text-base`}
                                            onClick={() => {
                                                resetATempFilter('approval_date_start');
                                                resetATempFilter('approval_date_end');
                                            }}
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                                <div className={`flex flex-row justify-between gap-1`}>
                                    <Input
                                        size={'lg'}
                                        type={'date'}
                                        className={'h-[52px]'}
                                        name={'approval_date_start'}
                                        label={'Start date'}
                                        value={tempFilters.approval_date_start || ''}
                                        onChange={(e) => setTempFilter('approval_date_start', e.target.value)}
                                    />
                                    <Input
                                        size={'lg'}
                                        type={'date'}
                                        className={'h-[52px]'}
                                        name={'approval_date_end'}
                                        label={'End date'}
                                        placeholder={'End date'}
                                        value={tempFilters.approval_date_end || ''}
                                        onChange={(e) => setTempFilter('approval_date_end', e.target.value)}
                                        min={tempFilters.approval_date_start}
                                    />
                                </div>
                            </div>

                            {/* Customer Rate Range */}
                            <div className={`customerRate flex flex-col justify-between gap-2`}>
                                <div className={`flex flex-row justify-between`}>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <h6 className={'font-semibold text-sm'}>Customer Rate (%)</h6>
                                    </div>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <button
                                            className={`font-bold text-brandBlue text-base`}
                                            onClick={() => {
                                                resetATempFilter('customer_rate_min');
                                                resetATempFilter('customer_rate_max');
                                            }}
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                                <div className={`flex flex-row justify-between gap-1`}>
                                    <Input
                                        size={'lg'}
                                        type={'number'}
                                        className={'h-[52px]'}
                                        name={'customer_rate_min'}
                                        label={'Min Rate'}
                                        value={tempFilters.customer_rate_min || ''}
                                        onChange={(e) => setTempFilter('customer_rate_min', e.target.value)}
                                    />
                                    <Input
                                        size={'lg'}
                                        type={'number'}
                                        className={'h-[52px]'}
                                        name={'customer_rate_max'}
                                        label={'Max Rate'}
                                        value={tempFilters.customer_rate_max || ''}
                                        onChange={(e) => setTempFilter('customer_rate_max', e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Admin Clerk */}
                            <div className={`adminClerk flex flex-col justify-between gap-2`}>
                                <div className={`flex flex-row justify-between`}>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <h6 className={'font-semibold text-sm'}>Admin Clerk</h6>
                                    </div>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <button
                                            className={`font-bold text-brandBlue text-base`}
                                            onClick={() => resetATempFilter('admin_clerk')}
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                                <div className={`flex flex-row justify-between gap-1`}>
                                    <Input
                                        size={'lg'}
                                        className={'h-[52px]'}
                                        name={'admin_clerk'}
                                        label={'Admin Clerk'}
                                        value={tempFilters.admin_clerk || ''}
                                        onChange={(e) => setTempFilter('admin_clerk', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    <Button
                        onClick={() => setShowAdvancedFilter(prevState => !prevState)}
                        className={`text-center normal-case text-base bg-white shadow-sm rounded-md font-semibold border-2 border-brandBlue text-brandBlue p-2 mb-2`}>
                        {showAdvancedFilters ? 'Hide Advanced' : 'Show Advanced'}
                    </Button>
                </div>
                <div className={`flex items-end border-t-[1px] pt-4 border-[#D5E3FF]`}>
                    <div className={`flex flex-row justify-between items-center w-full`}>
                        <button
                            className={'font-bold text-base text-brandBlue'}
                            onClick={() => resetAllTempFilters()}
                        >
                            Reset All
                        </button>
                        <Button
                            className={`bg-brandBlue rounded-md text-white`}
                            onClick={(e) => applyFilters()}
                        >
                            Apply Now
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )

}