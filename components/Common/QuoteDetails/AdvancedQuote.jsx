import Input2 from "../Form/Input2";
import Selectors from "../Form/Selective/Selective";

import {useState} from "react";
import AreaText from "@/components/Common/Form/AreaText";
import Selective from "../Form/Selective/Selective";

function AdvancedQuote({
                           className,

                           setUpdatedQuoteDetails,
                           updatedQuoteDetails,

                           handleValue,

                           removeSign,
                           setSendEnquiry,
                           handleComment,
                           comment,
                           sendEnquiry,
                           handleUpdateButton,
                           handleSendEnquiry,
                           AdminCopy,
                       }) {

    const lengthEmployments = [
        "Full-Time",
        "Part-Time",
    ];

    return (
        <div className="flex flex-col gap-24px">
            <h5 className="text-16px font-semibold tracking-0.15 leading-24px text-brandBlack">
                Advanced quote fields
            </h5>
            <div className="grid grid-rows-2 grid-col-1 lg:grid-cols-2 lg:grid-rows-1 gap-24px   lg:gap-10px">
                <div className="block">
                    <Selectors
                        placeholder={"Term of lease (years)"}
                        value={updatedQuoteDetails.term_of_lease}
                        handleValue={(option) =>
                            setUpdatedQuoteDetails((prevState) => ({
                                ...prevState,
                                term_of_lease: String(option),
                            }))
                        }
                    />
                </div>
                <Input2
                    value={updatedQuoteDetails.employer}
                    placeholder="Employer"
                    onChange={(e) =>
                        setUpdatedQuoteDetails((prevState) => ({
                            ...prevState,
                            employer: e.target.value,
                        }))
                    }
                    inputMode="text"
                />
            </div>
            <Selectors
                placeholder="Employer Type"
                value={updatedQuoteDetails.employer_type}
                handleValue={(option) =>
                    setUpdatedQuoteDetails((prevState) => ({
                        ...prevState,
                        employer_type: option,
                    }))
                }
            />
            <div className="grid grid-cols-1 grid-rows-9 lg:grid-cols-2 lg:grid-rows-4 gap-x-10px gap-y-24px">
                <Selective
                    placeholder="Length Employment"
                    value={updatedQuoteDetails.length_employment}
                    handleValue={(option) =>
                        setUpdatedQuoteDetails((prevState) => ({
                            ...prevState,
                            length_employment: option,
                        }))
                    }
                    values={lengthEmployments}
                />
                <Input2
                    value={handleValue(updatedQuoteDetails.fuel_cost, "Fuel Cost")}
                    placeholder={"Fuel Cost (per litre/kwh)"}
                    onChange={(e) =>
                        setUpdatedQuoteDetails((prevState) => ({
                            ...prevState,
                            fuel_cost: removeSign(e.target.value),
                        }))
                    }
                    inputMode="numeric"
                />
                <Input2
                    value={handleValue(
                        updatedQuoteDetails.servicing_maintenance_cost,
                        "Servicing/Maintenance cost"
                    )}
                    placeholder="Servicing/Maintenance cost (annual)"
                    onChange={(e) =>
                        setUpdatedQuoteDetails((prevState) => ({
                            ...prevState,
                            servicing_maintenance_cost: removeSign(e.target.value),
                        }))
                    }
                    inputMode="numeric"
                />
                <Input2
                    value={handleValue(
                        updatedQuoteDetails.annual_tires_cost,
                        "Tyres Cost"
                    )}
                    placeholder="Tyres Cost (per set)"
                    onChange={(e) =>
                        setUpdatedQuoteDetails((prevState) => ({
                            ...prevState,
                            annual_tires_cost: String(removeSign(e.target.value)),
                        }))
                    }
                    inputMode="numeric"
                />
                <Input2
                    value={handleValue(
                        updatedQuoteDetails.comprehensive_insurance_cost,
                        "Comprehensive Insurance Cost"
                    )}
                    placeholder="Comprehensive Insurance Cost (annual) etc"
                    onChange={(e) =>
                        setUpdatedQuoteDetails((prevState) => ({
                            ...prevState,
                            comprehensive_insurance_cost: removeSign(e.target.value),
                        }))
                    }
                    inputMode="numeric"
                />
                <Input2
                    value={handleValue(
                        updatedQuoteDetails.roadside_assistance,
                        "Roadside Assistance"
                    )}
                    placeholder="Roadside Assistance"
                    onChange={(e) =>
                        setUpdatedQuoteDetails((prevState) => ({
                            ...prevState,
                            roadside_assistance: removeSign(e.target.value),
                        }))
                    }
                    inputMode="numeric"
                />
                <Input2
                    value={handleValue(
                        updatedQuoteDetails.registration_ctp_cost,
                        "Registration/CTP costs"
                    )}
                    placeholder="Registration/CTP costs (annual)"
                    onChange={(e) =>
                        setUpdatedQuoteDetails((prevState) => ({
                            ...prevState,
                            registration_ctp_cost: removeSign(e.target.value),
                        }))
                    }
                    inputMode="numeric"
                />
                <Input2
                    value={handleValue(
                        updatedQuoteDetails.interest_rate,
                        "Example Interest Rate"
                    )}
                    placeholder="Example Interest Rate"
                    onChange={(e) =>
                        setUpdatedQuoteDetails((prevState) => ({
                            ...prevState,
                            interest_rate: removeSign(e.target.value),
                        }))
                    }
                    handleRemove={(e) => {
                        if (e.key === "Backspace") {
                            setUpdatedQuoteDetails((prevState) => ({
                                ...prevState,
                                interest_rate: e.target.value.slice(0, -2),
                            }));
                        }
                        // console.log("avg_km",e.target.value.slice(0,-4))
                    }}
                    setSendEnquiry={setSendEnquiry}
                    handleComment={handleComment}
                    comment={comment}
                    sendEnquiry={sendEnquiry}
                    handleSendEnquiry={handleSendEnquiry}
                    handleUpdateButton={handleUpdateButton}
                    inputMode="numeric"
                    AdminCopy={AdminCopy}
                />
            </div>
            <Input2
                value={handleValue(
                    updatedQuoteDetails.residual_value,
                    "Residual Value"
                )}
                placeholder="Residual Value"
                onChange={(e) =>
                    setUpdatedQuoteDetails((prevState) => ({
                        ...prevState,
                        residual_value: +removeSign(e.target.value),
                    }))
                }
                inputMode="numeric"
            />
            <AreaText
                value={updatedQuoteDetails.comments}
                placeholder="Enquiry Details"
                onChange={(e) =>
                    setUpdatedQuoteDetails((prevState) => ({
                        ...prevState,
                        comments: e.target.value,
                    }))
                }
                inputMode="textarea"
                rows="5"
            />
        </div>
    );
}

export default AdvancedQuote;
