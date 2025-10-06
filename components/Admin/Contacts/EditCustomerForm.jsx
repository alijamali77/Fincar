import { useEffect, useState } from "react";
import ModalLoading from "@/components/Common/ModalLoading";
import ValidateField from "@/src/func/ValidateField";
import { emailRegex, phoneRegex } from "@/src/regex/Regexes";
import removeSign from "@/src/func/removeSign";
import Button from "@/components/Common/Button";
import QuoteDetails from "./forms/QuoteDetails";
import CustomerDetails from "./forms/CustomerDetails";
import useConsultants from "@/src/hooks/useConsultants";
import useStates from "@/src/hooks/useStates";
import Title from "@/components/Common/Typography/Title";
import { useRouter } from "next/router";

function EditCustomerForm({ query, setQuery, id, data, callback }) {

    const [disableUpade, setDisableUpade] = useState(true);
    const [quoteDetails, setQuoteDetails] = useState({
        make: query?.quote?.auto_make_name,
        model: query?.quote?.auto_model_name,
        variant: query?.quote?.make_model_variant_name,
    });

    const [updatedQuoteDetails, setUpdatedQuoteDetails] = useState({
        make: query?.quote?.auto_make_name,
        model: query?.quote?.auto_model_name,
        variant: query?.quote?.auto_variant_name,
    });

    const [updateCustomerDetials, setUpdateCustomerDetails] = useState({
    });
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({

    });

    useEffect(() => {
        if (data) {
            setUpdateCustomerDetails({
                ...updateCustomerDetials,
                first_name: data.first_name,
                last_name: data.last_name,
                email: data.email,
                phone: data.work_phone,
                referral_source: data.referral_source,
                state: data.state,
                post_code: data.post_code,
                finance_consultant: data.consultant || data.finance_consultant,
                fc_status: data.fc_status,
                finance_consultant_id: data.finance_consultant_id,
                delivery_date: data.delivery_date ? new Date(data.delivery_date.replace(/-/g, '/')).toLocaleDateString('en-CA') : data.delivery_date,
            });

            setUpdatedQuoteDetails({
                make: data.car_make,
                model: data.car_model,
                price: data.price,
                is_ev: data.is_ev,
                is_trade_in: data.is_trade_in,
                term_of_lease: data.term_of_lease,
                employer: data.employer,
                employer_type: data.employer_type,
                // length_employment: data.length_employment,
                fuel_cost: data.fuel_cost,
                annual_service_cost: data.annual_service_cost,
                annual_tires_cost: data.annual_tires_cost,
                roadside_assistance: data.roadside_assistance,
                registration_ctp_cost: data.registration_ctp_cost,
                interest_rate: data.interest_rate,
            })
        }
    }, [data])

    const router = useRouter();

    const consultants = useConsultants();
    const states = useStates();

    const consultantOptions = consultants.data?.data?.consultants.map(item => ({ id: item.id, name: `${item.first_name} ${item.last_name}` })) || [];
    const stateOptions = states.data?.data?.states.map(item => ({ id: item.id, name: item.state_code })) || [];

    // useEffect(() => {
    //     if (consultants.data?.data && data) {
    //         if (!updateCustomerDetials.finance_consultant_id && updateCustomerDetials.first_name) {
    //             if (data.finance_consultant) {
    //                 const found = consultants.data?.data?.consultants.find(item => (data.finance_consultant.startsWith(item.first_name)))
    //                 if (found?.id) {
    //                     setUpdateCustomerDetails({
    //                         ...updateCustomerDetials,
    //                         finance_consultant_id: found.id
    //                     })
    //                 }
    //             }
    //         }
    //     }
    // }, [consultants.data?.data, data, updateCustomerDetials])

    const handleNumbers = (number, placeholder) => {
        let value;

        value = number?.toString().replace(/[^0-9]/g, "");
        value = value?.replace(/^0\d+/, "");
        value = value?.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

        return value;
    };
    const handleNumbers2 = (number) => {
        // let [integer, fractional] = num && num.toString().split(".");
        // integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        // let value = fractional ? `${integer}.${fractional}` : integer;

        let value = number?.toString().replace(/[^0-9.]/g, "");
        value = value?.replace(/^0\d+/, "");
        value = value?.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

        return value;
    };

    const handleValue = (value, placeholder) => {
        let inputValue = handleNumbers(value, placeholder);

        switch (placeholder) {
            case "Average Annual KMs":
                inputValue = `${inputValue} KM`;
                break;
            case "Salary(before tax)":
                inputValue = `$${inputValue}`;
                break;
            case "Example Interest Rate":
                inputValue = `%${handleNumbers2(value)}`;
                break;
            default:
                inputValue = `$${value}`;
                break;
        }

        inputValue =
            inputValue === "$" ||
                inputValue === " KM" ||
                inputValue === " %" ||
                inputValue === "$ KM"
                ? ""
                : inputValue;
        return inputValue;
    };

    const handleUpdate = async () => {
        setErrors(null);

        const result = await ValidateField(
            "email",
            updateCustomerDetials.email,
            emailRegex
        );
        const result2 = await ValidateField(
            "phone number",
            updateCustomerDetials.phone,
            phoneRegex
        );

        // setErrors({
        //   email:result,
        //   mobile: result2
        // })

        // console.log(result,result2);

        const equal = false;
        // const equal =
        //     JSON.stringify(updatedQuoteDetails) === JSON.stringify(quoteDetails);

        // console.log('is equal: ', equal)

        if (equal) {
            setDisableUpade(true);
        } else {
            let access_token = localStorage.getItem("admin_token");

            let token = `Bearer ${access_token}`;

            const updateQuote = { ...updateCustomerDetials, ...updatedQuoteDetails };

            setIsLoading(true);
            fetch(
                `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/update-contact-user/${data.id}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        accept: "application/json",
                        authorization: token,
                    },
                    body: JSON.stringify(updateQuote),
                }
            )
                .then((res) => res.json())
                .then((data) => {
                    setIsLoading(false);
                    // setQuery(data.data);

                    if (!data.errors) {
                        if (callback) {
                            callback();
                        }
                    }

                    else {
                        setErrors(data.errors)
                    }

                    // router.push('/crm/contacts')
                    // if (!data.meta.error) {
                    //   setQuery(data.data.lead),
                    //     setQuoteDetails({ ...updatedQuoteDetails });
                    //   setDisableUpdate(false);
                    // } else {
                    //   setErrors(data.data);
                    // }
                })
                .catch((error) => console.log("error is:", error));
        }
    };

    return (
        <div>
            <CustomerDetails
                setUpdateCustomerDetails={setUpdateCustomerDetails}
                updateCustomerDetials={updateCustomerDetials}
                errors={errors}
                consultantOptions={consultantOptions}
                stateOptions={stateOptions}
                handleSubmit={handleUpdate}
                isByPartner={data.is_partnered}
            />
            {/* {errors &&
                Object.values(errors).map((error) => (
                <span className="text-12px text-red-600 ">{error}</span>
            ))} */}
            {/* <Button
        className="text-brandBlue bg-white border border-brandBlue  lg:order-1"
        onClick={handleUpdate}
      >
        Save changes
      </Button> */}
            <ModalLoading open={isLoading} close={isLoading} />
        </div>
    );
}

export default EditCustomerForm;
