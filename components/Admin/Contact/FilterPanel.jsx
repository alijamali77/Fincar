import {Button, Input, Option, Select} from "@material-tailwind/react";
import React, {useContext, useEffect, useMemo, useRef, useState} from "react";
import useMakes from "@/src/hooks/useMake";
import useConsultants from "@/src/hooks/useConsultants";
import useReferralSources from "@/src/hooks/useReferralSources";
import LogStateAccount from "@/components/context";

export default function FilterContactPanel({isOpen, setIsOpen, filters, submitCallback}) {

    // states
    const [tempFilters, setTempFilters] = useState(filters)
    const [showAdvancedFilters, setShowAdvancedFilter] = useState(false)


    // fetch data
    const {
        data: Makes,
        error: errorMake,
        isFetching: isMakeFetching,
    } = useMakes('', '');
    const referralSources = useReferralSources({ endpointSuffix: 'ref-src-filter-options' });

    // ref
    const dropdown = useRef(null);

    const setTempFilter = (filterName, filterValue) => {
        setTempFilters((prevTempFilters) => {
            // Create a new object with the previous filters
            const newFilters = {...prevTempFilters};

            // Handle empty values
            if (
                filterValue === '' ||
                filterValue === null ||
                filterValue === undefined ||
                (Array.isArray(filterValue) && filterValue.length === 0)
            ) {
                delete newFilters[filterName];
            } else {
                // Ensure array structure is maintained for finance_consultant_id
                if (filterName === 'finance_consultant_id') {
                    newFilters[filterName] = Array.isArray(filterValue) ? filterValue : [filterValue];
                } else {
                    newFilters[filterName] = filterValue;
                }
            }

            return newFilters;
        });
    };

    const resetATempFilter = (filterKey) => {
        setTempFilters((prevTempFilters) => ({
            ...prevTempFilters,
            [filterKey]: '', // Reset the value of the key to an empty string
        }));
    };
    const resetAllTempFilters = () => {
        setTempFilters({});
    }

    const applyFilters = () => {
        // Remove keys with empty values
        const cleanedFilters = Object.entries(tempFilters)
            .filter(([key, value]) => value !== '' && value !== null && value !== undefined)
            .reduce((acc, [key, value]) => {
                acc[key] = value;
                return acc;
            }, {});

        submitCallback(cleanedFilters)
    }

    const makeOptions = Makes?.data.auto_makes.data.map(item => ({id: item.id, name: item.name})) || [];
    
    // Helper function to convert to title case
    const toTitleCase = (str) => {
        return str.replace(/\w\S*/g, (txt) => {
            return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
        });
    };
    
    const referralSourceOptions = useMemo(() => {
        if (!referralSources.data?.data?.referral_resources) return [];
        return referralSources.data.data.referral_resources.map(item => ({
            value: item,
            displayName: toTitleCase(item)
        }));
    }, [referralSources.data]);
    const consultants = useConsultants();

    const consultantOptions = useMemo(() => {
        const options = consultants.data ?
            consultants.data.data.consultants.map(consultant =>
                ({id: consultant.id, name: consultant.first_name + " " + consultant.last_name})
            ) :
            []
        return options.map(option => (
            <Option
                key={String(option.id)}
                value={String(option.id)}
            >
                {option.name}
            </Option>
        ))
    }, [consultants.data])

    useEffect(() => {
        let isScrolling = false;
        let scrollTimeout;

        function handleScroll() {
            isScrolling = true;
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                isScrolling = false;
            }, 100); // Reset scroll flag after 100ms of no scrolling
        }

        function handleClickOutside(event) {
            // Don't close if currently scrolling
            if (isScrolling) return;
            
            // Don't close if the dropdown ref doesn't exist
            if (!dropdown.current) return;
            
            // Don't close if the click is inside the dropdown
            if (dropdown.current.contains(event.target)) return;
            
            // Don't close if the click is on a select dropdown option that might be rendered outside
            if (event.target.closest('[role="listbox"], [role="option"], .select-option')) return;
            
            // Don't close if clicking on scrollbar area
            const clickX = event.clientX;
            const windowWidth = window.innerWidth;
            const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
            
            // If click is in the scrollbar area (typically 15-20px from right edge)
            if (clickX >= windowWidth - scrollbarWidth - 5) return;
            
            // Don't close if the target is the document/html/body (common for scrollbar clicks)
            if (event.target === document.documentElement || 
                event.target === document.body || 
                event.target === document) return;
            
            // Close the dropdown
            setIsOpen(false);
            setTempFilters(filters);
        }

        // Add event listeners only when the dropdown is open
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
            document.addEventListener("scroll", handleScroll, true);
        }

        // Cleanup listeners on unmount or when `isOpen` changes
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("scroll", handleScroll, true);
            clearTimeout(scrollTimeout);
        };
    }, [isOpen, filters]);

    const canFilterConsultants = useContext(LogStateAccount)?.adminAccountInfo?.admin_roles?.includes("super-admin") || false;

    return (
        <div className={`${isOpen ? '' : 'hidden'}`} ref={dropdown}>
            <div className={'shadow-light p-4 h-full rounded-md'}>
                <div className={'mb-2 pb-4 border-b-[1px] border-brandSky-100'}>
                    <h6 className={'font-bold text-lg'}>Filter</h6>
                </div>
                <div className={`flex flex-col justify-between gap-4 py-2`}>
                    <div className={`mainFilter flex flex-col justify-between`}>
                        <div className={`enquiryDate flex flex-col justify-between gap-2`}>
                            <div className={`flex flex-row justify-between`}>
                                <div className={`flex items-end pt-4 text-center`}>
                                    <h6 className={'font-semibold text-sm'}>Enquiry Date</h6>
                                </div>
                                <div className={`flex items-end pt-4 text-center`}>
                                    <button
                                        className={`font-bold text-brandBlue text-base`}
                                        onClick={() => {
                                            resetATempFilter('enquiry_date_start')
                                            resetATempFilter('enquiry_date_end')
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
                                    name={'enquiry_date_start'}
                                    label={'Start date'}
                                    value={tempFilters.enquiry_date_start || ''}
                                    onChange={(e) => setTempFilter('enquiry_date_start', e.target.value)}
                                />
                                <Input
                                    size={'lg'}
                                    type={'date'}
                                    className={'h-[52px]'}
                                    name={'enquiry_date_end'}
                                    label={'End date'}
                                    placeholder={'End date'}
                                    value={tempFilters.enquiry_date_end || ''}
                                    onChange={(e) => setTempFilter('enquiry_date_end', e.target.value)}
                                    min={tempFilters.enquiry_date_start}
                                />
                            </div>
                        </div>
                        <div className={`status flex flex-col justify-between gap-2`}>
                            <div className={`flex flex-row justify-between`}>
                                <div className={`flex items-end pt-4 text-center`}>
                                    <h6 className={'font-semibold text-sm'}>Status</h6>
                                </div>
                                <div className={`flex items-end pt-4 text-center`}>
                                    <button
                                        className={`font-bold text-brandBlue text-base`}
                                        onClick={() => {
                                            resetATempFilter('fc_status')
                                        }}
                                    >
                                        Reset
                                    </button>
                                </div>
                            </div>
                            <div className={`flex flex-row justify-between gap-1`}>
                                <Select
                                    value={tempFilters.fc_status}
                                    name={'fc_status'}
                                    onChange={(value) => setTempFilter('fc_status', value)}
                                    className={'h-[52px] align-middle items-center'}
                                    variant="outlined" label="Select">
                                    <Option
                                        value={'lead'}
                                    >
                                        Lead
                                    </Option>
                                    <Option
                                        value={'client'}
                                    >
                                        Client
                                    </Option>
                                    <Option
                                        value={'Active'}
                                    >
                                        Active
                                    </Option>
                                    <Option
                                        value={'Fall Over'}
                                    >
                                        Fall Over
                                    </Option>
                                    <Option
                                        value={'Dead'}
                                    >
                                        Dead
                                    </Option>
                                    <Option
                                        value={'NTU'}
                                    >
                                        NTU
                                    </Option>
                                    <Option
                                        value={'App Taken'}
                                    >
                                        App Taken
                                    </Option>
                                    <Option
                                        value={'AA/NP Sent'}
                                    >
                                        AA/NP Sent
                                    </Option>
                                    <Option
                                        value={'BA/SP Rec'}
                                    >
                                        BA/SP Rec
                                    </Option>
                                </Select>
                            </div>
                        </div>
                        {
                            canFilterConsultants &&
                            <div className={`consultant flex flex-col justify-between gap-2`}>
                                <div className={`flex flex-row justify-between`}>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <h6 className={'font-semibold text-sm'}>Consultant</h6>
                                    </div>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <button
                                            className={`font-bold text-brandBlue text-base`}
                                            onClick={() => {
                                                resetATempFilter('finance_consultant_id')
                                            }}
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                                <div className={`flex flex-row justify-between gap-1`}>
                                    {
                                        consultantOptions.length > 0 &&
                                        <Select
                                            value={tempFilters.finance_consultant_id?.[0] || ''} // Get first item from array or empty string
                                            name={'finance_consultant_id'}
                                            onChange={(value) => setTempFilter('finance_consultant_id', [value])} // Wrap in array
                                            className={'h-[52px] align-middle items-center'}
                                            variant="outlined"
                                            label="Select"
                                        >
                                            {consultantOptions}
                                        </Select>
                                    }
                                </div>
                        </div>
                        }
                        {/*<div className={`tradeIn flex flex-col justify-between gap-2`}>*/}
                        {/*    <div className={`flex flex-row justify-between`}>*/}
                        {/*        <div className={`flex items-end pt-4 text-center`}>*/}
                        {/*            <h6 className={'font-semibold text-sm'}>Trade In</h6>*/}
                        {/*        </div>*/}
                        {/*        <div className={`flex items-end pt-4 text-center`}>*/}
                        {/*            <button*/}
                        {/*                className={`font-bold text-brandBlue text-base`}*/}
                        {/*                onClick={() => resetAFieldCallback('is_trade_in')}*/}
                        {/*            >*/}
                        {/*                Reset*/}
                        {/*            </button>*/}
                        {/*        </div>*/}
                        {/*    </div>*/}
                        {/*    <div className={`flex flex-row justify-start gap-12`}>*/}
                        {/*        <Radio*/}
                        {/*            name="is_trade_in"*/}
                        {/*            label="Yes"*/}
                        {/*            value={"1"}*/}
                        {/*            checked={filters.is_trade_in === "1"}*/}
                        {/*            onChange={(e)=>onChange('is_trade_in', e.target.value)}*/}
                        {/*        />*/}
                        {/*        <Radio*/}
                        {/*            name="is_trade_in"*/}
                        {/*            label="No"*/}
                        {/*            value={"0"}*/}
                        {/*            checked={filters.is_trade_in === "0"}*/}
                        {/*            onChange={(e) => onChange('is_trade_in', e.target.value)}*/}
                        {/*        />*/}
                        {/*    </div>*/}
                        {/*</div>*/}
                        {/*<div className={`financeType flex flex-col justify-between gap-2`}>*/}
                        {/*    <div className={`flex flex-row justify-between`}>*/}
                        {/*        <div className={`flex items-end pt-4 text-center`}>*/}
                        {/*            <h6 className={'font-semibold text-sm'}>FinanceType</h6>*/}
                        {/*        </div>*/}
                        {/*        <div className={`flex items-end pt-4 text-center`}>*/}
                        {/*            <button*/}
                        {/*                className={`font-bold text-brandBlue text-base`}*/}
                        {/*                onClick={() => resetAFieldCallback('finance_type')}*/}
                        {/*            >*/}
                        {/*                Reset*/}
                        {/*            </button>*/}
                        {/*        </div>*/}
                        {/*    </div>*/}
                        {/*    <div className={`flex flex-row justify-start gap-12`}>*/}
                        {/*        <Radio*/}
                        {/*            name="finance_type"*/}
                        {/*            label="Private"*/}
                        {/*            value={"private"}*/}
                        {/*            checked={filters.finance_type === "private"}*/}
                        {/*            onChange={(e) => onChange('finance_type', e.target.value)}*/}
                        {/*        />*/}
                        {/*        <Radio*/}
                        {/*            name="finance_type"*/}
                        {/*            label="No"*/}
                        {/*            value={"no"}*/}
                        {/*            checked={filters.finance_type === "no"}*/}
                        {/*            onChange={(e) => onChange('finance_type', e.target.value)}*/}
                        {/*        />*/}
                        {/*    </div>*/}
                        {/*</div>*/}

                    </div>
                    {
                        showAdvancedFilters &&
                        <div className={`advancedFilterFilter flex flex-col justify-between`}>
                            <div className={`carMake flex flex-col justify-between gap-2`}>
                                <div className={`flex flex-row justify-between`}>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <h6 className={'font-semibold text-sm'}>Car Make</h6>
                                    </div>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <button
                                            className={`font-bold text-brandBlue text-base`}
                                            onClick={() => resetATempFilter('make')}
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                                <div className={`flex flex-row justify-between gap-1`}>
                                    <Select
                                        value={tempFilters.make}
                                        name={'make'}
                                        onChange={(value) => setTempFilter('make', value)}
                                        className={'h-[52px] align-middle items-center'}
                                        variant="outlined" label="Select">
                                        {
                                            makeOptions?.map((option) => (
                                                <Option
                                                    value={option.name}
                                                >
                                                    {option.name}
                                                </Option>
                                            ))
                                        }
                                    </Select>
                                </div>
                            </div>
                            <div className={`referralSource flex flex-col justify-between gap-2 mt-4`}>
                                <div className={`flex flex-row justify-between`}>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <h6 className={'font-semibold text-sm'}>Referral Source</h6>
                                    </div>
                                    <div className={`flex items-end pt-4 text-center`}>
                                        <button
                                            className={`font-bold text-brandBlue text-base`}
                                            onClick={() => resetATempFilter('referral_source')}
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                                <div className={`flex flex-row justify-between gap-1`}>
                                    <Select
                                        value={tempFilters.referral_source}
                                        name={'referral_source'}
                                        onChange={(value) => setTempFilter('referral_source', value)}
                                        className={'h-[52px] align-middle items-center'}
                                        variant="outlined" label="Select">
                                        {
                                            referralSourceOptions?.map((option, index) => (
                                                <Option
                                                    key={index}
                                                    value={option.value}
                                                >
                                                    {option.displayName}
                                                </Option>
                                            ))
                                        }
                                    </Select>
                                </div>
                            </div>


                            {/*<div className={`memberNo flex flex-col justify-between gap-2`}>*/}
                            {/*    <div className={`flex flex-row justify-between`}>*/}
                            {/*        <div className={`flex items-end pt-4 text-center`}>*/}
                            {/*            <h6 className={'font-semibold text-sm'}>Member No</h6>*/}
                            {/*        </div>*/}
                            {/*        <div className={`flex items-end pt-4 text-center`}>*/}
                            {/*            <button*/}
                            {/*                className={`font-bold text-brandBlue text-base`}*/}
                            {/*                onClick={() => resetAFieldCallback('member_no')}*/}
                            {/*            >*/}
                            {/*                Reset*/}
                            {/*            </button>*/}
                            {/*        </div>*/}
                            {/*    </div>*/}
                            {/*    <div className={`flex flex-row justify-between gap-1`}>*/}
                            {/*        <Input*/}
                            {/*            size={'lg'}*/}
                            {/*            className={'h-[52px]'}*/}
                            {/*            name={'member_no'}*/}
                            {/*            placeholder={'End date'}*/}
                            {/*            value={filters.member_no}*/}
                            {/*            onChange={(e) => onChange('member_no', e.target.value)}*/}
                            {/*        />*/}
                            {/*    </div>*/}
                            {/*</div>*/}

                            <div className={'inline-flex justify-between gap-2 mt-4'}>
                                <div className={`followUpDateStart flex flex-col justify-between gap-2 w-1/2`}>
                                    <div className={`flex flex-row justify-between`}>
                                        <div className={`flex items-end pt-4 text-center`}>
                                            <h6 className={'font-semibold text-sm'}>Follow Up Date</h6>
                                        </div>
                                        <div className={`flex items-end pt-4 text-center`}>

                                        </div>
                                    </div>
                                    <div className={`flex flex-row justify-between gap-1`}>
                                        <Input
                                            size={'lg'}
                                            type={'date'}
                                            className={'h-[52px]'}
                                            name={'follow_up_date_start'}
                                            label={'Start date'}
                                            value={tempFilters.follow_up_date_start || ''}
                                            onChange={(e) => setTempFilter('follow_up_date_start', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className={`followUpDateEnd flex flex-col justify-between gap-2 w-1/2`}>
                                    <div className={`flex flex-row justify-between`}>
                                        <div className={`flex items-end pt-4 text-center`}>

                                        </div>
                                        <div className={`flex items-end pt-4 text-center`}>
                                            <button
                                                className={`font-bold text-brandBlue text-base`}
                                                onClick={() => {
                                                    resetATempFilter('follow_up_date_start')
                                                    resetATempFilter('follow_up_date_end')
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
                                            name={'follow_up_date_end'}
                                            label={'End date'}
                                            value={tempFilters.follow_up_date_end || ''}
                                            onChange={(e) => setTempFilter('follow_up_date_end', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className={'inline-flex justify-between gap-2'}>
                                {/*<div className={`DeliveryDateStart flex flex-col justify-between gap-2 w-1/2`}>*/}
                                {/*    <div className={`flex flex-row justify-between`}>*/}
                                {/*        <div className={`flex items-end pt-4 text-center`}>*/}
                                {/*            <h6 className={'font-semibold text-sm'}>Delivery Date</h6>*/}
                                {/*        </div>*/}
                                {/*        <div className={`flex items-end pt-4 text-center`}>*/}

                                {/*        </div>*/}
                                {/*    </div>*/}
                                {/*    <div className={`flex flex-row justify-between gap-1`}>*/}
                                {/*        <Input*/}
                                {/*            size={'lg'}*/}
                                {/*            type={'date'}*/}
                                {/*            className={'h-[52px]'}*/}
                                {/*            name={'delivery_date_start'}*/}
                                {/*            label={'Start date'}*/}
                                {/*            value={filters.delivery_date_start}*/}
                                {/*            onChange={(e) => onChange('delivery_date_start', e.target.value)}*/}
                                {/*        />*/}

                                {/*    </div>*/}
                                {/*</div>*/}
                                {/*<div className={`DeliveryDateEnd flex flex-col justify-between gap-2 w-1/2`}>*/}
                                {/*    <div className={`flex flex-row justify-between`}>*/}
                                {/*        <div className={`flex items-end pt-4 text-center`}>*/}

                                {/*        </div>*/}
                                {/*        <div className={`flex items-end pt-4 text-center`}>*/}
                                {/*            <button*/}
                                {/*                className={`font-bold text-brandBlue text-base`}*/}
                                {/*                onClick={() => {*/}
                                {/*                    resetAFieldCallback('delivery_date_start')*/}
                                {/*                    resetAFieldCallback('delivery_date_end')*/}
                                {/*                }}*/}
                                {/*            >*/}
                                {/*                Reset*/}
                                {/*            </button>*/}
                                {/*        </div>*/}
                                {/*    </div>*/}
                                {/*    <div className={`flex flex-row justify-between gap-1`}>*/}
                                {/*        <Input*/}
                                {/*            size={'lg'}*/}
                                {/*            type={'date'}*/}
                                {/*            className={'h-[52px]'}*/}
                                {/*            name={'delivery_date_end'}*/}
                                {/*            label={'End date'}*/}
                                {/*            value={filters.delivery_date_end}*/}
                                {/*            onChange={(e) => onChange('delivery_date_end', e.target.value)}*/}
                                {/*        />*/}
                                {/*    </div>*/}
                                {/*</div>*/}
                            </div>
                        </div>
                    }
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