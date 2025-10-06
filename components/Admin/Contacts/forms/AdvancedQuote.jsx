import Input2 from "@/components/Common/Form/Input2";
import Selective from "@/components/Common/Form/Selective/Selective";
import Selectors from "@/components/Common/Form/Selective/Selective";

function AdvancedQuote({
    className,

    setUpdatedQuoteDetails,
    updatedQuoteDetails,

    handleValue,

    removeSign,
}) {
    const employerTypes = [
        "Corporations",
        "Small businesses",
        "Non-profit organizations",
        "Government agencies",
    ];

    const lengthEmployments = [
        "Full-Time",
        "Part-Time",
    ];

    return (
        <div className="flex flex-col gap-24px">
            <div className="grid smm:grid-rows-1 smm:grid-col-1 lg:grid-cols-2 lg:grid-rows-1 gap-24px   lg:gap-10px">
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
            <Selective
                placeholder="Employer Type"
                value={updatedQuoteDetails.employer_type}
                handleValue={(option) =>
                    setUpdatedQuoteDetails((prevState) => ({
                        ...prevState,
                        employer_type: option,
                    }))
                }
                values={employerTypes}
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
                    placeholder={"Fuel Cost/litre"}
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
                        updatedQuoteDetails.annual_service_cost,
                        "Servicing/Maintenance cost"
                    )}
                    placeholder="Annual Servicing Cost"
                    onChange={(e) =>
                        setUpdatedQuoteDetails((prevState) => ({
                            ...prevState,
                            annual_service_cost: removeSign(e.target.value),
                        }))
                    }
                    inputMode="numeric"
                />
                <Input2
                    value={handleValue(
                        updatedQuoteDetails.annual_tires_cost,
                        "Tyres Cost"
                    )}
                    placeholder="Annual Tyres Cost"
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
                    placeholder="Comprehensive Insurance Cost"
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
                    placeholder="Registration/CTP Costs"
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
                    placeholder="Interest Rate"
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
                />
            </div>
        </div>
    );
}

export default AdvancedQuote;
