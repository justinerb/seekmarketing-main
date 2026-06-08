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
        <h1 className="font-farnham-text md:max-w-[908px] md:mx-auto text-_3646 lg:text-_5565 pb-14">
          Graphic Design That Drives Recognition, Engagement & Results
        </h1>
        <p className="text-_1626 lg:text-_2131 font-poppins">
          Graphic design is a key business asset, not just a decoration. It’s
          what makes your brand stand out, grab attention, and deliver
          measurable results. At Seek Marketing Partners, we harness the power
          of graphic design to help your business get noticed, engage your
          audience, and drive growth. From bold branding to impactful visuals,
          we create designs that elevate your marketing and support your goals.
        </p>
      </div>
      <Link to="/contact/" className="mb-5" target="_self">
        <button className="font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 mt-14 block rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
          Get In Touch
        </button>
      </Link>
    </section>
  );
};

export default HeroSection;
