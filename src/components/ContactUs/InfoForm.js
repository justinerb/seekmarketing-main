import React, { useState } from "react";
import { GoCheckCircleFill } from "react-icons/go";
import { useForm } from "react-hook-form";
import axios from "axios";
import bgDark from "../../images/AboutFormbg.png";
import { validateName } from "../../../util";

import { Link } from "gatsby";

import HowToReachUs from "./HowToReachUs";
import WhatHappensAfterSection from "./WhatHappensAfterSection";
import WhoWeWorkWith from "./WhoWeWorkWith";
import ReCAPTCHA from "react-google-recaptcha";

const InfoForm = () => {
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
      url: `${process.env.GATSBY_GF_POSTURL}/v2/forms/1/submissions`,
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
    <section className="xl:max-w-screen-3xl xl:m-auto">
      <div className="flex flex-col xl:flex-row xl:px-16 xl:py-20 gap-x-10">
        <div className="xl:w-1/2 px-12 py-16 xl:p-0">
          <h1 className="text-_3646 text-center xl:text-left xl:text-_5546 text-seekblue font-farnham-text">
            Contact Seek Marketing Partners
            <span className="mt-5 mb-10 h-[2px] w-[60px] m-auto lg:mx-0 block bg-seekblue"></span>
          </h1>
          <div className="space-y-6">
            <h2 className="text-_2741 text-center xl:text-left xl:text-_3646 text-seekblue font-farnham-text">
              Speak to a Digital Marketing Team That Delivers
            </h2>
            <p className="font-poppins text-_1626">
              If you're here, it’s because something in your digital marketing
              isn't hitting the mark, and you're ready to fix it.
            </p>
            <p className="font-poppins text-_1626">
              Maybe your paid campaigns aren’t bringing in qualified leads.
              Maybe your organic traffic has plateaued. Maybe you’re running
              three different strategies with zero cohesion. Whatever the issue,
              it’s fixable if you’ve got the right partner.
            </p>
            <p className="font-poppins text-_1626">
              Contact Seek Marketing Partners today, and start a conversation
              with a team that doesn’t do guesswork. We work with mid-sized and
              large organisations that need strategy, clarity, and consistent
              results across all digital channels.
            </p>
          </div>
          <HowToReachUs />
          <WhatHappensAfterSection />
          <WhoWeWorkWith />
        </div>
        <div className="xl:w-1/2 order-first xl:order-last">
          <div
            className="w-full py-20 xl:py-16 text-white bg-seekblack text-center"
            style={{
              backgroundImage: `url(${bgDark})`,
              backgroundAttachment: "local",
              backgroundSize: "cover",
            }}
          >
            <div className={submitted ? "hidden" : ""}>
              <div className="px-10 pb-10">
                <p className="text-_3646 text-white text-center font-farnham-text">
                  Need Digital Marketing Services? Let’s Make It Easy.
                  <span className="mt-2 mb-10 h-[2px] w-[60px] block m-auto bg-white opacity-60"></span>
                </p>
                <p className="text-_1626">
                  You don’t need to explain every detail in your first message.
                  Just tell us what isn’t working, and we’ll guide you with the
                  next steps.
                </p>
              </div>
              <form
                className="grid grid-cols-1 md:grid-cols-2 m-auto gap-5 pb-5 px-12 xl:px-10"
                onSubmit={handleSubmit(onSubmit)}
              >
                <input
                  type="text"
                  placeholder="Full Name"
                  name="name"
                  className="border border-white p-3 bg-transparent col-span-2 md:col-auto w-full"
                  required="true"
                  {...register("name", { required: true, minLength: 2 })}
                />
                <input
                  type="email"
                  placeholder="Email"
                  name="email"
                  className="border border-white p-3 bg-transparent col-span-2 md:col-auto w-full"
                  required="true"
                  {...register("email", { required: true })}
                />
                <input
                  type="phone"
                  placeholder="Phone Number (+44 123 456-7890)"
                  className="border border-white p-3 bg-transparent col-span-2"
                  {...register("phone")}
                />
                <input
                  type="text"
                  placeholder="I would like to discuss"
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
                  placeholder="Also note that..."
                  className="border border-white p-3 bg-transparent col-span-2 resize-none"
                  required="true"
                  {...register("message", {
                    required: true,
                    // minLength: {
                    //   value: 20,
                    //   message:
                    //     "Your message needs to be at least 20 characters — tell us a little more!",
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
                    className={`bg-seekred disabled:bg-gray-400 py-2 block uppercase w-full ${
                      isSubmitting ? "bg-gray-500 hover:bg-gray-500" : ""
                    }`}
                    disabled={isSubmitting || !allowSubmit}
                  >
                    {isSubmitting ? "Please wait..." : "Contact Me About This"}
                  </button>
                </div>

                <div
                  id="formMessage"
                  onClick={(e) => e.target.classList.replace("block", "hidden")}
                  className={`col-span-2 p-5 cursor-pointer select-none ${
                    isError === null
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
                <p className="px-5 pt-5 text-_2125 success-contact">
                  {lang.formSuccess}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoForm;
