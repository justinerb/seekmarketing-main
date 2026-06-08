import React from "react";
import DataDigitalBG from "../../../images/data-digital-bg.webp";
import { Link } from "gatsby";

const HeroSection = () => {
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
        <h1 className="font-farnham-text md:max-w-[908px] md:mx-auto text-_4656 lg:text-_5565 pb-14">
          Expert Conversion Rate Optimisation Services for Growth
        </h1>
        <p className="text-_1626 lg:text-_2131 font-poppins pb-4">
          At Seek Marketing Partners, we don’t just drive traffic—we help you make the most of it.
          Our conversion rate optimisation services are built for businesses that want to squeeze more
          value from every visitor. No vague promises or flashy gimmicks—just measurable improvements
          that move the needle.
        </p>
        <p className="text-_1626 lg:text-_2131 font-poppins">
          We work with enterprise brands, multi-site operations, and fast-growth companies that need a
          reliable, data-led partner to get results. Whether you're managing a complex e-commerce platform,
          B2B lead gen engine, or software trial funnel, we help you convert more users into customers,
          subscribers, and sales.
        </p>
      </div>
      <Link to="/contact" target="_self">
        <button className="font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 mt-14 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
          Get a CRO Consultation Today
        </button>
      </Link>
    </section>
  );
};

export default HeroSection;
