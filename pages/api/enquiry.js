// const handler = (req, res) => {
//     if (req.method === "POST") {
//       try {
//         fetch("https://www.google.com/recaptcha/api/siteverify", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/x-www-form-urlencoded",
//           },
//           body: `secret=6LeqGTcpAAAAAL10_5T5Qd659D_ZUWePUS5N0YOE&response=${req.body.gRecaptchaToken}`,
//         })
//           .then((reCaptchaRes) => reCaptchaRes.json())
//           .then((reCaptchaRes) => {
//             console.log(
//               reCaptchaRes,
//               "Response from Google reCaptcha verification API"
//             );
//             if (reCaptchaRes.data.success) {
//               // Save data to the database from here
//               res.status(200).json({
//                 status: "success",
//                 message: "Enquiry submitted successfully",
//                 score: reCaptchaRes?.score
//               });
//             } else {
//               res.status(200).json({
//                 status: "failure",
//                 message: "Google ReCaptcha Failure",
//                 score: reCaptchaRes?.score
//               });
//             }
//           });
//       } catch (err) {
//         res.status(405).json({
//           status: "failure",
//           message: "Error submitting the enquiry form",
//         });
//       }
//     } else {
//       res.status(405);
//       res.end();
//     }
//   };
  
//   export default handler;


// pages/api/recaptcha.js

import axios from 'axios';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).end(); // Method Not Allowed
  }

  const { token } = req.body;

  try {
    const result = await verifyCaptcha(token);

    return res.status(200).json({ success: true, result });
  } catch (error) {
    console.error('Error while verifying captcha:', error);
    return res.status(400).json({ success: false, error: 'Failed Captcha' });
  }
}

const verifyCaptcha = async (token) => {
  try {
    const secretKey = process.env.NEXT_PUBLIC_INVISIBLE_RECAPTCHA_SECRET_KEY;
    
    const url = 'https://www.google.com/recaptcha/api/siteverify';

    const data = `secret=${secretKey}&response=${token}&&action=register`;

    const res = await axios.post(url, data);

    if (res.data.success) {

      return 'success!';
    } else {
      throw new Error('Failed Captcha');
    }
  } catch (error) {
    console.error('Error while verifying captcha:', error);
    throw new Error('Failed Captcha');
  }
}
