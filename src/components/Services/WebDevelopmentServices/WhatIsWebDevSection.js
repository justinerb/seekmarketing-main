import React from 'react';
import DynamicImage from "../../DynamicImage";

const WhatIsWebDevSection = ({ header, content, image, images }) => {
  return (
    <section className="text-_1626 px-[30px] 420:px-10 pt-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 3xl:pt-20 4xl:px-0">
      <div className="xl:max-w-screen-3xl xl:mx-auto flex flex-col xl:flex-row xl:gap-x-10 lg:items-center lg:justify-center pb-16">
        <div className="pb-5 xl:w-1/2 3xl:w-fit space-y-5 [&_a]:text-seekred [&_a]:hover:!underline">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-center xl:text-left pb-10">
            {header}
          </h2>
          {content && (content)}
        </div>
        <div className="hidden xl:block text-center xl:px-0 xl:max-w-[560px] 3xl:min-w-[560px] 2xl:px-0">
          <DynamicImage
            src={image || "web-development.webp"}
            images={images}
            alt={header}
            className="mx-auto xl:h-[520px] object-contain"
            objectFit="contain"
          />
        </div>
      </div>
    </section>
  );
};

export default WhatIsWebDevSection;