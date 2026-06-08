import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import InfinityIcon from "../../InfinityIcon";

const WhySmpSection = () => {
  return (
    <section className="text-_1626 w-full bg-gray-100 px-12 py-16 md:px-14 1024:px-20 2xl:px-24 2xl:py-10 3xl:px-28">
      <div className="xl:max-w-screen-3xl xl:mx-auto gap-5 flex flex-col xl:flex-row lg:items-center">
        <div className="pb-5 md:py-10 xl:w-1/2 space-y-16">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-center xl:text-left">
            Why Leading Brands Choose Seek Marketing Partners
          </h2>
          <p className="text-_1626 font-poppins">
            When businesses invest in content marketing services, they need more
            than just words on a page. They want results that move the needle.
            That’s why organisations with complex needs and high expectations
            choose Seek Marketing Partners.
          </p>

          <table className="border-0">
            <tbody>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-5 opacity-50 !fill-black" />
                </td>
                <td className="pb-10 font-poppins text-_1626">
                  Decisions are made based on solid data and actionable
                  insights. This ensures your content marketing services target
                  and convert the right audience.
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td className="pb-10 font-poppins text-_1626">
                  Expertise and streamlined processes enable the production of
                  large volumes of high-quality, consistent content, delivered
                  on time, every time, even across multiple brands or regions.
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td className="pb-10 font-poppins text-_1626">
                  Clear, measurable results align directly with your business
                  goals, with reporting that connects content performance to
                  your KPIs so you always know what’s working and why.
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td className="pb-10 font-poppins text-_1626">
                  Continuous adoption of new platforms, tools, and technologies
                  keeps your content marketing agency offerings current and
                  future-proof.
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td className="font-poppins text-_1626">
                  Content strategies integrate smoothly with your wider
                  marketing efforts—from SEO and paid media to sales
                  enablement—amplifying your brand’s reach and impact. This
                  holistic approach is why our B2B content marketing services
                  stand out.
                </td>
              </tr>
            </tbody>
          </table>
          <p className="font-poppins text-_1626">
            In short, Seek Marketing Partners is the content marketing agency
            big brands trust because we combine strategic rigour with real-world
            delivery with results that matter.
          </p>
        </div>
        <div className="order-first xl:order-last xl:block xl:w-1/2 text-center xl:px-0 2xl:px-0">
          <StaticImage
            src="../../../images/WhySeek.png"
            alt="Why Seek"
            className="mx-auto xl:h-auto xl:w-fit 3xl:w-fit"
          />
        </div>
      </div>
    </section>
  );
};

export default WhySmpSection;
