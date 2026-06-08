import React from 'react';
import { StaticImage } from "gatsby-plugin-image";

const WhatIsSocialMediaMktgSection = () => {
  return (
    <section className="text-_1626 px-12 pt-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 3xl:pt-20 4xl:px-0">
      <div className="xl:max-w-screen-3xl xl:mx-auto flex flex-col gap-6 xl:flex-row xl:gap-x-10 lg:items-center lg:justify-center pb-16">
        <div className="pb-5 xl:w-1/2 3xl:w-fit space-y-8">
          <h2 className="text-_3646 text-seekblue font-farnham-text">
            What is Social Media Marketing?
          </h2>
          <p className="font-poppins text-_1626">
            Social media marketing is how large organisations promote their brand and engage with customers across
            popular social platforms. It involves creating and sharing compelling content, managing conversations,
            and running targeted ads that deliver measurable business outcomes.
          </p>
          <p className="font-poppins text-_1626">
            For enterprises, it’s far more than regular posting—it’s about leveraging data to make informed decisions,
            crafting impactful narratives, and driving results across multiple platforms and diverse audiences.
          </p>
          <p className="font-poppins text-_1626">
            Social media marketing for large businesses encompasses strategic content planning, community management,
            paid advertising, influencer partnerships, and rigorous performance analysis.
          </p>
          <p className="font-poppins text-_1626">
            Success requires deep expertise in each platform, understanding user behaviour, and applying best
            practices to ensure your message reaches the right audience effectively. Recognising the importance of
            social media marketing at this scale is key to sustaining competitive advantage and driving growth.
          </p>
        </div>
        <div className="text-center xl:px-0 xl:max-w-[560px] 3xl:min-w-[560px] 2xl:px-0">
          <StaticImage src="../../../images/social-media-marketing.webp"
            alt="Social Media Marketing"
            className="mx-auto xl:h-[520px]" />
        </div>
      </div>
    </section>
  );
};

export default WhatIsSocialMediaMktgSection;