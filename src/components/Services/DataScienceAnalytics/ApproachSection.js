import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import Bg1 from "./../../../images/services-data-bg1.webp";
import { Link } from "gatsby";

const ApproachCard = ({ number, title, text, children }) => {
  return (
    <div className="w-full h-[324px] sm:w-[409px] 1024:h-[360px] xl:w-[360px] flex flex-col bg-white items-start justify-between shadow-[5px_5px_3px_0px_rgba(255,_255,_255,_0.3)]">
      <div className="flex flex-row h-full pb-5 items-center justify-start text-seekred">
        <p className="font-farnham-text text-_4656 px-6 font-bold">{number}</p>
        <div className="py-5 pr-5 h-full flex flex-col justify-start">
          <p className="text-_2125 py-2 font-poppins">{title}</p>
          <p className="h-[103px] text-_1626 font-poppins text-seekblack">
            {text}
          </p>
        </div>
      </div>
      <div className="h-[132px] overflow-hidden">{children}</div>
    </div>
  );
};

const ApproachSection = () => {
  return (
    <section className="bg-seekblue 3xl:bg-seekblack">
      <div className="xl:max-w-screen-3xl xl:m-auto text-_1626">
        <div className="flex flex-col 3xl:flex-row text-white items-center justify-center py-20 px-10 lg:px-24 gap-x-12 gap-y-5">
          <div className="pb-5 text-left w-full 3xl:w-[30%] flex flex-col gap-y-10">
            <h2 className="text-_3646 3xl:text-_4656  3xl:text-seekred font-farnham-text">
              Our Approach to Data Science Marketing
            </h2>
            <p className="font-poppins text-_1626">
              As a full-service data science marketing agency, we offer an
              end-to-end process tailored to your business goals:
            </p>
            <Link to="/contact" target="_self">
              <button className="hidden 3xl:block w-full font-farnham-text text-_1826 bg-seekred py-3 px-16 rounded-2xl mx-auto shadow-2xl transform transition-transform duration-200 ease-in-out hover:scale-95">
                Get a Data Science &amp; Analytics Consultation
              </button>
            </Link>
          </div>

          <div className="2xl:w-fit pr-3 pb-3 max-h-[480px] 1024:max-h-full overflow-y-auto xl:overflow-y-hidden snap-y snap-mandatory ">
            {/*1024:grid-rows-[324px_324px] 1024:grid-cols-[409px_409px_409px]*/}
            <div
              className="grid grid-cols-1 gap-5 grid-flow-row
                    1024:grid-cols-[409px_409px]
                    xl:grid-cols-[360px_360px]
                    4xl:grid-cols-[409px_409px_409px]"
            >
              <ApproachCard
                number="1"
                title="Discovery & Audit"
                text="We start by assessing your current analytics ecosystem, data sources, and marketing objectives to
                      identify gaps and opportunities."
              >
                <StaticImage
                  src="../../../images/services-image1.webp"
                  alt="#"
                  height={132}
                  width={409}
                  layout="constrained"
                />
              </ApproachCard>

              <ApproachCard
                number="2"
                title="Infrastructure & Integration"
                text="After the audit, our consultants ensure your data is unified, accurate, and actionable by
                      integrating platforms, tools, and tracking systems."
              >
                <StaticImage
                  src="../../../images/services-image2.webp"
                  alt="#"
                  height={132}
                  width={409}
                  layout="constrained"
                />
              </ApproachCard>

              <ApproachCard
                number="3"
                title="Advanced Analytics & Modelling"
                text="Using machine learning, segmentation, and predictive analytics, we, then, uncover insights that
                      drive performance improvements and strategic planning."
              >
                <StaticImage
                  src="../../../images/services-image1.webp"
                  alt="#"
                  height={132}
                  width={409}
                  layout="constrained"
                />
              </ApproachCard>

              <ApproachCard
                number="4"
                title="Personalisation & Campaign Optimisation"
                text="We apply real-time data to optimise messaging, offers, and audience targeting to improve
                      engagement and conversions across every channel."
              >
                <StaticImage
                  src="../../../images/services-image2.webp"
                  alt="#"
                  height={132}
                  width={409}
                  layout="constrained"
                />
              </ApproachCard>

              <ApproachCard
                number="5"
                title="Reporting & ROI Clarity"
                text="With dashboards and attribution models, we make your data easy to understand and use, so you can
                      track ROI and invest smarter."
              >
                <StaticImage
                  src="../../../images/services-image2.webp"
                  alt="#"
                  height={132}
                  width={409}
                  layout="constrained"
                />
              </ApproachCard>

              <div
                className="hidden w-full h-[324px] sm:w-[409px] 1024:h-[360px] xl:w-[360px] 1024:flex flex-col items-center justify-center shadow-[5px_5px_3px_0px_rgba(246,_64,_104,_0.3)]"
                style={{
                  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.9), rgb(0, 0, 0, 0.9)), url(${Bg1})`,
                  backgroundSize: "cover",
                }}
              >
                <p className="text-_1826 font-poppins p-10 text-white">
                  All of this is delivered through our expert marketing and data
                  science consulting team, ensuring insights lead to action.
                </p>
                <Link
                  to="/contact"
                  target="_self"
                  className="font-farnham-text text-_1626 underline text-seekred transform transition-transform duration-200 ease-in-out hover:scale-95"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          <div className="1024:hidden w-full sm:w-[75%]">
            <Link to="/contact" target="_self">
              <button className="w-full font-farnham-text text-_1826 bg-seekred py-3 px-5 rounded-2xl mx-auto shadow-2xl transform transition-transform duration-200 ease-in-out hover:scale-95">
                Get a Data Science &amp; Analytics Consultation
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
