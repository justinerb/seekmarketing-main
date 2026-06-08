import React from 'react';
import {StaticImage} from "gatsby-plugin-image";
import {Link} from "gatsby";

const WhiteLabelMarketingSection = () => {
  return (
    <section className="text-_1626 px-8 py-14 1024:px-20 2xl:px-24 3xl:py-20 3xl:px-28 bg-seeklightergrey">
      <div className="xl:max-w-screen-3xl xl:mx-auto">
        <div className="pb-12 xl:text-center 3xl:max-w-[1091px] mx-auto">
          <h2 className="text-_3646 text-seekblue font-farnham-text pb-5">
            Why Agencies Love White Label Digital Marketing Services
          </h2>
          <p className="pb-5">Every agency hits a ceiling at some point. That’s where a trusted white label digital
            marketing agency can help you scale without the overheads. Here’s how we help you smash through it:</p>
        </div>
      </div>
      <div className="flex w-full flex-row flex-wrap items-center justify-center
                        px-2 1440:px-1.5 2xl:px-0
                        gap-10 md:gap-24 1024:gap-10 xl:gap-5 2xl:gap-12 3xl:gap-16">

        <div className="flex flex-col xl:flex-row items-center w-[40%] xl:w-[30%] gap-x-3">
          <StaticImage src="../../../images/icon_retainclients.webp" alt="Retain More Clients" objectFit="contain" className="size-[100px]" />
          <div className="xl:w-[260px] space-y-1 text-center pt-5 xl:pt-0 xl:text-left">
            <p className="font-farnham-text text-_2131">Retain More Clients</p>
            <p className="text-center xl:text-left text-_1626">Stop them wandering off for services you don’t offer.</p>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row items-center w-[40%] xl:w-[30%] gap-x-3">
          <StaticImage src="../../../images/icon_contracts.webp" alt="Win Bigger Contracts" objectFit="contain" className="size-[100px]" />
          <div className="xl:w-[260px] space-y-1 text-center pt-5 xl:pt-0 xl:text-left">
            <p className="font-farnham-text text-_2131">Win Bigger Contracts</p>
            <p className="text-center xl:text-left text-_1626">Pitch confidently with a full-service offer.</p>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row items-center w-[40%] xl:w-[30%] gap-x-3">
          <StaticImage src="../../../images/icon_scale.webp" alt="Scale Without Stress" objectFit="contain" className="size-[100px]" />
          <div className="xl:w-[260px] space-y-1 text-center pt-5 xl:pt-0 xl:text-left">
            <p className="font-farnham-text text-_2131">Scale Without Stress</p>
            <p className="text-center xl:text-left text-_1626">Grow without adding headcount or overheads.</p>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row items-center w-[40%] xl:w-[30%] gap-x-3">
          <StaticImage src="../../../images/icon_protect.webp" alt="Protect Your Reputation" objectFit="contain" className="size-[100px]" />
          <div className="xl:w-[260px] space-y-1 text-center pt-5 xl:pt-0 xl:text-left">
            <p className="font-farnham-text text-_2131">Protect Your Reputation</p>
            <p className="text-center xl:text-left text-_1626">Deliver expert work every time.</p>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row items-center w-[40%] xl:w-[30%] gap-x-3">
          <StaticImage src="../../../images/icon_focus.webp" alt="Stay Focus" objectFit="contain" className="size-[100px]" />
          <div className="xl:w-[260px] space-y-1 text-center pt-5 xl:pt-0 xl:text-left">
            <p className="font-farnham-text text-_2131">Stay Focus</p>
            <p className="text-center xl:text-left text-_1626">Keep your team doing what they do best.</p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-center w-[40%] xl:w-[30%]">
          <p className="self-start text-_1626 3xl:w-[90%]">
            We’ve been in the agency game long enough to know how critical this is. That’s exactly why we set up our
            white label programme to back you up every step of the way.
          </p>
          <div className="hidden xl:flex self-start flex-row items-center justify-center 3xl:w-[90%] space-x-3">
            <Link to={'/about'} className="underline font-farnham-text pt-1">Learn More About Us</Link>
            <StaticImage src="../../../images/image-arrow-about.webp" alt="Link" />
          </div>
        </div>

      </div>

      <div className="xl:hidden text-seekred text-_2125 mt-10 self-start flex flex-row items-center justify-center 3xl:w-[90%] space-x-3">
        <Link to={'/about'} className="underline font-farnham-text pt-1">Learn More About Us</Link>
        <StaticImage src="../../../images/image-arrow-about-red.webp" alt="Link" />
      </div>

    </section>
  );
};

export default WhiteLabelMarketingSection;