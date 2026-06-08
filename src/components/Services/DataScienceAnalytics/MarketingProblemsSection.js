import React from 'react';
import InfinityIcon from "../../InfinityIcon";
import {StaticImage} from "gatsby-plugin-image";

const MarketingProblemsSection = () => {
  return (
    <section className="text-_1626 bg-gray-100 py-14 px-10 lg:px-24">
      <div className="gap-10 flex flex-col xl:flex-row lg:items-center">
        <div className="pb-5 xl:pb-16 xl:w-3/6 space-y-5">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-center xl:text-left">
            The Marketing Problems We Solve
          </h2>
          <p className="font-poppins text-_1626 text-left">
            Our web analytics consulting services are designed to address some of the most common (and costly) challenges marketers face today:
          </p>

          <table className="border-0 text-_1630 [&>tbody>tr]:flex [&>tbody>tr]:items-center">
            <tbody>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td>You collect marketing data, but don't know how to use it</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td>Attribution is unclear, and you're not sure what's working</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td>You struggle to personalise campaigns at scale</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td>There's no visibility into ROI across your digital channels</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td>Your team lacks the tools or expertise for advanced analytics</td>
              </tr>
            </tbody>
          </table>

          <p className="font-poppins text-_1626 text-left">
            These issues lead to wasted spend, missed opportunities, and unclear results. Our role is to fix that, with a blend of strategy, automation, and insight from a dedicated marketing consultant and data science team.
          </p>
        </div>
        <div className="hidden xl:block xl:w-3/6 text-center xl:px-0 2xl:px-0">
          <StaticImage src="../../../images/data-digital.webp"
                       alt="Placeholder"
                       className="mx-auto xl:h-auto xl:w-fit 3xl:w-[560px]"/>
        </div>
      </div>
    </section>
  );
};

export default MarketingProblemsSection;