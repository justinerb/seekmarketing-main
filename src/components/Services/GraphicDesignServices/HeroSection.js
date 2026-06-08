import React from "react";
import DataDigitalBG from "../../../images/data-digital-bg.webp";
import { Link } from "gatsby";
import { isArray } from "lodash";

const HeroSection = ({ header, subText, ctaText, ctaLink }) => {
  return (
    <section
      className="wavy-bg w-full flex flex-col
                        items-center justify-center py-14 px-10 lg:px-24"
      style={{
        backgroundImage: `url(${DataDigitalBG})`,
        backgroundSize: "cover",
      }}
    >
      <div className="xl:max-w-screen-3xl xl:mx-auto text-white text-center">
        <h1 className="font-farnham-text md:max-w-[908px] md:mx-auto text-_3646 lg:text-_5565 pb-14">
          {header}
        </h1>
        {subText && (
          isArray(subText) ? (
            subText.map((item, index) => (
              <p key={index} className={`text-1626 lg:text-2131 font-poppins [&>a]:text-seekred [&>a]:hover:!underline ${index !== subText.length && "pb-4"}`} dangerouslySetInnerHTML={{ __html: item }}></p>
            ))
          ) : (
            <p className="text-1626 lg:text-2131 font-poppins [&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: subText }}></p>
          )
        )}
      </div>
      {(ctaText || ctaLink) && (
        <Link to={ctaLink || "/contact"} className="mb-5" target="_self">
          <button className="font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 mt-14 block rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
            {ctaText || "Get a Design Consultation Today"}
          </button>
        </Link>
      )}
    </section>
  );
};

export default HeroSection;
