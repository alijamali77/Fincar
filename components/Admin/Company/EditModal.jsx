import Modal from "react-modal";
import Title2 from "@/components/Common/Typography/Title2";
import Button from "@/components/Common/Button";
import styled from "@emotion/styled";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpload } from "@fortawesome/free-solid-svg-icons";
import useCompanies from "@/src/hooks/useCompanies";
import { useQueryClient } from "react-query";
import ModalLoading from "@/components/Common/ModalLoading";
import ErroMessage from "@/components/Common/ErrorMessage";
import Text3 from "@/components/Common/Typography/Text3";
import LogoImage from "@/components/Common/LogoImage";
import Text5 from "@/components/Common/Typography/Text5";
import validateCompany from "@/src/func/validateCompany";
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
    padding: "0",
    height: "100%",
    margin: "0 auto",
    padding: "0 20px",
    backgroundColor: "transparent",
    borderWidth: "0",
    inset: "0",
  },
};

function EditModal({ open, close, id, company, setRefetch }) {
  const queryClient = useQueryClient();
  const [logo, setLogo] = useState(company?.logo);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [preview, setPreview] = useState(null);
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

  const mutation = useCompanies("edit", id);

  const handleImage = async (e) => {
    const file = e?.target?.files[0];

    const image = await handleChooseImage(file);

    const blobUrl = URL.createObjectURL(image);

    setPreview(blobUrl);

    setLogo(image);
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
    setIsSubmitClicked(false);
    setLogo(null);
    setPreview(null);
    setName(null);
    setEmail(null);
    setPassword(null);
    close();
  };

  const handleEdit = async () => {
    setIsSubmitClicked(true);
    const validation = await validateCompany(name, logo, email);

    if (validation?.name?.valid && validation?.logo?.valid && validation?.emailClientErrors?.valid) {
      const formData = new FormData();

      if (logo === company?.logo) {
        formData.append("company_name", name);
      } else {
        formData.append("company_logo", logo);
        formData.append("company_name", name);
      }

      formData.append("email", email);
      formData.append("password", password);

      mutation.mutate(formData, {
        onSuccess: (data) => {
          if (!data?.meta?.error) {
            queryClient.invalidateQueries({ queryKey: ["list-companies"] });

            setRefetch(true);

            handleClose();
          } else {
            setErrors((prevState) => ({
              ...prevState,
              ...data?.data
            }));
            console.log("error is:", data?.meta?.msg);
          }
        },
        onError: (error) => {
          console.log("error is:", error);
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

  useEffect(() => {
    setLogo(company?.logo);
    setName(company?.name);
    setEmail(company?.email || '');
    setPassword(company?.password || '');
  }, [open]);
  return (
    <Modal isOpen={open} onRequestClose={close} style={customStyles}>
      <div className="bg-white p-30px rounded-8px shadow-light border max-w-[760px] h-auto flex flex-col gap-30px w-full">
        <div className="flex flex-col gap-4">
          <Title2 className="text-brandBlue"> Edit Company</Title2>
        </div>
        <div className="flex justify-center">
          <div className="w-full">
            <div className=" flex flex-row gap-5 items-center justify-center py-2 px-3  box-border">
              <div className="flex flex-col lg:flex-row gap-5 w-full">
                <div className="flex flex-col items-start gap-2 w-full">
                  <form className="flex flex-col gap-30px w-full">
                    <div className="flex flex-col gap-2 items-center justify-center w-full">
                      <div className="flex flex-col items-center justify-center w-[200px] gap-4">
                        <LogoImage
                          src={preview || logo}
                          alt={`${company?.name}-logo`}
                        />
                        <label className="flex gap-2 cursor-pointer text-brandBlack">
                          <input
                            type="file"
                            className="hidden"
                            accept="image/png, image/jpeg"
                            onChange={handleImage}
                          />
                          <FontAwesomeIcon icon={faUpload} />
                          <span>choose file</span>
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
                      <div className="flex items-center justify-center gap-2">
                        <label for="name" className="">
                          <Text3 className="text-brandBlack ">Name :</Text3>
                        </label>
                        <input
                          className={`focus:outline-none border rounded-4px flex-1 h-[40px] pl-4 text-brandBlack  placeholder:text-15px  placeholder:text-brandZinc-500  ${
                            errors?.name?.valid
                              ? "border-brandBlue"
                              : "border-red-500"
                          }`}
                          placeholder="Name"
                          value={name}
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
                      <div className="flex items-center justify-center gap-2">
                        <label for="email" className="">
                          <Text3 className="text-brandBlack ">Email :</Text3>
                        </label>
                        <input
                          className={`focus:outline-none border rounded-4px flex-1 h-[40px] pl-4 text-brandBlack  placeholder:text-15px  placeholder:text-brandZinc-500  ${
                            errors?.emailClientErrors?.valid
                              ? "border-brandBlue"
                              : "border-red-500"
                          }`}
                          placeholder="Email"
                          value={email}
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
                      <div className="flex items-center justify-center gap-2">
                        <label for="password" className="">
                          <Text3 className="text-brandBlack ">Password :</Text3>
                        </label>
                        <input
                          className={`focus:outline-none border rounded-4px flex-1 h-[40px] pl-4 text-brandBlack  placeholder:text-15px  placeholder:text-brandZinc-500  ${
                            // errors?.passwordClientErrors?.valid
                              "border-brandBlue"
                              // : "border-red-500"
                          }`}
                          placeholder="Password"
                          value={password}
                          onChange={handlePassword}
                          maxLength="50"
                          minLength="2"
                        />
                      </div>
                      {/*{errors?.passwordClientErrors && !errors.passwordClientErrors.valid && (*/}
                      {/*  <ErroMessage className="ml-16">*/}
                      {/*    {errors.passwordClientErrors.message}*/}
                      {/*  </ErroMessage>*/}
                      {/*)}*/}
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        {(errors?.company_name || errors?.company_logo) && (
          <div className="flex flex-col gap-2">
            {errors?.company_name && (
              <ErroMessage>{errors?.company_name}</ErroMessage>
            )}
            {errors?.company_logo &&
              errors?.company_logo.map((err) => (
                <ErroMessage>{err}</ErroMessage>
              ))}
            {errors.email?.map((err, idx) => (
                <ErroMessage key={idx}>{err}</ErroMessage>
            ))}
            {errors.password?.map((err, idx) => (
                <ErroMessage key={idx}>{err}</ErroMessage>
            ))}
          </div>
        )}
        <div className="flex gap-4  flex-col lg:flex-row">
          <Button
            className="text-white bg-brandYellow  lg:order-2"
            type="submit"
            onClick={handleEdit}
          >
            Ok
          </Button>
          <Button
            className="text-brandBlue bg-white border border-brandBlue  lg:order-1"
            onClick={handleClose}
          >
            Cancel
          </Button>
        </div>
        <ModalLoading open={mutation?.isLoading} close={mutation?.isLoading} />
      </div>
    </Modal>
  );
}

export default EditModal;
