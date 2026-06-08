import React from 'react';
import { Link } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";
//import WhitePaperHeroBG from '../../../images/white-label-hero-bg.jpg';
import WhiteLabelHeroVideo from "../../../videos/Services-WhiteLabel-Hero.mp4";
import { isArray } from "lodash";


const WhiteLabelHeroSection = ({ header, subText, ctaText, ctaLink }) => {
  return (
    <section className="bg-black h-lvh relative md:h-[640px] lg:h-lvh lg:max-h-[1000px] text-center text-white text-_1626 lg:text-_2131 w-full flex flex-col
                        items-center justify-center lg:justify-start lg:justify-center py-14 px-5 1024:px-10 lg:px-24"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="flex-none absolute top-0 left-0 right-0 w-full h-full object-cover lg:block"
      >
        <source src={WhiteLabelHeroVideo} type="video/mp4" />
      </video>
      <div className="xl:max-w-screen-3xl xl:mx-auto z-10">
        <div className="hidden xl:block mb-10">
          <StaticImage src="../../../images/SMPIconWhite.png" alt="WhySeek logo" className="h-[94px] w-[75px]" />
        </div>
        <h1 className="font-farnham-text md:mx-auto text-_5565 pb-10">
          {header}
        </h1>
        {subText && (
          isArray(subText) ? (
            subText.map((item, index) => (
              <p key={index} className={`[&>a]:text-seekred [&>a]:hover:!underline ${index !== subText.length && "pb-4"}`} dangerouslySetInnerHTML={{ __html: item }}></p>
            ))
          ) : (
            <p className="[&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: subText }}></p>
          )
        )}

        {(ctaText || ctaLink) && (
          <div className="lg:mb-28 text-_1826">
            <Link to={ctaLink || "/contact"} className="font-farnham-text text-_1826 bg-seekred px-8 py-3 lg:px-20 mt-14 inline-block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
              {ctaText || "Get a Free Consultation"}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default WhiteLabelHeroSection;