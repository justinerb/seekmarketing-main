import React from 'react';
import DataDigitalBG from '../../../images/data-digital-bg.webp';
import { Link } from 'gatsby';

const LeadGenHeroSection = () => {
  return (
    <section className="wavy-bg md:h-[640px] lg:h-[700px] text-center text-white text-_1626 lg:text-_2131 w-full flex flex-col
                        items-center justify-center py-14 px-10 lg:px-24"
      style={{
        backgroundImage: `url(${DataDigitalBG})`,
        backgroundSize: 'cover',
      }}>
      <div className="xl:max-w-screen-3xl xl:mx-auto">
        <h1 className="font-farnham-text md:max-w-[1010px] md:mx-auto text-_4656 lg:text-_5565 pb-14">
          Lead Generation Services That are Built for Revenue, Not Just Leads
        </h1>
        <p className="font-poppins text-_1626 lg:text-_1826 pb-6">
          At Seek Marketing Partners, we understand how frustrating it is to pour time
          and money into marketing campaigns that don’t deliver real results. With your
          sales pipeline drying up, you might even be thinking of giving up. But wait!
          We are here to partner with you and create campaigns that will surely turn
          leads into customers.
        </p>
        <p className="font-poppins text-_1626 lg:text-_1826">
          We focus on generating high-quality leads that actually turn into customers
          and boost your income. Our lead generation services use smart technology and
          data to create lead generation campaigns that match your business goals and
          target the right people.
        </p>
      </div>
      <Link to="/contact" target="_self">
        <button className="font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-20 mt-14 block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
          Get a Lead Generation Consultation Today
        </button>
      </Link>
    </section>
  );
};

export default LeadGenHeroSection;