import FormContainer from "@/components/Common/PurchaseForm/FormContainer";
import {useState} from "react";
import removeSign from "@/src/func/removeSign";
import {useRouter} from "next/router";
import {Dialog} from "@material-tailwind/react";
import useNewQuoteForContact from "@/src/hooks/useNewQuoteForContact";

export default function AddQuoteForContactModal({closeModal, onSuccessfullyUpdatingActivity, open, contactId}) {
    const [formData, setFormData] = useState({
        avg_km: null,
        salary: null,
        make: null,
        model: null,
        variant: null,
        price: null,
        idMake: null,
        idModel: null,
        idVariant: null,
        is_ev: false,
        is_new: true,
    });
    const [openLimitModal,setOpenLimitModal] = useState(false)
    const [errorMessage,setErrorMessage] = useState("");


    const mutation = useNewQuoteForContact(contactId);

    let instantQuote = {
        make: formData.make,
        model: formData.model,
        variant: formData.variant,
        auto_make_id: formData.idMake,
        auto_model_id: formData.idModel,
        auto_variant_id: formData.idVariant,
        salary: removeSign(formData.salary),
        avg_km: removeSign(formData.avg_km),
        is_new: formData.is_new,
        is_ev: formData.is_ev,
        price: removeSign(formData.price) || null,
        contact_id: contactId
    };

    const createNewQuote = () => {
        const partner_data = JSON.parse(localStorage.getItem("partner_data"))

        if(partner_data){
            instantQuote = {
                ...instantQuote,
                partner_name:partner_data?.data?.company_name
            }
        }

        mutation.mutate(instantQuote, {
            onSuccess: (data) => {
                if (data.data) {
                    if (!data.meta.error) {
                        closeModal()
                        onSuccessfullyUpdatingActivity()
                    } else {
                        setErrorMessage(data.meta.msg);
                    }
                }
            },
            onError: (error) => {
                setOpenLimitModal(true)
                setErrorMessage(error.message)
                console.log(error);
            },
        });
    };

    return (
        <Dialog
            size="xl"
            open={open}
            handler={closeModal}
            className={`z-50 pt-0 rounded-none bg-brandWhite shadow-light gap-30px flex flex-col`}
        >
            <FormContainer
                NewQuote
                formData={formData}
                setFormData={setFormData}
                onClick={createNewQuote}
                isSaving={mutation.isLoading}
                showTrustedBy={false}
            >
                <p className="text-center text-brandBlue text-32px lg:text-45px leading-40px font-semibold font-roboto capitalize">
                    Add New Quote
                </p>
            </FormContainer>
        </Dialog>
    )
}