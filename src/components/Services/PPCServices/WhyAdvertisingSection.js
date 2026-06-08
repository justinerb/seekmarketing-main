import React from "react";
import InfinityIcon from "../../InfinityIcon";
import DynamicImage from "../../DynamicImage";
import { Link } from "gatsby";

const WhyAdvertisingSection = ({ header, content, image = "PPC.png", images, ctaText, ctaLink }) => {
  return (
    <section className="text-_1626 bg-gray-100 p-[30px] 420:px-10 md:px-14 md:py-10 xl:px-20 2xl:px-24 2xl:py-18 2xl:pt-24 3xl:py-14">
      <div className="gap-10 flex flex-col xl:flex-row lg:items-center">
        <div className="pb-5 xl:pb-16 xl:w-3/6 space-y-5 [&>p]:text-left [&>p]:font-poppins [&>p]:text-_1626">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-left lg:text-center xl:text-left">
            {header}
          </h2>
          {content && (content)}
        </div>
        <div className="flex flex-col-reverse lg:flex-col gap-14 justify-center items-center xl:w-3/6 text-center xl:px-0 2xl:px-0">
          <DynamicImage
            src={image}
            images={images}
            alt="Placeholder"
            className="mx-auto xl:h-auto xl:w-fit 3xl:w-[560px]"
          />
          {(ctaText || ctaLink) && (
            <Link to={ctaLink || "/contact"} className="block h-fit w-full 420:w-fit">
              <button className="w-full 420:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-3 420:px-20 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                {ctaText || "Get a Free Consultation"}
              </button>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default WhyAdvertisingSection;
