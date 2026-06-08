import React from 'react';
import { Link } from "gatsby";
import DynamicImage from "../../DynamicImage";

const WhatIsWhiteLabelSection = ({ header, content, ctaText, ctaLink, image, images }) => {
  return (
    <section className="text-_1626 px-8 pt-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 3xl:pt-20 4xl:px-0">
      <div className="xl:max-w-screen-3xl xl:mx-auto flex flex-col xl:flex-row xl:gap-x-10 lg:items-center lg:justify-center pb-16">
        <div className="pb-5 xl:w-1/2 3xl:w-fit space-y-5 [&_p]:font-poppins [&_p]:text-_1626 [&_a]:text-seekred [&_a]:hover:!underline">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-left pb-5" dangerouslySetInnerHTML={{ __html: header }}></h2>
          {content && (content)}
          {(ctaText || ctaLink) && (
            <div className="w-full text-center 1024:w-[inherit] lg:mb-28">
              <Link to={ctaLink || "/contact"} className="xl:w-full lg:w-auto inline-block font-farnham-text text-_1826 bg-seekred !text-white px-8 py-3 lg:px-5 1366:px-20 rounded-2xl
              shadow-[5px_5px_10px_0px_rgba(0,0,0,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                {ctaText || "Schedule a Call"}
              </Link>
            </div>
          )}
        </div>
        <div className="text-center pt-10 xl:pt-0 xl:px-0 xl:max-w-[560px] 3xl:min-w-[560px] 2xl:px-0">
          <DynamicImage
            src={image || "white-label-image.webp"}
            images={images}
            alt={header}
            className="mx-auto xl:h-[520px]"
          />
        </div>
      </div>
    </section>
  );
};

export default WhatIsWhiteLabelSection;