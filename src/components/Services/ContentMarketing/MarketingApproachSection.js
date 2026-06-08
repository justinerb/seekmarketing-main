import React from "react";
import { Link } from "gatsby";
import DigitalImage from "../../../images/content-writing-banner.webp";

const MarketingApproachSection = () => {
  return (
    <section className="xl:max-w-screen-3xl xl:m-auto text-_1626 px-8 py-8 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-28 4xl:px-0">
      <div className="text-center mx-auto max-w-[900px]">
        <h2 className="text-_3646 text-[#191816] font-farnham-text pb-6">
          Our Content Marketing Approach
        </h2>
        <p className="font-poppins text-_1626">
          At Seek Marketing Partners, our content marketing services follow a
          proven, a structured and scalable data-led framework that keeps
          strategy and execution tightly aligned, and built for results.
        </p>
      </div>

      <div className="overflow-x-auto snap-x snap-mandatory my-14 border border-black shadow-[10px_10px_0px_0px_rgba(0,_0,_0,_0.3)] xl:shadow-none xl:border-0 xl:overflow-x-[inherit]">
        <table className="w-[200%] md:w-[200%] xl:w-full border-0 table table-fixed xl:border border-collapse">
          <tbody>
            <tr className="bg-seekblack text-_2131 text-center text-white">
              <td className="font-farnham-text py-5 px-10 border border-seekred text-_2131 text-nowrap">
                Analyse
              </td>
              <td className="font-farnham-text py-5 px-10 border border-seekred text-_2131">
                Strategise
              </td>
              <td className="font-farnham-text py-5 px-10 border border-seekred text-_2131">
                Optimise
              </td>
            </tr>
            <tr className="text-_1626">
              <td className="p-5 border border-seekblack font-poppins text-_1626 align-top">
                We start with a deep dive into your existing content, audience
                behaviours, and competitor landscape. This includes a full content audit, audience segmentation, keyword performance review, and channel
                analysis, all to uncover what’s working, what’s missing, and the
                gaps where the opportunities lie.
              </td>
              <td className="p-5 border border-seekblack font-poppins text-_1626 align-top">
                Armed with data from the analysis, we develop a tailored content
                marketing strategy aligned with your business objectives. This
                covers editorial planning, content formats, tone of voice, SEO
                integration, and messaging frameworks across the full buyer
                journey, which is especially important for B2B content marketing
                services.
              </td>
              <td className="p-5 border border-seekblack font-poppins text-_1626 align-top">
                Content only works if it performs. That’s why we manage
                distribution across all relevant channels (organic, paid,
                social, and beyond) and track performance in real-time. From
                here, we continuously refine the strategy to improve reach,
                engagement, and ROI.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="">
        <div className="flex flex-col 1024:flex-row text-white text-_1626">
          <div className="bg-seekblack text-left w-full py-8 px-8 1024:w-1/2 md:py-16 2xl:px-20 3xl:py-20 4xl:p-28 space-y-6">
            <p className="text-_2131 font-poppins">
              With our end-to-end approach, you get more than just ideas. You
              get a full content engine designed to scale with your business.
            </p>
            <p className="text-_2131 font-poppins">
              That’s the difference with our content marketing services.
            </p>
            <Link to="/contact/">
              <button className="font-farnham-text text-_1826 bg-seekred py-3 px-6 lg:px-5 1366:px-20 mt-14 block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                Get a Content Marketing Consultation
              </button>
            </Link>
          </div>
          <div
            className="w-full 1024:w-1/2 min-h-[400px] xl:min-h-full order-first 1024:order-last"
            style={{
              backgroundImage: `url(${DigitalImage})`,
              backgroundSize: "cover",
            }}
          >
            &nbsp;
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketingApproachSection;
