import React from "react";
import DataDigitalBG from "../../../images/data-digital-bg.webp";
import { Link } from "gatsby";
import { isArray } from "lodash";

const LeadGenHeroSection = ({ header, subText, ctaText, ctaLink }) => {
  return (
    <section
      className="wavy-bg md:h-[640px] lg:h-[700px] text-center text-white text-_1626 lg:text-_2131 w-full flex flex-col
                        items-center justify-center py-14 px-[30px] 420:px-10 lg:px-24"
      style={{
        backgroundImage: `url(${DataDigitalBG})`,
        backgroundSize: "cover",
      }}
    >
      <div className="xl:max-w-screen-3xl xl:mx-auto">
        <h1 className="font-farnham-text md:max-w-3xl md:mx-auto text-_4656 lg:text-_5565 pb-14">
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
      </div>
      {(ctaText || ctaLink) && (
        <Link
          to={ctaLink || "/contact"}
          className="w-full 420:w-auto font-farnham-text bg-seekred py-3 px-3 420:px-20 mt-14 block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95"
        >
          {ctaText || "Get a Web Development Consultation"}
        </Link>
      )}
    </section>
  );
};

export default LeadGenHeroSection;
