import React from 'react';
import { Link } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";
//import WhitePaperHeroBG from '../../../images/white-label-hero-bg.jpg';
import WhiteLabelHeroVideo from "../../../videos/Services-WhiteLabel-Hero.mp4";

const WhiteLabelHeroSection = () => {
  return (
    <section className="bg-black h-lvh relative md:h-[640px] lg:h-lvh lg:max-h-[1000px] text-center text-white text-_1626 lg:text-_2131 w-full flex flex-col
                        items-center justify-center lg:justify-start lg:justify-center py-14 px-5 1024:px-10 lg:px-24"
      /*style={{
        backgroundImage: `url(${WhitePaperHeroBG})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center -10px'
      }}*/
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="flex-none absolute top-0 left-0 right-0 w-full h-full object-cover lg:block"
      >
        <source src={WhiteLabelHeroVideo} type="video/mp4" />
      </video>
      <div className="xl:max-w-screen-3xl xl:mx-auto z-10">
        <div className="hidden xl:block mb-10">
          <StaticImage src="../../../images/SMPIconWhite.png" alt="WhySeek logo" className="h-[94px] w-[75px]" />
        </div>
        <h1 className="font-farnham-text md:mx-auto text-_5565 pb-10">
          Your Trusted<br className="md:hidden" /> White Label <br className="hidden lg:block" />Digital Marketing Agency<br className="md:hidden" /> Partner
        </h1>
        <p>
          Full-service digital marketing support — your brand, our expertise.
        </p>
        <div className="lg:mb-28 text-_1826">
          <Link to="/contact" className="font-farnham-text text-_1826 bg-seekred px-8 py-3 lg:px-20 mt-14 inline-block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Get In Touch
          </Link>
        </div>
      </div>

    </section>
  );
};

export default WhiteLabelHeroSection;