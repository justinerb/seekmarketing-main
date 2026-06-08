import React from "react";
import DataDigitalBG from "../../../images/data-digital-bg.webp";
import { Link } from "gatsby";

const EmailMarketingHero = () => {
  return (
    <section
      className="wavy-bg w-full flex flex-col items-center justify-center py-14 px-[35px] lg:px-24"
      style={{
        backgroundImage: `url(${DataDigitalBG})`,
        backgroundSize: "cover",
      }}
    >
      <div className="xl:max-w-screen-3xl xl:mx-auto text-white text-center">
        <h1 className="font-farnham-text md:max-w-[73%] md:mx-auto text-_4656 lg:text-_5565 pb-[30px] lg:pb-14">
          Strategic Email Marketing Campaigns Drive Business Growth
        </h1>
        <p className="font-poppins text-_1626 lg:text-_2131 mb-14">
          Email marketing connects you directly with your customers and drives measurable growth.
          At Seek Marketing Partners, we know exactly how to leverage email marketing for large organisations.
          Our data-driven, no-nonsense approach cuts through the noise to solve your toughest marketing
          problems and deliver results that matter.
        </p>
        <p className="font-poppins text-_1626 lg:text-_2131">
          We don’t just send emails; we craft targeted campaigns designed to engage your
          audience, boost conversions, and maximise ROI. If you’re ready to stop guessing
          and start seeing real impact, it’s time to put email marketing to work for your
          business.
        </p>
      </div>
      <Link to="#emailServices">
        <button className="font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 mt-[30px] lg:mt-14 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] transition-transform duration-200 ease-in-out hover:scale-95">
          Explore Our Email Marketing Services
        </button>
      </Link>
    </section>
  );
};

export default EmailMarketingHero;
