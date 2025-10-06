import { useEffect, useState } from "react";
import ModalLoading from "@/components/Common/ModalLoading";
import ValidateField from "@/src/func/ValidateField";
import { emailRegex, phoneRegex } from "@/src/regex/Regexes";
import removeSign from "@/src/func/removeSign";
import QuoteDetails from "./forms/QuoteDetails";
import { useRouter } from "next/router";

function EditQuoteForm({ query, setQuery, id, data, contactId, callback }) {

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

    const [isUsedCarCheckbox, setIsUsedCarCheckbox] = useState(false);

    useEffect(() => {
        if (data && !updateCustomerDetials.first_name) {

            setUpdateCustomerDetails({
                first_name: data.first_name,
                last_name: data.last_name,
                email: data.email,
                phone: data.work_phone,
                referral_source: data.referral_source,
                state: data.state,
                post_code: data.post_code,
                finance_consultant: data.consaultant,
                fc_status: data.fc_status
            });

            setUpdatedQuoteDetails({
                make: data.auto_make_name,
                model: data.auto_model_name,
                variant: data.auto_variant_name,
                auto_make_id: data.auto_make_id,
                auto_model_id: data.auto_model_id,
                auto_variant_id: data.auto_variant_id,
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
                length_employment: data.length_employment,
                comprehensive_insurance_cost: data.comprehensive_insurance_cost
            })

            setIsUsedCarCheckbox(!data.auto_variant_id)
        }
    }, [data])

    const router = useRouter();

    // const consultantOptions = useMemo(()=>consultants)

    // const handleUpdateButton = (open, loading) => {
    //   const quoteDetails = document.getElementById("quoteDetails");
    //   let sendComment = {
    //     comments: comment,
    //   };

    //   if (disableUpade) {
    //     quoteDetails.scrollIntoView({ behavior: "smooth" });
    //   } else {
    //     const token = `Bearer ${localStorage.getItem("access_token")}`;
    //     loading(true);
    //     fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/quote-add-comments`, {
    //       method: "POST",
    //       headers: {
    //         "content-type": "application/json",
    //         authorization: token,
    //       },
    //       body: JSON.stringify(sendComment),
    //     })
    //       .then((responsive) => responsive.json())
    //       .then((data) => {
    //         loading(false);
    //         if (!data.meta.error) {
    //           open(true);
    //           setDisableUpade(true);
    //         } else {
    //           console.log("error is:", data.meta.error);
    //         }
    //       })
    //       .catch((error) => console.log("error is:", error));
    //   }
    // };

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

        const equal =
            JSON.stringify(updatedQuoteDetails) === JSON.stringify(quoteDetails);

        if (equal) {
            setDisableUpade(true);
        } else {
            let access_token = localStorage.getItem("admin_token");

            let token = `Bearer ${access_token}`;

            const updateQuote = { ...updateCustomerDetials, ...updatedQuoteDetails };

            console.log('updateQuote: ', updateQuote);

            setIsLoading(true);
            fetch(
                `${process.env.NEXT_PUBLIC_LOCAL_BACKEND_URL}/admin/update-contact-quote/${contactId}/${data.id}`,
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
                    if(!data.errors) {
                        console.log('callback is about to call if exists')
                        if(callback) {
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
            <QuoteDetails
                quoteDetails={quoteDetails}
                setQuoteDetails={setQuoteDetails}
                setUpdatedQuoteDetails={setUpdatedQuoteDetails}
                updatedQuoteDetails={updatedQuoteDetails}
                isUsedCarCheckbox={isUsedCarCheckbox}
                setIsUsedCarCheckbox={setIsUsedCarCheckbox}
                setErrors={setErrors}
                handleValue={handleValue}
                removeSign={removeSign}
                handleSubmit={handleUpdate}
                errors={errors}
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

export default EditQuoteForm;
