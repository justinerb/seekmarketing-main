import { Link } from "gatsby";
import React from "react";

const LetsTalkResults = () => {
  return (
    <section
      className="w-full flex flex-col
                          items-center justify-center py-14 px-10 lg:px-24 bg-seekblue"
    >
      <div className="xl:max-w-screen-3xl xl:mx-auto text-white">
        <h2 className="font-farnham-text md:max-w-3xl md:mx-auto text-center text-_3545 pb-6">
          Let’s Talk Results
        </h2>
        <p className="text-_1626 lg:text-center font-poppins max-w-[1097px] pb-2">
          If your website isn’t converting, it’s not doing its job. Our
          conversion rate optimisation services are built to fix that. Whether
          you’re looking to boost lead generation, reduce CPA, or drive more
          revenue from your existing traffic, let’s talk. At Seek Marketing
          Partners, we combine data, design, and relentless testing to build
          websites that work harder. Let’s turn your traffic into tangible
          results.
        </p>
      </div>
      <Link to="/contact" target="_self">
        <button className="font-farnham-text text-_1826 bg-seekred text-white py-3 px-20 mt-10 block rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
          Get a CRO Consultation Today
        </button>
      </Link>
    </section>
  );
};

export default LetsTalkResults;
