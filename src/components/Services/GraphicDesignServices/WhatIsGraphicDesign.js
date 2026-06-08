import React from 'react';
import DynamicImage from "../../DynamicImage";
import { Link } from 'gatsby';

const WhatIsGraphicDesign = ({ header, content, ctaText, ctaLink, image, images }) => {
  return (
    <section className="text-_1626 bg-gray-100 p-10 md:px-14 md:py-10 xl:px-20 xl:pt-24 1366:pt-20 2xl:px-32">
      <div className="xl:max-w-screen-3xl xl:mx-auto gap-10 flex flex-col lg:flex-row lg:items-start">
        <div className="flex flex-col gap-8 pb-5 xl:pb-16 flex-1 [&_p]:text-left [&_p]:text-1626 [&_p]:font-poppins [&_a]:text-seekred [&_a]:hover:!underline]">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-center lg:text-left">
            {header}
          </h2>
          {content && (content)}
          {(ctaText || ctaLink) && (
            <Link to={ctaLink || "/contact"} target='_self'>
              <button className="font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 mt-14 mx-auto lg:mx-0 block rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
                {ctaText || "Get a Design Consultation Today"}
              </button>
            </Link>
          )}
        </div>
        <div className="flex justify-center">
          <DynamicImage
            src={image || "GRAPHIC_cropped.png"}
            images={images}
            alt={header}
            className="w-full mx-auto h-full 1024:w-[560px] 1024:h-[520px] xl:w-[390px] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default WhatIsGraphicDesign;