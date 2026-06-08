import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import DynamicImage from "../../DynamicImage";

const ChallengesSection = ({ Header, htmlContent, Image, ImageBank }) => {
  return (
    <section className="text-_1626 bg-gray-100 p-[30px] 420:px-10 md:px-14 md:py-10 xl:px-20 2xl:px-24 2xl:py-18 2xl:pt-24 3xl:py-14">
      <div className="gap-10 flex flex-col xl:flex-row lg:items-center">
        <div className="pb-5 xl:pb-16 xl:w-3/6 space-y-5 [&_a]:text-seekred [&_a]:hover:underline">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-left md:text-center xl:text-left">
            {Header}
          </h2>
          {htmlContent}
        </div>
        <div className="xl:flex flex-col items-center xl:w-3/6 text-center xl:px-0 2xl:px-0">
          <DynamicImage
            src={Image}
            images={ImageBank}
            alt={Header}
            className="mx-auto xl:h-auto xl:w-fit 3xl:w-[560px]"
          />
        </div>
      </div>
    </section>
  );
};

export default ChallengesSection;
