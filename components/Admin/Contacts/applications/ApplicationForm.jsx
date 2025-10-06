import { useEffect, useState, useRef } from "react";
import ModalLoading from "@/components/Common/ModalLoading";
import ValidateField from "@/src/func/ValidateField";
import { emailRegex, phoneRegex } from "@/src/regex/Regexes";
import Fields from "./Fields";
import Title from "@/components/Common/Typography/Title";
import { useRouter } from "next/router";
import useApplicationForm from "@/src/hooks/useApplicationForm";
import { back_url } from "@/src/enviroments";
import axios from "axios";

function ApplicationForm() {

  // const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({

  });

  const [formData, setFormData] = useState({

  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Add ref to track if we're in the process of submitting/navigating
  const isNavigatingRef = useRef(false);

  const router = useRouter();

  const { id, applicationId } = router.query;

  const applicationForm = useApplicationForm(applicationId);

  useEffect(() => {
    let _formData = {};

    if (applicationForm.data?.data?.form) {
      if (applicationForm.data?.data?.form.sections) {
        applicationForm.data?.data?.form.sections.forEach(section => {
          section.elements.forEach(element => {
            _formData = {
              ..._formData,
              [element.id]: {
                value: null,
                type: element.type === 'Dropdown' || element.type === 'Checkbox' ? 'select' : 'text'
              }
            }
          })
        })
        setFormData(_formData);
      }
      else {
        // Only redirect if form sections are missing and we're not in submission process
        if (!isSubmitting) {
          router.push('/crm/contacts');
        }
      }
    }

  }, [applicationForm.data, isSubmitting])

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

  const handleValue = (value, type) => {
    if (!value) return null;
    let inputValue = handleNumbers(value);

    switch (type) {
      case "km":
        inputValue = `${inputValue} KM`;
        break;
      case "currency":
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

  const handleSubmit = () => {
    // Prevent multiple submissions
    if (isSubmitting) {
      console.log('Submission already in progress, ignoring...');
      return;
    }
    
    console.log('Starting form submission...');
    
    const entries = Object.entries(formData);
    const finalized = entries.map(item => {
      if (item[1].type === 'text') {
        return {
          element_id: item[0],
          text_value: item[1].value
        }
      }

      if (item[1].type === 'select') {
        return {
          element_id: item[0],
          option_ids: item[1].value ? [item[1].value] : []
        }
      }
    })

    const finalFormData = {
      form_id: applicationId,
      user_id: id,
      elements: finalized
    }

    console.log('finalFormData: ', finalFormData)

    const token = localStorage.getItem("admin_token");

    const headers = {
      "content-type": "application/json",
      accept: "application/json",
      authorization: token ? `Bearer ${token}` : "",
    };

    setIsSubmitting(true);

    axios.post(`${back_url}/admin/submit-form`, finalFormData, {
      headers: headers
    })
      .then(({ data }) => {
        if (!data.meta.error) {
          console.log('Form submitted successfully, navigating to contact page...');
          
          // Set navigation flag right before navigation to prevent any interference
          isNavigatingRef.current = true;
          
          // Determine created submission ID from response, then navigate to show page
          const createdSubmissionId =
            (data && (
              // Common locations for returned submission id
              data.id ||
              (data.data && (
                data.data.id ||
                (data.data.form && data.data.form.id) ||
                data.data.submission_id ||
                data.data.submitted_form_id ||
                (data.data.submitted_form && data.data.submitted_form.id) ||
                data.data.submitted_form_data_id
              ))
            )) || null;

          // Use window.location.href for reliable navigation
          if (createdSubmissionId) {
            window.location.href = `/crm/contacts/${id}/applications/show/${createdSubmissionId}`;
          } else {
            window.location.href = `/crm/contacts/${id}`; // Fallback
          }
        } else {
          console.log('Form submission error: ', data.meta.msg || 'Unknown error');
          setIsSubmitting(false);
        }
      })
      .catch((error) => {
        console.error('API Error during form submission:', error);
        setIsSubmitting(false);
      });
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <Title className="text-brandBlue !text-left text-4xl">Submit Form</Title>
      </div>
      <Fields
        setFormData={setFormData}
        errors={errors}
        fields={applicationForm.data?.data?.form}
        formData={formData}
        handleValue={handleValue}
        handleSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
      <ModalLoading open={applicationForm.isLoading} close={applicationForm.isLoading} />
    </>
  );
}

export default ApplicationForm;
