import React, {useState} from 'react';
import bgDark from "../../images/AboutFormbg.png";
import {useForm} from "react-hook-form";
import { GoCheckCircleFill } from "react-icons/go";
import ReCAPTCHA from "react-google-recaptcha";

const FellingStuckSection = () => {
  const axios = require('axios');
  const {
    register,
    handleSubmit,
    reset
  } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isError, setIsError] = useState(null);
  const [allowSubmit, setAllowSubmit] = useState(false);
  const lang = {
    formFailure: 'Oops! Unable to submit your inquiry at this item. Please try again later.',
    formSuccess: 'Thank you for contacting us! We will get in touch with you shortly.'
  };

  const onSubmit = (formData) => {
    setIsSubmitting(true);
    setIsError(null);

    let formDataParams = JSON.stringify({
      "input_1": formData.name,
      "input_3": formData.email,
      "input_4": formData.subject,
      "input_5": formData.message
    });

    let config =  {
      method: 'post',
      maxBodyLength: Infinity,
      url: `${process.env.GATSBY_GF_POSTURL}/v2/forms/1/submissions`,
      data: formDataParams,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': process.env.GATSBY_GF_AUTHORIZATION
      }
    };

    const showFormMessage = (error, response) => {
      setIsError(error);
      let el = document.getElementById('formMessage');
      el.innerHTML = error ? ((response.status >= 400 && response.status < 500) ? lang.formFailure : response.message) : lang.formSuccess;
      console.log(response);
    };

    axios.request(config)
      .then(response => {
        if (response.data.is_valid) {
          showFormMessage(false, response.data);
          setSubmitted(true);
          reset();
        }
      })
      .catch(error => {
        setSubmitted(false);
        showFormMessage(true, error);
      })
      .finally(() => setIsSubmitting(false));
  }

  return (
    <section className="px-16 py-20 xl:px-20 xl:py-20 text-white bg-seekblack text-center"
               style={{
                 backgroundImage: `url(${bgDark})`,
                 backgroundAttachment: "local",
                 backgroundSize: "cover"
    }}>
      <div className="xl:max-w-screen-3xl xl:m-auto">
        <p className="text-_3646 font-farnham-text text-white">
          Feeling stuck? Let's find your next big move.
          <span className="mt-2 mb-10 h-[2px] w-[60px] m-auto block bg-seekblue"></span>
        </p>
        <p className="mb-7">Every client we serve is unique, but our approach stays grounded in one belief: that marketing is a partnership.</p>
        <p className="mb-7">That's why we brind the best of our talents to every relationship-with clarity, purpose, and the drive to go further than expected.</p>
        <p className="mb-7">Partner with a team who sees the big picture-and makes it real.</p>

        <div className={`${submitted ? 'hidden' : ''}`}>
          <form className="grid grid-cols-1 md:grid-cols-2 m-auto gap-5 pt-10 lg:w-3/4 lg:mt-0 2xl:w-3/5"
                onSubmit={handleSubmit(onSubmit)}>
            <input type="text"
                   placeholder="Name"
                   name="name"
                   className="border border-white p-3 bg-transparent col-span-2 md:col-auto w-full"
                   required="true"
                   {...register('name', { required: true, minLength: 2 })}
            />
            <input type="email"
                   placeholder="Email"
                   name="email"
                   className="border border-white p-3 bg-transparent col-span-2 md:col-auto w-full"
                   required="true"
                   {...register('email', { required: true })}
            />
            <input type="text"
                   placeholder="I would like to discuss"
                   name="subject"
                   className="border border-white p-3 bg-transparent col-span-2"
                   required="true"
                   {...register('subject', { required: true })}
            />

            <textarea rows="4"
                      name="message"
                      placeholder="Also note that..."
                      className="border border-white p-3 bg-transparent col-span-2 resize-none"
                      required="true"
                      {...register('message', { required: true, minLength: 10 })}
            >
            </textarea>

            <div className="flex flex-col items-center col-span-2">
              <ReCAPTCHA
                theme="dark"
                sitekey={process.env.GATSBY_RECAPTCHA_SITE_KEY}
                onExpired={() => setAllowSubmit(false)}
                onErrored={() => setAllowSubmit(false)}
                onChange={(v) => setAllowSubmit(v !== null)}
              />
            </div>

            <div className="col-span-2 p-0 pt-5 lg:pt-0 2xl:p-5">
              <button
                className={`bg-seekred disabled:bg-gray-400 py-2 px-2 md:px-20 uppercase w-full md:w-auto ${isSubmitting ? 'bg-gray-500 hover:bg-gray-500' : ''}`}
                disabled={isSubmitting || !allowSubmit}
              >
                {isSubmitting ? 'Please wait...' : 'Contact Me About This'}
              </button>
            </div>

            <div id="formMessage"
                 onClick={(e) => e.target.classList.replace('block', 'hidden')}
                 className={`col-span-2 p-5 cursor-pointer select-none ${
                   isError === null
                     ? 'hidden' : (isError
                         ? 'block border-red-800 text-red-300'
                         : 'block border-green-800 text-green-300'
                     )
                 }`}>
            </div>
          </form>
        </div>
        <div className={!submitted ? 'hidden' : ''}>
          <div className="flex flex-col items-center p-0 pt-12 md:p-16">
            <GoCheckCircleFill className="size-32 text-green-500" />
            <p className="px-5 pt-5 md:p-16 pb-0 text-_2125">{lang.formSuccess}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FellingStuckSection;