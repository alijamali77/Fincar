import { useEffect, useState, useRef } from "react";
import ModalLoading from "@/components/Common/ModalLoading";
import Fields from "./Fields";
import Title from "@/components/Common/Typography/Title";
import { useRouter } from "next/router";
import useShowApplication from "@/src/hooks/useShowApplication";
import axios from "axios";
import { back_url } from "@/src/enviroments";
import { log } from "react-modal/lib/helpers/ariaAppHider";

function ApplicationForm() {

  const [errors, setErrors] = useState({

  });

  const [formData, setFormData] = useState({

  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConvertModal, setShowConvertModal] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  
  // Add ref to track if we're in the process of submitting/navigating
  const isNavigatingRef = useRef(false);

  const router = useRouter();

  const { id, submissionId } = router.query;

  const applicationForm = useShowApplication(submissionId);

  useEffect(() => {
    let _formData = {};

    if (applicationForm.data?.data?.submitted_form) {
      if (applicationForm.data?.data?.submitted_form.sections) {
        applicationForm.data?.data?.submitted_form.sections.forEach(section => {
          section.elements.forEach(element => {
            _formData = {
              ..._formData,
              [element.id]: {
                value: element.type === 'Dropdown' ? element.submitted_value?.option_id || null : element.submitted_value,
                type: element.type === 'Dropdown' ? 'select' : 'text'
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
      // form_id: applicationId,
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

    axios.post(`${back_url}/admin/edit-submitted-form/${submissionId}`, finalFormData, {
      headers: headers
    })
      .then(({ data }) => {
        if (!data.meta.error) {
          console.log('Form submitted successfully, navigating to contact page...');
          
          // Set navigation flag right before navigation to prevent any interference
          isNavigatingRef.current = true;
          
          // Use window.location.href for reliable navigation
          window.location.href = `/crm/contacts/${id}/applications/show/${submissionId}`;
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

  const handleConvertToNovatedLease = () => {
    setIsConverting(true);
    
    const token = localStorage.getItem("admin_token");
    
    const headers = {
      "content-type": "application/json",
      accept: "application/json",
      authorization: token ? `Bearer ${token}` : "",
    };

    const requestBody = {
      submitted_form_id: submissionId
    };

    axios.post(`${back_url}/admin/convert-consumer-to-novated-lease-form`, requestBody, {
      headers: headers
    })
      .then(({ data }) => {
        if (!data.meta.error) {
          const novatedLeaseId = data.data.novated_lease_application_id;
          window.location.href = `/crm/contacts/${id}/applications/show/${novatedLeaseId}`;
        } else {
          console.log('Conversion error: ', data.meta.msg || 'Unknown error');
          setIsConverting(false);
          setShowConvertModal(false);
        }
      })
      .catch((error) => {
        console.error('API Error during conversion:', error);
        setIsConverting(false);
        setShowConvertModal(false);
      });
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <Title className="text-brandBlue !text-left text-4xl">Submitted Form</Title>
      </div>
      <Fields
        setFormData={setFormData}
        errors={errors}
        fields={applicationForm.data?.data?.submitted_form}
        formData={formData}
        handleValue={handleValue}
        handleSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
      
      {/* Conditional button for Consumer Finance Application */}
      {applicationForm.data?.data?.submitted_form?.name === 'Consumer Finance Application' && (
        <div className="mt-6 flex justify-center">
          <button 
            className="bg-brandBlue text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200"
            onClick={() => setShowConvertModal(true)}
          >
            Convert to Novated Lease Finance Application
          </button>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConvertModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Confirm Conversion
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to create a novated lease finance application from this application?
            </p>
            <div className="flex justify-end space-x-3">
              <button
                className="px-4 py-2 text-gray-600 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors duration-200"
                onClick={() => setShowConvertModal(false)}
                disabled={isConverting}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-brandBlue text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 disabled:opacity-50"
                onClick={handleConvertToNovatedLease}
                disabled={isConverting}
              >
                {isConverting ? 'Converting...' : 'Confirm'}
              </button>
            </div>
          </div>
        </div>
      )}
      
      <ModalLoading open={applicationForm.isLoading || isConverting} close={applicationForm.isLoading || isConverting} />
    </>
  );
}

export default ApplicationForm;
