import React from "react";
import DigitalImage from "./../../../images/digital-banner-image.webp";
import { Link } from "gatsby";

const DigitalBannerSection = () => {
  return (
    <section className="max-w-screen-3xl mx-auto xl:py-14">
      <div className="px-10 lg:px-24">
        <div className="flex flex-col-reverse 1024:flex-row text-white text-_1626">
          <div className="bg-seekblack text-left text-_1626 font-poppins w-full p-10 px-10 1024:px-16 1024:w-1/2 md:py-16 2xl:px-20 3xl:py-20 4xl:p-28 space-y-8">
            <p>
              By using our skills as a top online PR agency, we help you beat
              these problems and make your brand visible online.
            </p>
            <p>
              Our methods lead more people to know who you are, make you appear
              higher in search results, and place your company as a reliable
              expert in your industry.
            </p>
            <p>
              Through collected data, we ensure our ideas will work to get you
              the best results.
            </p>
            <br />
            <Link to="/contact" target="_self">
              <button className="w-full font-farnham-text text-_1826 bg-seekred py-3 px-20 block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                Explore our Digital PR Services
              </button>
            </Link>
          </div>
          <div
            className="w-full 1024:w-1/2 min-h-[400px] xl:min-h-full order-first 1024:order-last"
            style={{
              backgroundImage: `url(${DigitalImage})`,
              backgroundSize: "cover",
            }}
          >
            &nbsp;
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalBannerSection;
