import React from "react";
import DataDigitalBG from "../../../images/data-digital-bg.webp";
import { Link } from "gatsby";

const DataHeroSection = () => {
  return (
    <section
      className="wavy-bg md:h-[640px] lg:h-[700px] text-center text-white text-_1626 lg:text-_2131 w-full flex flex-col
                        items-center justify-center py-14 px-8 lg:px-24"
      style={{
        backgroundImage: `url(${DataDigitalBG})`,
        backgroundSize: "cover",
      }}
    >
      <div className="xl:max-w-screen-3xl xl:mx-auto">
        <h1 className="font-farnham-text md:max-w-3xl xl:max-w-[920px] md:mx-auto text-_4656 lg:text-_5565 pb-14">
          Full-Service Creative and Content Marketing Agency
        </h1>
        <p className="font-poppins text-_1626 lg:text-_2131 xl:max-w-[1350px]">
          At Seek Marketing Partners, we develop data-led strategies built to
          drive performance at scale. Our content marketing services are built
          for ambitious businesses, the kind that manage multiple brands,
          audiences, or regions, and are designed to align every piece of
          content with real commercial outcomes.
        </p>
      </div>
      <Link to="/contact" target="_self">
        <button className="font-farnham-text text-_1826 bg-seekred px-8 py-3 lg:px-20 mt-14 block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
          Get a Content Marketing Consultation
        </button>
      </Link>

    </section>
  );
};

export default DataHeroSection;
