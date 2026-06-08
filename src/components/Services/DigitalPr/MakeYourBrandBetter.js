import React from "react";
import InfinityIcon from "../../InfinityIcon";
import { Link } from "gatsby";

const MakeYourBrandBetter = () => {
  return (
    <section className="xl:max-w-screen-3xl xl:m-auto text-_1626 py-14 px-10 lg:px-24">
      <div className="w-full h-full flex flex-col gap-6 lg:gap-0 lg:flex-row items-stretch justify-between lg:border lg:border-seekblack">
        <div className="basis-full lg:basis-3/5 flex flex-col justify-center gap-4 px-14 lg:px-6 py-6">
          <h2 className="text-_3646 text-seekback font-farnham-text mb-4">
            Make Your Brand Better with Our Digital PR Services
          </h2>
          <p className="text-left font-poppins text-_1626">
            Visibility drives authority, and authority drives growth. Our digital PR services
            are designed to do exactly that. We combine strategic content, targeted outreach,
            and data-driven optimisation to boost your brand’s credibility and performance
            across every channel.
          </p>
          <p className="text-left font-poppins text-_1626">
            At Seek Marketing Partners, we focus on results that matter: stronger search rankings,
            increased media coverage, and higher-quality leads. If you’re ready to lead the conversation,
            not chase it, and we’re the partner to make it happen.
          </p>
        </div>
        <div className="basis-full lg:basis-2/5 bg-seekblack flex flex-col justify-center gap-4 px-16 lg:px-20 py-10">
          <p className="text-left text-seeklightgrey font-semibold font-poppins text-_1626">
            Book a call with us today for digital PR services. We’ll assess your current footprint,
            identify high-impact opportunities, and craft a strategy tailored to your goals,
            audience, and market.
          </p>
          <p className="text-left text-seeklightgrey font-poppins text-_1626">
            Take control of your brand narrative with a digital PR partner focused on long-term success.
            Let’s build something that lasts.
          </p>
          <Link to="/contact" target="_self">
            <button
              className="font-farnham-text text-_1826 text-white bg-seekred py-3 px-6 lg:px-12 rounded-2xl
            mx-auto shadow-[5px_5px_10px_0px_rgba(0,0,0,0.5)] mt-10 transform transition-transform duration-200 ease-in-out hover:scale-95"
            >
              Get a Digital PR Consultation
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MakeYourBrandBetter;
