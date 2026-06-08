import React from "react";
import CardFeatures from "../../CardFeatures";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

import DynamicImage from "../../DynamicImage";

const ExploreMoreSection = ({ Header, subHeader, Cards = [], ImageBank, CTA }) => {
  return (
    <section
      id="seoServices"
      className="flex flex-col gap-8 bg-white py-10 px-[30px] 420:px-10 md:px-14 md:py-10 xl:px-20 2xl:px-24 2xl:py-18 3xl:py-20"
    >
      <h2 className="text-_3646 text-seekblack text-center font-farnham-text">
        {Header}
      </h2>
      <p className="text-_1626 text-seekblack text-center font-poppins">
        {subHeader}
      </p>
      <div className="w-full grid grid-cols-[repeat(auto-fit,_minmax(260px,_1fr))] 420:grid-cols-[repeat(auto-fit,_minmax(320px,_1fr))] 1440:grid-cols-2 gap-x-16 gap-y-5 1024:gap-y-20 810:max-h-[1170px] 1024:max-h-full overflow-auto 1024:overflow-visible scrollbar-hidden">
        {Cards.length > 0 &&
          Cards.map((card) => {
            return (
              <CardFeatures
                title={card?.title}
                content={card?.content}
                classStyle={card?.classStyle}
                buttonLink={card?.buttonLink}
              >
                <DynamicImage
                  src={card?.imageSrc}
                  images={ImageBank}
                  alt={card?.title}
                  className="shrink-0 w-[80px] h-[80px]"
                />
                {/* <StaticImage
                  src={card?.imageSrc}
                  alt="Here Arrow"
                  width={80}
                  height={80}
                /> */}
              </CardFeatures>
            );
          })}
      </div>
      <div className="flex flex-col 1024:flex-row gap-5 420:mx-auto 1024:mb-8">
        <Link
          to={CTA?.ctaLink1 || "../"}
          className="w-full 420:w-auto flex justify-center font-farnham-text text-center bg-seekblack text-_1626 1024:text-_1826 text-white py-3 px-3 420:px-10 810:px-20 1024:mt-14 rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform"
        >
          {CTA?.ctaText1 || "Explore Our SEO Services"}
        </Link>
        <Link
          to={CTA?.ctaLink2 || "/contact"}
          target="_self"
          className="w-full 420:w-auto flex justify-center font-farnham-text text-center bg-seekred text-_1626 1024:text-_1826 text-white py-3 px-3 420:px-10 810:px-20 1024:mt-14 rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform"
        >
          {CTA?.ctaText2 || "Get an SEO consultation"}
        </Link>
      </div>
    </section>
  );
};

export default ExploreMoreSection;
