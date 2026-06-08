import React from 'react';
import {StaticImage} from "gatsby-plugin-image";
import InfinityIcon from "../../InfinityIcon";
import {Link} from "gatsby";

const WhatIsWhiteLabelSection = () => {
  return (
    <section className="text-_1626 px-8 pt-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 3xl:pt-20 4xl:px-0">
      <div className="xl:max-w-screen-3xl xl:mx-auto flex flex-col xl:flex-row xl:gap-x-10 lg:items-center lg:justify-center pb-16">
        <div className="pb-5 xl:w-1/2 3xl:w-fit space-y-5">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-left pb-5">
            What Is White Label Digital Marketing? <br className="hidden 3xl:block" />Why Agencies Use It
          </h2>
          <p className="font-poppins text-_1626">
            White label digital marketing is your agency’s secret weapon. You keep full control of your pricing,
            client relationships, and brand reputation, while we handle the delivery quietly in the background.
            <br/><br/>
            As more clients expect all-in-one marketing solutions, offering PPC, SEO, social media, and more isn’t
            optional anymore. But building and managing an in-house team can be a drain on time,
            budget, and focus. That’s where we come in.
          </p>

          <table className="border-0 xl:ml-10">
            <tbody>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pr-3 opacity-40 fill-black" /></td>
                <td className="">You sell the services under your name</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pr-3 opacity-40 fill-black" /></td>
                <td className="">We deliver results under the radar</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pr-3 opacity-40 fill-black" /></td>
                <td className="">Your clients never know we're there</td>
              </tr>
            </tbody>
          </table>

          <p className="font-poppins text-_1626 pb-5">
            This isn't outsourcing it's levelling up your agency without the stress
          </p>

          <div className="w-full text-center 1024:w-[inherit] lg:mb-28">
            <Link to="/contact" className="xl:w-full lg:w-auto inline-block font-farnham-text text-_1826 bg-seekred text-white px-8 py-3 lg:px-5 1366:px-20 rounded-2xl
              shadow-[5px_5px_10px_0px_rgba(0,0,0,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
              Schedule a Call
            </Link>
          </div>

        </div>
        <div className="text-center pt-10 xl:pt-0 xl:px-0 xl:max-w-[560px] 3xl:min-w-[560px] 2xl:px-0">
          <StaticImage src="../../../images/white-label-image.webp"
                       alt="Placeholder"
                       objectFit="contain"
                       className="mx-auto xl:h-[520px]"/>
        </div>
      </div>
    </section>
  );
};

export default WhatIsWhiteLabelSection;