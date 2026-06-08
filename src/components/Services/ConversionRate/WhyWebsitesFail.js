import React from 'react';
import InfinityIcon from "../../InfinityIcon";
import {StaticImage} from "gatsby-plugin-image";

const WhyWebsitesFail = () => {
  return (
    <section className="text-_1626 bg-gray-100 p-10 1024:px-24">
      <div className="xl:max-w-screen-3xl xl:mx-auto gap-10 flex flex-col 1024:flex-row 1024:items-start">
        <div className="py-5 pb-0 xl:pb-16 flex-1">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-left pb-8">
             Why Most Websites Fail to Convert
          </h2>
          <p className="pb-5 text-left text-_1626 font-poppins">
            If your site isn’t converting, it’s not working. Simple as that.
          </p>
          <p className="pb-5 text-left text-_1626 font-poppins">
            Plenty of businesses spend thousands getting traffic from paid ads, SEO, or social, but very few take the time to optimise what happens once people arrive. The result? Missed revenue, wasted ad spend, and a long list of ‘maybes’ that never turn into customers.
          </p>
          <p className="pb-5 text-left text-_1626 font-poppins">
            Common conversion blockers we solve:
          </p>
          <table className="border-0 [&>tr]:flex [&>tr]:items-center">
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td className='text-_1630 font-poppins'>Cluttered or confusing page layouts</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td className='text-_1630 font-poppins'>Forms that are too long, too slow, or just badly timed</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td className='text-_1630 font-poppins'>Weak calls to action buried in content</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td className='text-_1630 font-poppins'>Poor mobile usability</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td className='text-_1630 font-poppins'>Slow page speeds and technical snags</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td className='text-_1630 font-poppins'>Messaging that doesn’t align with user intent</td>
            </tr>
          </table>

          <p className="pt-5 text-left text-_1626 font-poppins">
             Most of these issues aren’t about design—they’re about friction. As a CRO agency, we eliminate that friction using data, testing, and real-world behaviour.
          </p>
        </div>
        <div className="items-center justify-center flex py-5">
          <StaticImage src="../../../images/conversion-rate-graphic.png"
                       alt="Placeholder"
                       objectFit="contain"
                       className="w-full h-full 1024:w-[410px] 1024:h-auto 1366:w-[450px] 3xl:w-[560px]"/>
        </div>
      </div>
    </section>
  );
};

export default WhyWebsitesFail;