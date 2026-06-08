import React from 'react';
import DataDigitalBG from '../../../images/data-digital-bg.webp';
import { Link } from 'gatsby';

const DataHeroSection = () => {
  return (
    <section className="wavy-bg md:h-[640px] lg:h-[700px] text-center text-white text-_1626 lg:text-_2131 w-full flex flex-col
                        items-center justify-center py-14 px-10 lg:px-24"
      style={{
        backgroundImage: `url(${DataDigitalBG})`,
        backgroundSize: 'cover',
      }}>
      <div className="flex flex-col items-center justify-center xl:max-w-screen-3xl xl:mx-auto">
        <h1 className="font-farnham-text text-center md:max-w-3xl md:mx-auto text-_4656 lg:text-_5565 pb-10 lg:pb-14">
          Digital PR Services That Build Authority & Drive Growth
        </h1>
        <p className="text-center text-_1626 font-poppins lg:max-w-[65%]">
          Old-school PR isn't enough anymore to make your brand stand out. Our digital PR services help you build
          authority and grow your business online in today’s internet-centred era. We use smart internet tactics and
          data to help your brand shine and get real results.
        </p>
      </div>
      <Link to='/contact' target='_self'>
        <button className="font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
          Get a Digital PR Consultation Today
        </button>
      </Link>
    </section>
  );
};

export default DataHeroSection;