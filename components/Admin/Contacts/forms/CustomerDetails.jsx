import PersonIcon from "@/components/Icon/Person";
import Title4 from "@/components/Common/Typography/Title4";
import Input2 from "@/components/Common/Form/Input2";
import Selective from "@/components/Common/Form/Selective/Selective";
import Button from "@/components/Common/Button";
import {useContext, useEffect, useMemo} from "react";
import LogStateAccount from "@/components/context";
import useReferralSources from "@/src/hooks/useReferralSources";

function CustomerDetails({ setUpdateCustomerDetails, updateCustomerDetials, consultantOptions, stateOptions, handleSubmit, errors, createMode, isByPartner }) {
    const referralSourcesQuery = useReferralSources();
    const referralSources = useMemo(() => {
        const list = referralSourcesQuery?.data?.data?.referral_resources || [];
        return list;
    }, [referralSourcesQuery?.data]);
    const fc_status = ['Lead', 'Active', 'Fall Over', 'Dead', 'NTU', 'App Taken', 'AA/NP Sent', 'BA/SP Rec']

    const currentAdmin = useContext(LogStateAccount)?.adminAccountInfo

    useEffect(() => {
        if (! updateCustomerDetials.finance_consultant){
            if (currentAdmin && consultantOptions) {
                setUpdateCustomerDetails((prevState) => ({
                    ...prevState,
                    finance_consultant_id: currentAdmin?.admin_id,
                    finance_consultant: currentAdmin?.admin_first_name + " " + currentAdmin?.admin_last_name,
                }))
            }
        }
    }, [currentAdmin]);


    return (
        <div
            className=" p-20px rounded-8px shadow-Elevation  gap-30px flex flex-col"
            id="quoteDetails"
        >
            <div className="flex items-center justify-between">
                <div className="flex gap-10px">
                    <PersonIcon color="#265EA7" width="32" height="32" />
                    <Title4 className="text-brandBlue">Customer Details</Title4>
                </div>
                {!createMode && (
                    <Button
                        onClick={handleSubmit}
                        type="button"
                        className={"shadow-Elevation hover:bg-gray-400 rounded-4px text tracking-0.1  border border-brandBlue text-brandBlue text-14px font-roboto font-extrabold text-center px-24px h-50px flex justify-center items-center w-max"}
                    >
                        Save
                    </Button>
                )}

            </div>

            <div className="flex flex-col gap-24px">
                <div className="grid grid-cols-1 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1 gap-x-10px gap-y-24px">
                    <Input2
                        value={updateCustomerDetials.first_name}
                        placeholder="First Name"
                        onChange={(e) =>
                            setUpdateCustomerDetails((prevState) => ({
                                ...prevState,
                                first_name: e.target.value,
                            }))
                        }
                        inputMode="text"
                    />
                    <Input2
                        value={updateCustomerDetials.last_name}
                        placeholder="Last Name"
                        onChange={(e) =>
                            setUpdateCustomerDetails((prevState) => ({
                                ...prevState,
                                last_name: e.target.value,
                            }))
                        }
                        inputMode="text"
                    />
                </div>
                <div className="grid grid-cols-1 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1 gap-x-10px gap-y-24px">
                    <Input2
                        value={updateCustomerDetials.email}
                        placeholder="Email Address"
                        onChange={(e) =>
                            setUpdateCustomerDetails((prevState) => ({
                                ...prevState,
                                email: e.target.value,
                            }))
                        }
                        inputMode="text"
                    />
                    <Input2
                        value={updateCustomerDetials.phone}
                        placeholder="Phone number"
                        onChange={(e) =>
                            setUpdateCustomerDetails((prevState) => ({
                                ...prevState,
                                phone: e.target.value
                            }))
                        }
                        inputMode="numeric"
                    />
                    <Selective
                        placeholder="FC Status"
                        value={updateCustomerDetials.fc_status}
                        handleValue={(option) =>
                            setUpdateCustomerDetails((prevState) => ({
                                ...prevState,
                                fc_status: option,
                            }))
                        }
                        values={fc_status}
                    />
                    <Selective
                        placeholder="Consultant"
                        value={updateCustomerDetials.finance_consultant}
                        handleValue={(option, id) =>
                            setUpdateCustomerDetails((prevState) => ({
                                ...prevState,
                                finance_consultant_id: id,
                                finance_consultant: option
                            }))
                        }
                        values={consultantOptions}
                    />
                    <Input2
                        value={updateCustomerDetials.post_code}
                        placeholder="Postcode"
                        onChange={(e) =>
                            setUpdateCustomerDetails((prevState) => ({
                                ...prevState,
                                post_code: e.target.value.replace(/[\D]/g, "").substring(0, 4),
                            }))
                        }
                        inputMode="text"
                    />
                    <Selective
                        placeholder="State"
                        value={updateCustomerDetials.state}
                        handleValue={(optionName, optionId) => {
                            setUpdateCustomerDetails((prevState) => ({
                                ...prevState,
                                state: optionName,
                            }))
                        }

                        }
                        values={stateOptions}
                    />
                </div>
                {!isByPartner && (
                    <Selective
                        placeholder="Referral Source"
                        value={updateCustomerDetials.referral_source}
                        handleValue={(option) =>
                            setUpdateCustomerDetails((prevState) => ({
                                ...prevState,
                                referral_source: option,
                            }))
                        }
                        values={referralSources}
                    />
                )}

                <Input2
                    type="date"
                    value={updateCustomerDetials.delivery_date || "0" }
                    placeholder="Delivery Date"
                    onChange={(e) =>
                        setUpdateCustomerDetails((prevState) => ({
                            ...prevState,
                            delivery_date: e.target.value,
                        }))
                    }
                />

            </div>
            {errors &&
                Object.values(errors).map((error) => (
                    <span className="text-12px text-red-600 ">{error}</span>
                ))}
        </div>
    );
}

export default CustomerDetails;
