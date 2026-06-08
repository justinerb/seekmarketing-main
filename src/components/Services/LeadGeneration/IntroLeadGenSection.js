import React from "react";
import { StaticImage } from "gatsby-plugin-image";

const IntroLeadGenSection = () => {
  return (
    <section className="text-_1626 px-12 pt-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 4xl:p-0 4xl:pt-10">
      <div className="xl:max-w-screen-3xl xl:mx-auto flex flex-col xl:flex-row xl:gap-x-10 lg:items-center lg:justify-center pb-16">
        <div className="pb-5 xl:w-1/2 3xl:w-fit space-y-5">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-center 3xl:text-nowrap xl:text-left pb-10">
            What Exactly are Lead Generation Services?
          </h2>
          <p className="font-poppins text-_1626">
            Lead generation services help businesses grow by finding potential
            customers. We don't just fill your pipeline with random names.
            Instead, we find people who are likely to buy from you. We do this
            by understanding your ideal customer and what makes your products or
            services special.
          </p>
          <p className="font-poppins text-_1626">
            To find your right audience, We use different methods like creating
            helpful content, making your website easy to find on Google, running
            ads, and reaching out on social media. We look at data to see what
            works best for your business and keep improving our methods to get
            you the best results.
          </p>
        </div>
        <div className="hidden xl:block text-center xl:px-0 xl:max-w-[560px] 3xl:min-w-[560px] 2xl:px-0">
          <StaticImage
            src="../../../images/lead-generation.webp"
            alt="Placeholder"
            objectFit="contain"
            className="mx-auto xl:h-[520px]"
          />
        </div>
      </div>
    </section>
  );
};

export default IntroLeadGenSection;
