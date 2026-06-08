import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";
import DynamicImage from "../../DynamicImage";

const BenefitsSection = ({ Header, htmlContent, Image, ImageBank }) => {
  return (
    <section className="text-_1626 bg-[#EEEEEE] p-[30px] 420:px-10 md:px-14 md:py-10 xl:px-20 2xl:px-24 2xl:py-18 3xl:py-20">
      <div className="gap-14 flex flex-col xl:flex-row lg:items-center">
        <div className="hidden xl:flex flex-col items-center xl:w-3/6 text-center xl:px-0 2xl:px-0">
          <DynamicImage
            src={Image}
            images={ImageBank}
            alt={Header}
            className="mx-auto xl:h-auto xl:w-fit 3xl:h-[680px] 3xl:w-[670px] shadow-card"
          />
        </div>

        <div className="xl:w-3/6 space-y-5">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-left md:text-center xl:text-left">
            {Header}
          </h2>
          {htmlContent}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
