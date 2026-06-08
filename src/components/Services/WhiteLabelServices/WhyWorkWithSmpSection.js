import React from 'react';
import DynamicImage from "../../DynamicImage";
import { Link } from "gatsby";

const WhyWorkWithSmpSection = ({ header, content, ctaText, ctaLink, image, images }) => {
  return (
    <section className="flex flex-row items-center justify-evenly bg-[#64707F] mb-24">

      <div className="hidden grow 3xl:block h-[90%] w-[716px] bg-[#64707F]">
        <DynamicImage
          src={image || "wl-smp-logo.webp"}
          images={images}
          alt={image || "Placeholder"}
          className="w-full h-[500px] bg-[#64707F] object-cover object-center"
        />
      </div>

      <div className="px-8 1024:px-10 xl:p-14 xl:py-10 bg-white">
        <div className="space-y-10 text-_1626 text-seekblack [&>a]:text-seekred [&>a]:hover:!underline">
          <h2 className="xl:text-center text-_3646 font-farnham-text">{header}</h2>
          {content && (content)}
        </div>

        {(ctaText || ctaLink) && (
          <div className="mt-14 mb-5">
            <Link to={ctaLink || "#"} className="font-farnham-text bg-seekblack text-white text-center mx-auto w-fit py-4 px-20 block
          rounded-2xl shadow-[6px_6px_5px_0px_rgba(0,0,0,0.5)] hover:bg-seekred">
              {ctaText || "See Our Awards & Certifications"}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default WhyWorkWithSmpSection;