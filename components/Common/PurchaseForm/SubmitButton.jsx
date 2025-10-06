import {Button, Spinner} from "@material-tailwind/react";
import React from "react";

function SubmitButton({
  isSubmitClicked,
  setIsSubmitClicked,
  SEO_page,
  children,
  disabled,
  isEmpty,
  onClick,
  loading
}) {

  const handleGoogleAd = () => {
    gtag('event', 'conversion', {
      'send_to': 'AW-724501837/1D-wCKe-6e8ZEM2KvNkC',
      'value': 1.0,
      'currency': 'AUD'
    });

    console.log('g1');
  };

  const handleMicrosoftAd = () => {
    window.uetq = window.uetq || [];
    window.uetq.push('event', 'calculator_used', {});

    console.log('m1');
  };

  // const handleConvertAd = () => {
  //   window._conv_q = window._conv_q || [];
  //   window._conv_q.push(["triggerConversion", "100478171"]);

  //   console.log('c1');
  // }

  const handleClick = async () => {
    const isNotValid = await isEmpty();

    if (isNotValid) {
      setIsSubmitClicked(isSubmitClicked + 1)
    }
    else {
      handleGoogleAd();
      handleMicrosoftAd();
      // handleConvertAd();
      onClick();
    }
  };

  return (
    <div
      className={`w-full tracking-0.1 bg-brandYellow hover:bg-brandYellow-600 hover:shadow-brandButton active:shadow-none  rounded-4px shadow-brandYellow text-center`}
    >
      <button
        onClick={handleClick}
        className="cursor-pointer smm:px-14px md:px-24px py-14px text-center font-roboto text-white text-14px w-full  font-extrabold capitalize"
      >
        <span className={'flex justify-center gap-2'}>
          {loading ? <Spinner color={'white'} className={'text-brandBlue'}></Spinner> : ''}
          {SEO_page ? children : "Generate Instant Novated Lease Quote"}
        </span>
      </button>
    </div>
  );
}

export default SubmitButton;
