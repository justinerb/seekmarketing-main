import React from 'react';
import InfinityIcon from "../../InfinityIcon";
import { StaticImage } from "gatsby-plugin-image";

const WhySeek = () => {
  return (
    <section className="bg-[#EEEEEE] p-10 lg:px-24">
      <div className="xl:max-w-screen-3xl xl:mx-auto gap-10 flex flex-col lg:flex-row lg:items-start">
        <div className="pb-5 xl:pb-16 flex-1">
          <div className="flex items-center gap-6 pb-14 lg:pb-8">
            <div className="block lg:hidden">
              <StaticImage src="../../../images/whyseek.png"
                alt="Placeholder"
                className="w-[120px] h-[120px] rounded-lg object-scale-down" />
            </div>
            <h2 className="text-_3646 text-seekblue font-farnham-text text-left">
              Why Seek Marketing Partners?
            </h2>
          </div>
          <p className="text-_1626 font-poppins pb-5 text-left">
            We’re not a bloated agency with junior execs fumbling through your data. We’re seasoned conversion rate optimisation specialists who focus on enterprise-grade results.
          </p>
          <p className="text-_1626 font-poppins pb-5 text-left">
            What sets us apart?
          </p>
          <table className="border-0 text-_1630 font-poppins [&>tr]:flex [&>tr]:items-center">
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td>Real expertise, not guesswork</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td>We focus only on what moves the needle</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td>Transparent reporting and flat-rate pricing</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td>A straight-talking, results-first approach</td>
            </tr>
          </table>

          <p className="pt-5 text-_1626 font-poppins text-left">
            We’re here to be your long-term growth partner. Not just another line item in the budget.
          </p>
        </div>
        <div className="hidden lg:block">
          <StaticImage src="../../../images/whyseek.png"
            alt="Placeholder"
            className="w-full h-full rounded-lg" />
        </div>
      </div>
    </section>
  );
};

export default WhySeek;