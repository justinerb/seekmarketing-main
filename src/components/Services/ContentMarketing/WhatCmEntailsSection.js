import React from "react";
import { StaticImage } from "gatsby-plugin-image";

const WhatCmEntailsSection = () => {
  return (
    <section className="text-_1626 px-12 py-14 1024:px-20 xl:py-14 xl:px-20 2xl:py-18 2xl:py-24 3xl:py-14 3xl:px-32">
      <div className="xl:max-w-screen-3xl xl:mx-auto flex flex-col xl:flex-row xl:gap-20 lg:items-center lg:justify-center">
        <div className="pb-5 xl:w-1/2 3xl:w-fit">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-center 3xl:text-nowrap xl:text-left lg:pb-10 pb-6">
            What Our Content Marketing Services Entails
          </h2>
          <p className="text-_1626 font-poppins">
            At Seek Marketing Partners, our content marketing services are
            designed for businesses that need content that produces results. We
            build strategic, data-driven content ecosystems that align with your
            commercial goals, engage high-value audiences, and deliver
            measurable business results.
          </p>
          <p className="text-_1626 font-poppins">
            As a seasoned content marketing agency, we understand the
            operational complexity that comes with larger organisations. Whether
            you're managing multiple brands, teams, or territories, we deliver
            scalable content marketing solutions tailored for enterprise. More
            than just content marketing, our approach also blends intelligent
            insight, platform expertise, and performance-focused storytelling to
            support long-term growth, not just clicks and impressions.
          </p>
        </div>
        <div className="hidden lg:block text-center xl:px-0 xl:max-w-[560px] 3xl:min-w-[560px] 2xl:px-0">
          <StaticImage
            src="../../../images/content-writing.webp"
            alt="Placeholder"
            className="mx-auto xl:h-[520px]"
          />
        </div>
      </div>
    </section>
  );
};

export default WhatCmEntailsSection;
