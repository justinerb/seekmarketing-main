import React from 'react';

import DesktopVideo from '../../videos/1-OurStory.mp4';
import MobileVideo from '../../videos/About-Mobile.mp4';

const AboutHeroSection = () => {
  return (
    <section className="md:-mt-20 h-lvh relative overflow-hidden bg-[#161616]">
      {/* Desktop video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-contain hidden lg:block"
      >
        <source src={DesktopVideo} type="video/mp4" />
      </video>

      {/* Mobile video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover lg:hidden"
      >
        <source src={MobileVideo} type="video/mp4" />
      </video>
    </section>
  );
};

export default AboutHeroSection;