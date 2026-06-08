import { Link } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";
import React from "react";

const DrivingROI = () => {
  return (
    <section className="bg-white py-20 px-10 lg:px-24">
      <div className="flex flex-col items-center">
        <h4 className="font-farnham-text text-_3646 text-center">
          How Our Conversion Rate Optimisation Services Drive ROI
        </h4>
      </div>
      <div className="flex flex-col 1024:flex-row pt-[50px] gap-8 lg:gap-20 2xl:gap-28 justify-center">
        <div className="flex flex-col 1024:flex-row gap-6 justify-center items-center">
          <div className="flex items-center justify-center">
            <StaticImage
              className="h-[145px] w-[145px] lg:h-[174px] lg:w-[174px] object-scale-down"
              src="../../../images/MoneyFlow.png"
              alt="Money Flow icon."
            ></StaticImage>
          </div>
          <div className="flex flex-col gap-2 lg:gap-0 items-start justify-center">
            <span className="w-full font-farnham-text block lg:text-center text-_2131 lg:mt-8">
              Improved Conversion Rates
            </span>
            <span className="font-poppins text-_1626 lg:mt-8 max-w-[572.75px]">
              Through targeted CRO strategies, clients have experienced
              significant improvements in conversion rates. For instance, our
              collaboration with <i>This is Paragon</i> led to a reduction in overall
              Google PPC ad spend while increasing conversion rates.
            </span>
          </div>
        </div>
        <div className="flex flex-col 1024:flex-row gap-6 justify-center items-center">
          <div className="flex items-center justify-center">
            <StaticImage
              className="h-[145px] w-[145px] lg:h-[174px] lg:w-[174px] object-scale-down"
              src="../../../images/TextFlow.png"
              alt="Text Flow icon."
            ></StaticImage>
          </div>
          <div className="flex flex-col gap-2 lg:gap-0 items-start justify-center">
            <span className="w-full font-farnham-text block lg:text-center text-_2131 lg:mt-8">
              Enhanced User Engagement
            </span>
            <span className="font-poppins text-_1626 lg:mt-8 max-w-[572.75px]">
              Optimising user journeys has led to increased engagement metrics.
              Seek Marketing Partners’ efforts in improving website elements
              contributed to better user interactions, as seen in various case
              studies.
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col 1024:flex-row gap-8 lg:gap-20 2xl:gap-28 pt-[50px] justify-center">
        <div className="flex flex-col 1024:flex-row gap-6 justify-center items-center">
          <div className="flex items-center justify-center">
            <StaticImage
              className="h-[145px] w-[145px] lg:h-[174px] lg:w-[174px] object-scale-down"
              src="../../../images/AnalyticsFlow.png"
              alt="Analytics Flow icon."
            ></StaticImage>
          </div>
          <div className="flex flex-col gap-2 lg:gap-0 items-start justify-center">
            <span className="w-full font-farnham-text block lg:text-center text-_2131 lg:mt-8">
              Improved Revenue Metrics
            </span>
            <span className="font-poppins text-_1626 lg:mt-8 max-w-[572.75px]">
              Strategic CRO implementations have resulted in notable revenue
              growth. While specific revenue figures are not disclosed, the
              enhancements in conversion rates and user engagement have positively
              impacted clients' bottom lines.
            </span>
          </div>
        </div>
        <div className="flex flex-col 1024:flex-row gap-6 justify-center items-center">
          <div className="flex items-center justify-center">
            <StaticImage
              className="h-[145px] w-[145px] lg:h-[174px] lg:w-[174px] object-scale-down"
              src="../../../images/OperationFlow.png"
              alt="Operation Flow icon."
            ></StaticImage>
          </div>
          <div className="flex flex-col gap-2 lg:gap-0 items-start justify-center">
            <span className="w-full font-farnham-text block lg:text-center text-_2131 lg:mt-8">
              Reduced Operational Costs
            </span>
            <span className="font-poppins text-_1626 lg:mt-8 max-w-[572.75px]">
              Efficient CRO practices not only boost conversions but also reduce
              operational expenses. For example, one of our clients experienced a
              reduction in ad spend, indicating more efficient use of marketing
              budgets.
            </span>
          </div>
        </div>
      </div>
      <div className="flex text-center justify-center mt-[50px] lg:mt-[77px]">
        <Link to="/contact" target="_self">
          <button className="font-farnham-text bg-seekred text-_1826 text-white py-3 px-20 block rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Get a CRO Consultation Today
          </button>
        </Link>
      </div>
    </section>
  );
};

export default DrivingROI;
