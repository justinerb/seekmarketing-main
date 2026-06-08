import React from "react";
import DynamicImage from "../../DynamicImage";
import { Link } from "gatsby";

const WhyChooseSection = ({ header, content, image = "WhySeek.png", images, ctaText, ctaLink }) => {
  return (
    <section className="flex flex-col 1440:flex-row gap-10 lg:gap-16 py-20 px-[30px] 420:px-10 lg:px-[100px] bg-[#EEEEEE]">
      <div className="flex flex-col items-start lg:items-center justify-center">
        <div className="flex flex-col sm:flex-row items-center justify-center w-full xl:w-[503px] gap-5">
          <DynamicImage 
            src={image}
            images={images}
            alt="Placeholder"
            className="rounded-[20px] max-w-[100px] sm:min-w-[133px]"
          />
          <h2 className="text-_3646 text-seekblack font-farnham-text 1024:max-w-[350px] text-left 1024:text-left 1440:text-right">
            {header}
          </h2>
        </div>
        {(ctaText || ctaLink) && (
          <Link to={ctaLink || "/about"} className="hidden 1024:max-w-[500px] xl:max-w-full 1440:block w-full mx-auto">
            <button className="w-full font-farnham-text bg-seekblack text-_1626 lg:text-_1826 text-white py-3 px-20 mt-12 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
              {ctaText || "About Us"}
            </button>
          </Link>
        )}
      </div>
      <div className="flex flex-col gap-[30px] [&>p]:text-_1626 [&>p]:text-seekblack [&>p]:font-poppins">
        {content && (content)}
      </div>
      <div className="1440:hidden w-full flex justify-center">
        {(ctaText || ctaLink) && (
          <Link to={ctaLink || "/about"} className="w-full max-w-[482px]">
            <button className="w-full font-farnham-text bg-seekblack text-_1626 lg:text-_1826 text-white py-3 px-3 420:px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
              {ctaText || "About Us"}
            </button>
          </Link>
        )}
      </div>
    </section>
  );
};

export default WhyChooseSection;
