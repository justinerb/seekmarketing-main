import React from 'react';
import {StaticImage} from "gatsby-plugin-image";

const DataDrivenSection = () => {
  return (
    <section className="text-_1626 bg-gray-100 py-8 px-9 lg:px-24">
      <div className="xl:max-w-screen-3xl xl:mx-auto">
        <div className="pb-5 text-center md:text-left 1024:text-center">
          <h2 className="text-_3646 text-seekblue font-farnham-text pb-8">
            What You Gain from Data-Driven Marketing
          </h2>
          <p className="pb-5 text-_1626 font-poppins">Our clients consistently report improvements in:</p>
        </div>
        <div className="flex flex-row flex-wrap 2xl:max-w-screen-2xl 2xl:mx-auto 2xl:mt-5 gap-x-10 gap-y-10 text-_1626 lg:text-_2131 text-center items-center justify-center">
          <div className="w-[264px] h-[182px] 1024:w-[385px] lg:h-[280px]">
            <StaticImage src="../../../images/icon_roi.webp" alt="Marketing ROI" className="size-[100px] mb-2 lg:size-[156px] lg:mb-8" />
            <p className="font-farnham-text">Marketing ROI: Better budget allocation and campaign targeting</p>
          </div>
          <div className="w-[264px] h-[182px] 1024:w-[385px] lg:h-[280px]">
            <StaticImage src="../../../images/icon_arrow.webp" alt="Customer Understanding" className="size-[100px] mb-2 lg:size-[156px] lg:mb-8" />
            <p className="font-farnham-text">Customer Understanding: Rich segmentation and behavioural insights</p>
          </div>
          <div className="w-[264px] h-[182px] 1024:w-[385px] lg:h-[280px]">
            <StaticImage src="../../../images/icon_chat.webp" alt="Lead Quality & Conversion" className="size-[100px] mb-2 lg:size-[156px] lg:mb-8" />
            <p className="font-farnham-text">Lead Quality & Conversion: Smarter nurturing and personalisation</p>
          </div>
          <div className="w-[264px] h-[182px] 1024:w-[385px] lg:h-[280px]">
            <StaticImage src="../../../images/icon_path.webp" alt="Operational Efficiency" className="size-[100px] mb-2 lg:size-[156px] lg:mb-8" />
            <p className="font-farnham-text">Operational Efficiency: Less waste, more impact</p>
          </div>
          <div className="w-[264px] h-[182px] 1024:w-[385px] lg:h-[280px]">
            <StaticImage src="../../../images/icon_presentation.webp" alt="Decision Confidence" className="size-[100px] mb-2 lg:size-[156px] lg:mb-8" />
            <p className="font-farnham-text">Decision Confidence: Actionable insights you can trust</p>
          </div>
        </div>

        <div className="overflow-x-auto snap-x snap-mandatory border border-black my-20 shadow-[10px_10px_0px_0px_rgba(0,_0,_0,_0.3)] xl:shadow-none xl:border-0 xl:overflow-x-[inherit]">
          <table className="w-[400%] md:w-[200%] xl:w-full border-0 table table-fixed xl:border border-collapse">
            <tr className="bg-seekblack text-_2131 font-farnham-text text-center text-white">
              <td className="font-farnham-text py-5 px-10 border border-seekred text-nowrap">Client & Industry</td>
              <td className="font-farnham-text py-5 px-10 border border-seekred">Challenge</td>
              <td className="font-farnham-text py-5 px-10 border border-seekred">Solutions</td>
              <td className="font-farnham-text py-5 px-10 border border-seekred">Results</td>
            </tr>

            {/*ALPHA DESIGNS*/}
            <tr className="text-_1626 font-poppins">
              <td className="p-5 border border-seekblack w-[50%]">
                ALPHA&nbsp;DESIGNS<br/>
                Sports Accessories eCommerce
              </td>
              <td className="p-5 border border-seekblack">
                <ul className="list-disc list-outside pl-5">
                  <li>Low Return on Ad Spend (RoAS)</li>
                  <li>High Cost Per Acquisition (CPA)</li>
                  <li>Need for optimised ad performance</li>
                </ul>
              </td>
              <td className="p-5 border border-seekblack">
                <ul className="list-disc list-outside pl-5">
                  <li>Predictive modelling to optimise ad targeting</li>
                  <li>Machine learning algorithms to refine ad spend strategy</li>
                  <li>Data-driven insights for audience segmentation</li>
                </ul>
              </td>
              <td className="p-5 border border-seekblack">
                <ul className="list-disc list-outside pl-5">
                  <li>4.9x average RoAS</li>
                  <li>30% decrease in CPA</li>
                  <li>100% increase in sales to date</li>
                </ul>
              </td>
            </tr>

            {/*LIMERICK INC.*/}
            <tr className="text-_1626 font-poppins">
              <td className="p-5 border border-seekblack">
                LIMERICK&nbsp;INC.<br/>
                FemTech, Health Product
              </td>
              <td className="p-5 border border-seekblack">
                <ul className="list-disc list-outside pl-5">
                  <li>Limited organic traffic</li>
                  <li>Low rankings for key industry keywords</li>
                </ul>
              </td>
              <td className="p-5 border border-seekblack">
                <ul className="list-disc list-outside pl-5">
                  <li>SEO analytics and keyword research to improve search rankings</li>
                  <li>Data-driven content strategy to boost on-page SEO</li>
                  <li>Continuous optimisation of SEO performance through analytics</li>
                </ul>
              </td>
              <td className="p-5 border border-seekblack">
                <ul className="list-disc list-outside pl-5">
                  <li>200% increase in site traffic</li>
                  <li>450% increase in orders through the site</li>
                  <li>1224 keywords ranked on page 1</li>
                </ul>
              </td>
            </tr>

            {/*ASLET*/}
            <tr className="text-_1626 font-poppins">
              <td className="p-5 border border-seekblack">
                ALSET<br/>
                Mobile App
              </td>
              <td className="p-5 border border-seekblack">
                <ul className="list-disc list-outside pl-5">
                  <li>Low app downloads</li>
                  <li>High Cost Per Install (CPI)</li>
                </ul>
              </td>
              <td className="p-5 border border-seekblack">
                <ul className="list-disc list-outside pl-5">
                  <li>App install optimisation with predictive algorithms</li>
                  <li>Data analysis to improve user acquisition</li>
                  <li>Behavioural data analysis to refine ad targeting</li>
                </ul>
              </td>
              <td className="p-5 border border-seekblack">
                <ul className="list-disc list-outside pl-5">
                  <li>9x increase in new user app installs</li>
                  <li>10.4x increase in social media followers (FB &amp; IG)</li>
                  <li>8% decrease in cost per install</li>
                </ul>
              </td>
            </tr>
          </table>
        </div>
      </div>
    </section>
  );
};

export default DataDrivenSection;