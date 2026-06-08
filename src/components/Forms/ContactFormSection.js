import React, { useState } from "react";
import { GoCheckCircleFill } from "react-icons/go";
import { useForm } from "react-hook-form";
import axios from "axios";
import ReCAPTCHA from "react-google-recaptcha";
import { validateName } from "../../../util";
import bgDark from "../../images/AboutFormbg.png";

const ContactFormSection = ({ formID = 5, formElId = 'signup-now', formContent, placeholders, uniqueFormClass = "success-contact" }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isError, setIsError] = useState(null);
  const [allowSubmit, setAllowSubmit] = useState(false);
  const lang = {
    formFailure:
      "Oops! Unable to submit your inquiry at this item. Please try again later.",
    formSuccess:
      "Thank you for contacting us! We will get in touch with you shortly.",
  };

  const onSubmit = (formData) => {
    setIsSubmitting(true);
    setIsError(null);

    const showFormMessage = (error, response) => {
      setIsError(error);
      let el = document.getElementById("formMessage");
      el.innerHTML = error
        ? response.status >= 400 &&
          response.status < 500 &&
          typeof response !== "string"
          ? lang.formFailure
          : typeof response === "string"
            ? response
            : response.message
        : lang.formSuccess;
      console.log(response);
    };

    if (!validateName(formData.name)) {
      setSubmitted(false);
      setIsSubmitting(false);
      showFormMessage(
        true,
        "Please provide your full name so we can address you properly.",
      );
      return;
    }

    let formDataParams = JSON.stringify({
      input_1: formData.name,
      input_3: formData.email,
      input_4: formData.subject,
      input_5: formData.message,
      input_6: formData.phone,
    });

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `${process.env.GATSBY_GF_POSTURL}/v2/forms/${formID}/submissions`,
      data: formDataParams,
      headers: {
        "Content-Type": "application/json",
        Authorization: process.env.GATSBY_GF_AUTHORIZATION,
      },
    };

    axios
      .request(config)
      .then((response) => {
        if (response.data.is_valid) {
          showFormMessage(false, response.data);
          setSubmitted(true);
          reset();
        }
      })
      .catch((error) => {
        setSubmitted(false);
        showFormMessage(true, error);
      })
      .finally(() => setIsSubmitting(false));
  };

  return (
    <div
      id={formElId}
      className="w-full py-20 xl:py-16 text-white bg-seekblack text-center"
      style={{
        backgroundImage: `url(${bgDark})`,
        backgroundAttachment: "local",
        backgroundSize: "cover",
      }}
    >
      <div className={submitted ? "hidden" : ""}>
        {formContent && <div className="px-10 pb-10">{formContent}</div>}
        <form
          id="contactForm"
          className="grid grid-cols-1 md:grid-cols-2 m-auto gap-5 pb-5 px-12 xl:px-10"
          onSubmit={handleSubmit(onSubmit)}
        >
          <input
            type="text"
            placeholder={(placeholders && placeholders?.name) ? placeholders.name : "Full Name"}
            name="name"
            className="border border-white p-3 bg-transparent col-span-2 md:col-auto w-full"
            required="true"
            {...register("name", { required: true, minLength: 2 })}
          />
          <input
            type="email"
            placeholder={(placeholders && placeholders?.email) ? placeholders.email : "Email"}
            name="email"
            className="border border-white p-3 bg-transparent col-span-2 md:col-auto w-full"
            required="true"
            {...register("email", { required: true })}
          />
          <input
            type="phone"
            placeholder={(placeholders && placeholders?.phone) ? placeholders.phone : "Phone Number (+44 123 456-7890)"}
            className="border border-white p-3 bg-transparent col-span-2"
            {...register("phone")}
          />
          <input
            type="text"
            placeholder={(placeholders && placeholders?.subject) ? placeholders.subject : "What you would like to achieve with your ads or marketing."}
            name="subject"
            className="border border-white p-3 bg-transparent col-span-2"
            required="true"
            {...register("subject", {
              required: true,
              // minLength: {
              //   value: 10,
              //   message:
              //     "Your subject needs to be at least 10 characters.",
              // },
            })}
          />
          <textarea
            rows="4"
            name="message"
            placeholder={(placeholders && placeholders?.message) ? placeholders.message : "Anything else that will help us tailor the right solution for you."}
            className="border border-white p-3 bg-transparent col-span-2 resize-none"
            required="true"
            {...register("message", {
              required: true,
              // minLength: {
              //   value: 20,
              //   message:
              //     'Your message needs to be at least 20 characters - tell us a little more!',
              // },
            })}
          ></textarea>

          <div className="flex flex-col items-center col-span-2">
            <ReCAPTCHA
              theme="dark"
              sitekey={process.env.GATSBY_RECAPTCHA_SITE_KEY}
              onExpired={() => setAllowSubmit(false)}
              onErrored={() => setAllowSubmit(false)}
              onChange={(v) => setAllowSubmit(v !== null)}
            />
          </div>

          <div className="col-span-2 flex flex-col">
            {errors.subject && errors.subject.message && (
              <span className="text-sm text-left text-seekred">
                - {errors.subject.message}
              </span>
            )}
            {errors.message && errors.message.message && (
              <span className="text-sm text-left text-seekred">
                - {errors.message.message}
              </span>
            )}
            {errors.phone && errors.phone.type === "required" && (
              <span className="text-sm text-left text-seekred">
                - Please provide your phone number so we can contact you
              </span>
            )}
          </div>
          <div className="col-span-2">
            <button
              className={`bg-seekred disabled:bg-gray-400 py-2 block uppercase w-full ${isSubmitting ? "bg-gray-500 hover:bg-gray-500" : ""
                }`}
              disabled={isSubmitting || !allowSubmit}
            >
              {isSubmitting ? "Please wait..." : "Contact Me About This"}
            </button>
          </div>

          <div
            id="formMessage"
            onClick={(e) => e.target.classList.replace("block", "hidden")}
            className={`col-span-2 p-5 cursor-pointer select-none ${isError === null
                ? "hidden"
                : isError
                  ? "block border-red-800 text-red-300"
                  : "block border-green-800 text-green-300"
              }`}
          ></div>
        </form>
      </div>
      <div className={!submitted ? "hidden" : ""}>
        <div className="flex flex-col items-center p-12">
          <GoCheckCircleFill className="size-32 text-green-500" />
          <p className={`px-5 pt-5 text-_2125 ${uniqueFormClass}`}>
            {lang.formSuccess}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactFormSection;
