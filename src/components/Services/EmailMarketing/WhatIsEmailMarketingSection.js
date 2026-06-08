import React from 'react';
import { StaticImage } from "gatsby-plugin-image";
import InfinityIcon from "../../InfinityIcon";
import { Link } from 'gatsby';

const WhatIsEmailMarketingSection = () => {
  return (
    <section className="text-_1626 px-12 pt-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 3xl:pt-20 4xl:px-0">
      <div className="xl:max-w-screen-3xl xl:mx-auto flex flex-col gap-6 xl:flex-row xl:gap-x-10 lg:items-center lg:justify-center pb-16">
        <div className="pb-5 xl:w-1/2 3xl:w-fit space-y-8">
          <h2 className="text-_3646 text-seekblue font-farnham-text">
            What is Email Marketing
          </h2>
          <p>
            Email marketing is a strategic method of sending targeted messages to specific audiences.
            It’s not just about sending promotional content; it’s about building relationships, driving
            conversions, and creating brand loyalty through personalised, valuable interactions.
          </p>
          <p>
            For large organisations, emails are a crucial touchpoint in the customer journey,
            nurturing leads, retaining customers, and turning them into brand advocates.
          </p>
          <p>
            Email marketing’s true power lies in its ability to deliver personalised content at scale,
            backed by data and analytics. This means every message can be tailored to the recipient’s
            behaviour and preferences, ensuring higher engagement and better ROI. For big businesses
            managing multiple brands or sites, this level of precision is essential to cut through
            the noise and make every interaction count.
          </p>
          <Link
            to="/contact"
            className="hidden lg:inline-block w-auto font-farnham-text text-_1826 bg-seekred text-white py-3 px-16 mt-14 rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95"
          >
            Get an Email Marketing Consultation
          </Link>
        </div>
        <div className="text-center xl:px-0 xl:max-w-[560px] 3xl:min-w-[560px] 2xl:px-0">
          <StaticImage src="../../../images/EMAIL.png"
            alt="Placeholder"
            className="mx-auto xl:h-[520px]" />
        </div>
      </div>
    </section>
  );
};

export default WhatIsEmailMarketingSection;