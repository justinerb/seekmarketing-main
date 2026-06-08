import React from 'react';
import InfinityIcon from "../../InfinityIcon";
import { StaticImage } from "gatsby-plugin-image";

const WhatsNextCRO = () => {
  return (
    <section className="text-_1626 bg-gray-100 px-10 py-20 lg:px-24">
      <div className="xl:max-w-screen-3xl xl:mx-auto gap-10 flex flex-col lg:flex-row lg:items-start">
        <div className="flex-1">
          <StaticImage src="../../../images/whatsnextcro.png"
            alt="Placeholder"
            className="w-full h-full" />
        </div>
        <div className="pb-5 xl:pb-16 flex-1">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-left pb-8">
            What’s Next in CRO?
          </h2>
          <p className="pb-5 text-_1626 font-poppins text-left">
            As a forward-thinking CRO agency, we’re already testing what’s next:
          </p>

          <table className="border-0 lg:ml-8 text-_1630 font-poppins [&>tr]:flex [&>tr]:items-center">
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td>AI-driven personalisation at scale</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td>Voice and visual search  CRO</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td>Advanced segmentation using first-party data</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td>Multi-page testing across complex sales funnels</td>
            </tr>
          </table>

          <p className="pt-5 text-_1626 font-poppins text-left">
            We keep our clients ahead of the curve while focusing on the basics that still drive results.
          </p>
        </div>

      </div>
    </section>
  );
};

export default WhatsNextCRO;