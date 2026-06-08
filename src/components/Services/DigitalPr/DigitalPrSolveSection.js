import React from "react";
import { StaticImage } from "gatsby-plugin-image";

const DigitalPrSolveSection = () => {
  return (
    <section className="text-_1626 px-10 lg:px-24 py-14">
      <div className="xl:max-w-screen-3xl xl:mx-auto">
        <div className="pb-12 text-center max-w-[768px] mx-auto">
          <h2 className="text-_3646 text-seekblue font-farnham-text pb-5">
            The Problems Our Digital PR Services Solve
          </h2>
          <p className="pb-5 text-_1626 font-poppins">
            Businesses today face unique challenges when it comes to building
            and maintaining their reputation. Our digital PR services address
            these key issues:
          </p>
        </div>
        <div
          className="flex w-full flex-row flex-wrap items-start justify-center
                        px-2 1440:px-1.5 2xl:px-0
                        gap-20 md:gap-24 1024:gap-10 1440:gap-20 2xl:gap-7 3xl:gap-16"
        >
          <div className="text-center flex-grow basis-[30%] max-w-[290px] 2xl:max-w-[430px] 3xl:max-w-[435px]">
            <StaticImage
              src="../../../images/icon_caleye.webp"
              alt="Marketing ROI"
              className="size-[100px] lg:size-[156px]"
            />
            <p className="font-farnham-text text-_2131 pb-3">
              Lack of Online Visibility
            </p>
            <p className="text-center text_1626 font-poppins">
              In a crowded digital landscape, many brands struggle to stand out.
              We implement targeted strategies to increase your brand's
              visibility across relevant online platforms.
            </p>
          </div>
          <div className="text-center flex-grow basis-[30%] max-w-[290px] 2xl:max-w-[430px] 3xl:max-w-[435px]">
            <StaticImage
              src="../../../images/icon_presentation.webp"
              alt="Marketing ROI"
              className="size-[100px] lg:size-[156px]"
            />
            <p className="font-farnham-text text-_2131 pb-3">
              Poor Search Engine Rankings
            </p>
            <p className="text-center text_1626 font-poppins">
              With our digital PR tactics, we help improve your search engine
              rankings by building high-quality backlinks and optimising your
              online content.
            </p>
          </div>
          <div className="text-center flex-grow basis-[30%] max-w-[290px] 2xl:max-w-[430px] 3xl:max-w-[435px]">
            <StaticImage
              src="../../../images/icon_globe.webp"
              alt="Marketing ROI"
              className="size-[100px] mb-2 lg:size-[156px]"
            />
            <p className="font-farnham-text text-_2131 pb-3">
              Difficulty in Attracting High-Quality Backlinks
            </p>
            <p className="text-center text_1626 font-poppins">
              We secure valuable backlinks from authoritative sources, enhancing
              your website's credibility and search engine performance.
            </p>
          </div>
          <div className="text-center flex-grow basis-[30%] max-w-[290px] 2xl:max-w-[430px] 3xl:max-w-[435px]">
            <StaticImage
              src="../../../images/icon_chat.webp"
              alt="Marketing ROI"
              className="size-[100px] mb-2 lg:size-[156px]"
            />
            <p className="font-farnham-text text-_2131 pb-3">
              Struggle to Establish Thought Leadership
            </p>
            <p className="text-center text_1626 font-poppins">
              Our content strategies position your brand as an industry leader,
              showcasing your expertise and unique insights.
            </p>
          </div>
          <div className="text-center flex-grow basis-[30%] max-w-[290px] 2xl:max-w-[430px] 3xl:max-w-[435px]">
            <StaticImage
              src="../../../images/icon_efc.webp"
              alt="Marketing ROI"
              className="size-[100px] mb-2 lg:size-[156px]"
            />
            <p className="font-farnham-text pb-3">
              Ineffective Content Distribution
            </p>
            <p className="text-center text_1626 font-poppins">
              We ensure your content reaches the right audience through
              strategic distribution channels and targeted outreach.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalPrSolveSection;
