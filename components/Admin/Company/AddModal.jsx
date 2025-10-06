import Modal from "react-modal";
import Title2 from "@/components/Common/Typography/Title2";
import Button from "@/components/Common/Button";
import styled from "@emotion/styled";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpload } from "@fortawesome/free-solid-svg-icons";
import useCompanies from "@/src/hooks/useCompanies";
import { useQueryClient } from "react-query";
import ErroMessage from "@/components/Common/ErrorMessage";
import ModalLoading from "@/components/Common/ModalLoading";
import Text3 from "@/components/Common/Typography/Text3";
import validateCompany from "@/src/func/validateCompany";
import Text5 from "@/components/Common/Typography/Text5";
import handleChooseImage from "@/src/func/handleChooseImage";

const Div = styled.div`
  background-size: cover;
  background-position: center;
  width: 80px;
  position: relative;
  overflow: hidden;
  aspect-ratio: 1.8;
`;

const customStyles = {
  content: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    padding: "0 20px",
    height: "100%",
    margin: "0 auto",
    backgroundColor: "transparent",
    borderWidth: "0",
    inset: "0",
  },
};

function AddModal({ open, close, id, setRefetch }) {
  const queryClient = useQueryClient();
  const [preview, setPreview] = useState();
  const [logo, setLogo] = useState(null);
  const [name, setName] = useState(null);
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [errors, setErrors] = useState({
    company_name: null,
    company_logo: null,
    name: { valid: true, message: "The name is valid" },
    logo: { valid: true, message: "The image is valid" },

    emailClientErrors: { valid: true, message: "The email is valid" },
    passwordClientErrors: { valid: true, message: "The password is valid" },

    email: null,
    password: null,

  });
  const [isSubmitClicked, setIsSubmitClicked] = useState(false);
  const mutation = useCompanies("add");

  const handleImage = async (e) => {
    const file = e.target.files[0];
    // const maxSize = 2 * 1024 * 1024;

    // if (file && (file.type === "image/png" || file.type === "image/jpeg")) {
    //   if (file.size > maxSize) {
    //     alert("File is too large! Please upload a file smaller than 2 MB.");
    //   } else {
    //     setLogo(file);
    //     setPreview(URL.createObjectURL(file));
    //   }
    // } else {
    //   alert("Invalid file type! Please upload a PNG or JPEG image.");
    // }

    const image = await handleChooseImage(file);
    setLogo(image);
    setPreview(URL.createObjectURL(image));
  };

  const handleName = (e) => {
    e.target.value.length > 50 ? null : setName(e.target.value);
  };

  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const handlePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleClose = () => {
    setIsSubmitClicked(false);
    setLogo(null);
    setPreview(null);
    setName(null);
    setEmail(null);
    setPassword(null);
    setErrors((prev) => ({
      ...prev,
      company_name: null,
      company_logo: null,
      name: { valid: true, message: "The name is valid" },
      logo: { valid: true, message: "The image is valid" },

      emailClientErrors: { valid: true, message: "The email is valid" },
      passwordClientErrors: { valid: true, message: "The password is valid" },

      email: null,
      password: null,
    }));
    close();
  };

  // const validate = () => {
  //   const nameStatus = !name
  //     ? { valid: false, message: "The name can't be empty" }
  //     : name.length < 2
  //     ? { valid: false, message: "The name must be at least 2 letters" }
  //     : name.length > 50
  //     ? { valid: false, message: "The name can't be more than 50 letters" }
  //     : { valid: true, message: "The name is valid" };

  //   const maxSize = 2 * 1024 * 1024;
  //   const logoStatus = !logo
  //     ? { valid: false, message: "Logo can't be empty" }
  //     : logo.size > maxSize
  //     ? { valid: false, message: "Logo is too large! File must be smaller than 2 MB." }
  //     : { valid: true, message: "The logo is valid." };

  //   setErrors((prev) => ({ ...prev, name: nameStatus, logo: logoStatus }));
  // };

  const handleAdd = async () => {
    setIsSubmitClicked(true);
    const validation = await validateCompany(name, logo, email, password);

    if (validation?.name?.valid && validation?.logo?.valid && validation?.emailClientErrors?.valid && validation?.passwordClientErrors?.valid) {
      const formData = new FormData();
      const token = `Bearer ${localStorage.getItem("admin_token")}`;

      formData.append("company_logo", logo);
      formData.append("company_name", name);
      formData.append("email", email);
      formData.append("password", password);

      mutation.mutate(formData, {
        onSuccess: (data) => {
          if (!data?.meta?.error) {
            queryClient.invalidateQueries("list-companies");
            setRefetch(true);
            handleClose();
          } else {
            setErrors((prevState) => ({
              ...prevState,
              ...data?.data
            }));
            console.error("Error:", data?.meta?.msg);
          }
        },
        onError: (error) => {
          console.error("Error:", error);
        },
      });
    } else {
      setErrors((prev) => ({ ...prev, ...validation }));
    }
  };

  useEffect(() => {
    if (isSubmitClicked) {
      const validation = validateCompany(name, logo, email, password);
      setErrors((prev) => ({ ...prev, ...validation }));
    }
  }, [name, logo, email, password]);

  return (
    <Modal isOpen={open} onRequestClose={close} style={customStyles}>
      <div className="bg-white p-8 rounded-lg shadow-lg border max-w-3xl h-auto flex flex-col gap-8 w-full">
        <Title2 className="text-brandBlue">Add Company</Title2>
        <div className="flex justify-center w-full">
          <div className="w-full flex flex-col lg:flex-row gap-5 items-center">
            <form className="flex flex-col gap-8 w-full">
              <div className="w-full flex flex-col items-center gap-2">
                <div className="flex flex-col items-center w-48 gap-5">
                  {preview ? (
                    <img src={preview} alt="logo" />
                  ) : (
                    <div className="bg-gray-100 w-full h-24" />
                  )}
                  <label className="flex gap-2 cursor-pointer text-brandBlack">
                    <input
                      type="file"
                      className="hidden"
                      accept="image/png, image/jpeg"
                      onChange={handleImage}
                    />
                    <FontAwesomeIcon icon={faUpload} />
                    <span>Choose file</span>
                  </label>
                </div>
                <Text5 className="text-brandBlack">
                  File must be smaller than 2 MB
                </Text5>
                {errors?.logo && !errors.logo.valid && (
                  <ErroMessage>{errors.logo.message}</ErroMessage>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Text3 className="text-brandBlack">Name :</Text3>
                  <input
                    className={`focus:outline-none border  rounded px-4 py-2 flex-1 ${errors?.name?.valid ? "border-brandBlue" : "border-red-500"}`}
                    placeholder="Name"
                    onChange={handleName}
                    maxLength="50"
                    minLength="2"
                  />
                </div>
                {errors?.name && !errors.name.valid && (
                  <ErroMessage className="ml-16">
                    {errors.name.message}
                  </ErroMessage>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Text3 className="text-brandBlack">Email :</Text3>
                  <input
                    className={`focus:outline-none border  rounded px-4 py-2 flex-1 ${errors?.emailClientErrors?.valid ? "border-brandBlue" : "border-red-500"}`}
                    placeholder="Email"
                    onChange={handleEmail}
                    maxLength="50"
                    minLength="2"
                  />
                </div>
                {errors?.emailClientErrors && !errors.emailClientErrors.valid && (
                  <ErroMessage className="ml-16">
                    {errors.emailClientErrors.message}
                  </ErroMessage>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Text3 className="text-brandBlack">Password :</Text3>
                  <input
                    className={`focus:outline-none border  rounded px-4 py-2 flex-1 ${errors?.passwordClientErrors?.valid ? "border-brandBlue" : "border-red-500"}`}
                    placeholder="Password"
                    onChange={handlePassword}
                    maxLength="50"
                    minLength="2"
                  />
                </div>
                {errors?.passwordClientErrors && !errors.passwordClientErrors.valid && (
                  <ErroMessage className="ml-16">
                    {errors.passwordClientErrors.message}
                  </ErroMessage>
                )}
              </div>
            </form>
          </div>
        </div>
        {(errors?.company_name || errors?.company_logo || errors?.email || errors?.password) && (
          <div className="flex flex-col gap-2">
            {errors.company_name && (
              <ErroMessage>{errors.company_name}</ErroMessage>
            )}
            {errors.company_logo?.map((err, idx) => (
              <ErroMessage key={idx}>{err}</ErroMessage>
            ))}
            {errors.email?.map((err, idx) => (
              <ErroMessage key={idx}>{err}</ErroMessage>
            ))}
            {errors.password?.map((err, idx) => (
              <ErroMessage key={idx}>{err}</ErroMessage>
            ))}
          </div>
        )}
        <div className="flex gap-4 flex-col lg:flex-row">
          <Button
            className="text-white bg-brandYellow lg:order-2"
            type="submit"
            onClick={handleAdd}
          >
            Add
          </Button>
          <Button
            className="text-brandBlue bg-white border border-brandBlue lg:order-1"
            onClick={handleClose}
          >
            Cancel
          </Button>
        </div>
      </div>
      <ModalLoading open={mutation?.isLoading} close={mutation?.isLoading} />
    </Modal>
  );
}

export default AddModal;
