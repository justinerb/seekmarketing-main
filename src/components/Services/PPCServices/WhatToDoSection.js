import React from "react";
import { Link } from "gatsby";

const WhatToDoSection = ({ header, content, ctaText1, ctaLink1, ctaText2, ctaLink2 }) => {
  return (
    <section className={
      "flex flex-col gap-5 pt-[30px] pb-20 lg:py-20 px-[30px] 420:px-10 lg:px-[100px] bg-white"
      + "[&>p]:text-_1626 [&>p]:text-seekblack [&>p]:font-poppins"
      + "[&>a]:text-seekred [&>a]:hover:!underline"
    }>
      <h2 className="text-_3646 text-seekblack font-farnham-text text-center">
        {header}
      </h2>
      {content}
      <div className="flex flex-col lg:flex-row gap-x-6 justify-center items-center">
        {(ctaText1 || ctaLink1) && (
          <Link to={ctaLink1 || "/digital-marketing-case-studies"} className="max-w-[442px] w-full lg:w-auto">
            <button className="w-full lg:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-5 lg:py-3 px-3 420:px-20 mt-[30px] lg:mt-12 block rounded-[20px] lg:rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
              {ctaText1 || "View Our Case Studies"}
            </button>
          </Link>
        )}
        {(ctaText2 || ctaLink2) && (
          <Link to={ctaLink2 || "/digital-marketing-case-studies"} className="max-w-[442px] w-full lg:w-auto">
            <button className="w-full lg:w-auto font-farnham-text bg-seekgreen text-_1626 lg:text-_1826 text-white py-5 lg:py-3 px-3 420:px-20 mt-[30px] lg:mt-12 block rounded-[20px] lg:rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
              {ctaText2 || "Get a Free Consultation"}
            </button>
          </Link>
        )}
      </div>
    </section>
  );
};

export default WhatToDoSection;
