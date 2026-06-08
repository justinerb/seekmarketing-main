import React, { useEffect, useState } from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";
import ReCAPTCHA from "react-google-recaptcha";
import { useForm } from "react-hook-form";
import axios from "axios";
import { GoCheckCircleFill } from "react-icons/go";

const NewsletterSection = () => {
  const { register, handleSubmit, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [allowSubmit, setAllowSubmit] = useState(false);

  const lang = {
    formFailure:
      "Oops! Unable to register for the newsletter. Please try again later.",
    formSuccess: "Fantastic! you will receive latest news from us!",
  };

  const onSubmit = (formData) => {
    let formDataParams = JSON.stringify({
      input_1: formData.name,
      input_4: formData.company,
      input_5: formData.email,
    });

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `${process.env.GATSBY_GF_POSTURL}/v2/forms/3/submissions`,
      data: formDataParams,
      headers: {
        "Content-Type": "application/json",
        Authorization: process.env.GATSBY_GF_AUTHORIZATION,
      },
    };

    const showFormMessage = (error, response) => {
      if (error) {
        alert(
          response.status >= 400 && response.status < 500
            ? lang.formFailure
            : response.message
        );
      }
      console.log(response);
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
        showFormMessage(true, error);
        setSubmitted(false);
      })
      .finally(() => setIsSubmitting(false));
  };

  useEffect(() => {
    if (typeof document !== "undefined") {
      const grc = document.getElementById("recaptcha");
      const gr = document.getElementById("recaptcha-token");
    }
  }, []);

  return (
    //
    <section className="flex flex-col items-center py-10 px-[35px] md:px-14 md:py-10 xl:px-20 2xl:px-24 2xl:py-18 3xl:py-20">
      {/* gap-y-5 gap-x-[70px] */}
      <div className="flex flex-col lg:flex-row gap-y-5 bg-seekblue">
        <StaticImage
          src="../../images/wl-email-marketing-3x.webp"
          alt="Placeholder"
          className="lg:max-w-[250px] 2xl:max-w-[500px]"
          imgClassName="w-full h-full object-cover"
        />
        <div className="w-full flex justify-center lg:justify-start items-center py-12 px-10 lg:px-16">
          <div className="w-full flex flex-col gap-[30px] lg:max-w-[737px]">
            <div className="flex-1 min-w-[304px]">
              <div className={`${submitted ? "hidden" : ""}`}>
                <h3 className="text-_2125 font-semibold mb-2 text-white">
                  Get Industry Updates
                </h3>
                <div className="w-12 h-1 bg-gray-600 mb-6" />
                <p className="text-white mb-6 text-_1420 font-poppins">
                  Think further—exclusive growth insights, straight to your inbox!
                </p>
                <form
                  className="space-y-4"
                  id="newsletter-footer-form"
                  onSubmit={handleSubmit(onSubmit)}
                >
                  <div className="flex flex-col gap-3 w-full">
                    <input
                      type="text"
                      placeholder="Your Name"
                      required="true"
                      className="w-full bg-transparent border border-gray-400 text-white px-4 py-2 focus:outline-none focus:border-pink-500 placeholder-gray-400"
                      {...register("name", { required: true })}
                    />
                    <input
                      type="text"
                      placeholder="Your Company"
                      required="true"
                      className="w-full bg-transparent border border-gray-400 text-white px-4 py-2 focus:outline-none focus:border-pink-500 placeholder-gray-400"
                      {...register("company", { required: true })}
                    />
                    <input
                      type="email"
                      placeholder="Your Email"
                      required="true"
                      className="w-full bg-transparent border border-gray-400 text-white px-4 py-2 focus:outline-none focus:border-pink-500 placeholder-gray-400"
                      {...register("email", { required: true })}
                    />
                    <div className="footer-captcha flex flex-col items-center">
                      <ReCAPTCHA
                        theme="dark"
                        sitekey={process.env.GATSBY_RECAPTCHA_SITE_KEY}
                        onExpired={() => setAllowSubmit(false)}
                        onErrored={() => setAllowSubmit(false)}
                        onChange={(v) => setAllowSubmit(v !== null)}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className={`w-full bg-[#ff3b6b] disabled:bg-gray-950 disabled:text-gray-500 text-white font-semibold py-3 mt-2 hover:bg-pink-600 transition-colors ${isSubmitting ? "bg-gray-500 hover:bg-gray-500" : ""
                      }`}
                    disabled={isSubmitting || !allowSubmit}
                  >
                    {isSubmitting ? "Please wait..." : "SEND ME THOSE NEWSLETTERS!"}
                  </button>
                </form>
              </div>
              <div className={!submitted ? "hidden" : ""}>
                <div className="flex flex-col items-center text-center md:pt-10">
                  <GoCheckCircleFill className="size-32 text-green-500" />
                  <p className="px-5 pt-5 md:p-16 md:pt-5 lg:px-5 pb-0 text-_2125 text-white">
                    {lang.formSuccess}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
