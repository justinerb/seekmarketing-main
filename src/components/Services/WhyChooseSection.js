import React from 'react';
import InfinityIcon from "../InfinityIcon";
import { StaticImage } from "gatsby-plugin-image";

const WhyChooseSection = () => {
  return (
    <section className="text-_1626 bg-gray-100 p-10 md:px-14 md:py-10 xl:px-14 2xl:px-20">
      <div className="xl:max-w-screen-3xl xl:mx-auto gap-10 flex flex-col xl:flex-row lg:items-center">
        <div className="xl:w-3/6 4xl:w-auto text-left mx-auto">
          <h2 className="text-_3646 text-seekblue font-farnham-text pb-5 text-center xl:text-left">
            Why Businesses Choose Seek Marketing Partners
          </h2>
          <p className="pb-5 text-left">
            Working with us means working with a team that’s focused on one thing: <strong>outcomes</strong>. Seek Marketing Partners
            offers serious, data-led, enterprise-grade operations, and our clients feel that difference from day one.
          </p>
          <p className="pb-5 text-left">
            Here’s what sets our digital marketing services apart:
          </p>
          <table className="border-0">
            <tbody>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td>Proven experience with multi-location and enterprise brands</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td>Transparent reporting, no jargon</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td>Industry-specific strategies and competitive intelligence</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td>Ongoing optimisation backed by data, not hunches</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td>A full-stack marketing team across all key disciplines</td>
              </tr>
            </tbody>
          </table>
          <p className="pt-5 text-left">
            This isn’t theory. This is real marketing, built for real results.
          </p>
        </div>
        <div className="xl:w-3/6 text-center px-5 xl:px-0 2xl:px-0">
          <StaticImage src="../../images/Placeholder.png"
            alt="Placeholder"
            className="mx-auto xl:h-auto xl:min-w-[350px] xl:w-fit 3xl:w-[560px]" />
        </div>
      </div>
    </section>
    /*<section className="text-_1626 bg-gray-100 p-10 md:px-14 md:py-20 xl:px-20 2xl:px-32">
      <div className="xl:max-w-screen-3xl xl:mx-auto gap-10 flex flex-col 2xl:flex-row lg:items-center">
        <div className="md:pb-16 2xl:w-3/6">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-center pb-8">
            Why Businesses Choose Seek Marketing Partners
          </h2>
          <p className="pb-5 lg:pb-10 text-left">
            Working with us means working with a team that’s focused on one thing: outcomes. Seek Marketing Partners
            offers serious, data-led, enterprise-grade operations, and our clients feel that difference from day one.
          </p>
          <p className="pb-5 lg:pb-10 text-left">
            Here’s what sets our digital marketing services apart:
          </p>

          <table className="border-0">
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td>Proven experience with multi-location and enterprise brands</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td>Transparent reporting, no jargon</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td>Industry-specific strategies and competitive intelligence</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td>Ongoing optimisation backed by data, not hunches</td>
            </tr>
            <tr>
              <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
              <td>A full-stack marketing team across all key disciplines</td>
            </tr>
          </table>
        </div>
        <div className="2xl:w-3/6 text-center 1024:px-20 1024:w-full 2xl:px-0">
          <StaticImage src="../../images/Placeholder.png"
                       alt="Placeholder"
                       className="mx-auto 1024:h-auto"/>
        </div>
      </div>
    </section>*/
  );
};

export default WhyChooseSection;