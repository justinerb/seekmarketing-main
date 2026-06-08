import React from "react";
import { Link } from "gatsby";

const ReadyToTransformSection = () => {
  return (
    <section>
      <div className="max-w-screen-3xl mx-auto">
        <div className="px-12 py-14 1024:pt-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 3xl:py-20 4xl:px-0">
          <div className="space-y-8">
            <h2 className="text-_3646 text-seekblue font-farnham-text text-center">
              Ready to Transform Your Email Marketing?
            </h2>
            <p className="font-poppins text-_1626">
              <span className="font-semibold">Don’t let your email campaigns blend into the noise.</span> With Seek Marketing Partners, you get a
              data-driven, results-focused approach that delivers personalised, high-impact emails tailored
              for your business. Whether you’re looking to boost engagement, increase conversions, or build
              lasting customer loyalty, our expert team is here to make it happen.
            </p>
            <p className="font-poppins text-_1626 font-semibold">
              Get started with a strategy that works. Book your free consultation today and discover
              how our strategic email marketing solutions can drive measurable growth for your organisation.
            </p>
            <div className="flex flex-col items-center justify-center lg:flex-row gap-6 xl:gap-16 1440:gap-20 2xl:gap-32 py-10">
              <Link to={"#emailServices"}>
                <button className="font-farnham-text text-_1826 text-white bg-seekred py-4 px-8 block rounded-2xl shadow-[5px_5px_3px_0px_rgba(0,0,0,0.3)] text-center max-w-[442px] transition-transform duration-200 ease-in-out hover:scale-95">
                  Explore Our Email Marketing Services
                </button>
              </Link>
              <Link to={"/contact"}>
                <button className="font-farnham-text text-_1826 text-white bg-seekgreen py-4 px-8 block rounded-2xl shadow-[5px_5px_3px_0px_rgba(0,0,0,0.3)] text-center max-w-[442px] transition-transform duration-200 ease-in-out hover:scale-95">
                  Get an Email Marketing Consultation
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReadyToTransformSection;
