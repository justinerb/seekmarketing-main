import React from 'react';
import DataDigitalBG from '../../../images/data-digital-bg.webp';
import { Link } from 'gatsby';

const DataHeroSection = () => {
  return (
    <section className="wavy-bg md:h-[640px] lg:h-[550px] text-center text-white text-_1626 lg:text-_2131 w-full flex flex-col
                        items-center justify-center py-14 px-10 lg:px-24"
      style={{
        backgroundImage: `url(${DataDigitalBG})`,
        backgroundSize: 'cover',
      }}>
      <div className="xl:max-w-screen-3xl xl:mx-auto">
        <h1 className="font-farnham-text md:max-w-3xl md:mx-auto text-_4656 lg:text-_5565 pb-14">
          Get Actionable Insights from a Data Science Marketing Agency
          {/*<span className="mt-5 h-[2px] w-[60px] mx-auto lg:mx-0 block lg:hidden bg-seekgrey"></span>*/}
        </h1>
        <p className='text-_1626 lg:text-_2131 font-poppins max-w-[1257px]'>Marketing without data is guesswork, which costs you more money. As a leading data science marketing agency, Seek Marketing Partners helps you turn raw data into real results. Whether you’re drowning in reports or struggling to connect insights with outcomes, our solutions empower you to make confident, strategic decisions that drive growth.</p>
      </div>
      <Link to='/contact' target='_self'>
        <button className="font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
          Get a Data Science &amp; Analytics Consultation
        </button>
      </Link>
    </section>
  );
};

export default DataHeroSection;