import React from 'react';
import { StaticImage } from "gatsby-plugin-image";
import ServicesHeroBG from "../../images/hero_bg.webp";
import { Link } from 'gatsby';

const ServicesHeroSection = () => {
  return (
    <section className="bg-seekblack md:h-[640px] lg:h-[700px] text-center text-white text-_1626 lg:text-_2131 w-full flex flex-col
                        items-center justify-center py-14 px-10 lg:px-24"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgb(0, 0, 0, 0.2)), url(${ServicesHeroBG})`,
        backgroundSize: 'cover',
      }}>
      <div className="xl:max-w-screen-3xl xl:mx-auto">
        <h1 className="font-farnham-text text-_3646 lg:text-_5565 pb-14">
          Performance-Driven Digital Marketing Services That Deliver Real Results
          <span className="mt-5 h-[2px] w-[60px] mx-auto lg:mx-0 block lg:hidden bg-seekgrey"></span>
        </h1>
        <p>At Seek Marketing Partners, we provide data-driven, performance-focused digital marketing services built for B2B and enterprise brands. Whether you're looking to boost visibility, improve lead quality, or scale your growth across multiple channels, our team delivers measurable results. No fluff or fillers. Just proven digital marketing solutions that work.</p>
        <Link to='/contact' target='_self'>
          <button className="font-farnham-text text-_1826 bg-seekred px-8 py-3 lg:px-20 mt-14 mx-auto block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Get Your Digital Marketing Consultation Today
          </button>
        </Link>
      </div>
    </section>
  );
};

export default ServicesHeroSection;