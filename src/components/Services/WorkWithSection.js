import React from "react";
import InfinityIcon from "../InfinityIcon";
import { Link } from "gatsby";

const WorkWithSection = () => {
  return (
    <section className="xl:max-w-screen-3xl xl:mx-auto text-_1626">
      <div className="p-10 md:py-14 md:px-14 xl:px-14 2xl:px-20 4xl:px-0">
        <h2 className="font-farnham-text text-_3646 pb-8 text-center xl:text-left">
          Who We Work With
        </h2>
        <div className="flex flex-col lg:flex-row lg:gap-5 xl:gap-10 2xl:gap-20">
          <div className="w-full lg:w-1/2">
            <p>
              Our online marketing services are built for ambitious businesses
              who are ready to compete, grow, and dominate their sector.
            </p>
            <ul className="list-none py-5 pl-0">
              <li className="py-1.5">
                <p>
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                  Law firms and financial institutions
                </p>
              </li>
              <li className="py-1.5">
                <p>
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                  Real estate developers and engineers
                </p>
              </li>
              <li className="py-1.5">
                <p>
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                  Technology companies and SaaS brands
                </p>
              </li>
              <li className="py-1.5">
                <p>
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                  Hotel groups, fashion and retailers, and manufacturers
                </p>
              </li>
            </ul>
          </div>
          <div className="w-full lg:w-1/2 text-center">
            <p className="pb-10 lg:pb-10 text-left">
              While we specialise in B2B digital marketing services, we also
              cater to multi-location enterprises, and fast-scaling brands, to
              tailor specific strategies that align with your industry, goals,
              and internal capacity. We make sure to deliver results that
              balance reach with relevance, and we always focus on the ROI.
            </p>
            <Link to="/contact" target="_self">
              <button className="bg-seekgreen rounded-3xl px-12 py-4 shadow-lg shadow-seekgrey text-center relative inline-block text-_1826 mx-auto text-white uppercase font-farnham-text transition-transform duration-200 ease-in-out hover:scale-95">
                REQUEST A DISCOVERY CALL
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkWithSection;
