import React from "react";
import InfinityIcon from "../../InfinityIcon";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

import ContactFormSection from "../../Forms/ContactFormSection";

import DigitalSolutionsVideo from "../../../videos/Home-DigitalSolutions-2x.mp4";

const CompleteSection = ({
  header,
  content,
  type = "default",
  formContent,
  formID = 5,
  uniqueFormClass = "success-contact",
  formPlaceholders = {},
}) => {
  return (
    <section className="text-_1626 bg-white p-10 py-20 md:px-12 md:py-20 xl:px-14 2xl:px-20">
      <div className="xl:max-w-screen-3xl xl:mx-auto gap-10 flex flex-col xl:flex-row lg:items-center">
        <div className="xl:w-3/6 4xl:w-auto text-left mx-auto">
          <h1 className="text-_3646 text-seekblue font-farnham-text pb-5 text-center xl:text-left">
            {header ? header : "Digital Marketing Agency That Delivers Results"}
            <div className="border w-[60px] border-seekblue mx-auto xl:mx-0 mt-5"></div>
          </h1>
          {content ? (
            content
          ) : (
            <>
              <p className="xl:pb-5 lg:pb-10 text-left">
                We’re a leading digital marketing agency, specialising in
                high-quality online content and analytics within our data-driven
                digital marketing campaigns. As a full-service digital marketing
                agency, SMP works with medium-size and large companies, crafting
                and enacting marketing plans that get real results - so choose
                us as your digital marketing partner today.
              </p>

              <div className="hidden xl:block">
                <div className="flex flex-row items-center border-b border-gray-200 pb-2">
                  <InfinityIcon className="h-[12px] w-auto inline opacity-40 !fill-black" />
                  <p className="pl-2 text-seekblue text-[16px]">
                    Our team specialises in:
                  </p>
                </div>
                <ul className="list-disc pt-2 ml-4">
                  <li className="text-black font-poppins text-_1626">
                    Data-driven strategies for mid-size (and larger) companies
                  </li>
                  <li className="text-black font-poppins text-_1626">
                    Complete digital marketing solutions with measurable results
                  </li>
                  <li className="text-black font-poppins text-_1626">
                    Managing multiple websites and brands
                  </li>
                </ul>

                <div className="mt-14 flex flex-row items-center border-b border-gray-200 pb-2">
                  <InfinityIcon className="h-[12px] w-auto inline opacity-40 !fill-black" />
                  <p className="pl-2 text-seekblue text-[16px]">
                    When you partner with us, you can expect:
                  </p>
                </div>
                <ul className="list-disc mt-2 ml-4">
                  <li className="text-black font-poppins text-_1626">
                    Clear pricing and detailed performance reports
                  </li>
                  <li className="text-black font-poppins text-_1626">
                    Industry-specific content creation and optimisation
                  </li>
                  <li className="text-black font-poppins text-_1626">
                    Constant strategy updates based on real-time data
                  </li>
                  <li className="text-black font-poppins text-_1626">
                    Dedicated account managers for easy communication
                  </li>
                </ul>
              </div>
            </>
          )}
        </div>
        <div className="xl:w-3/6 text-center px-0 xl:px-0">
          {type === "default" ? (
            <>
              {/* <StaticImage
            src="../../images/homepage-image.webp"
            alt="Placeholder"
            className="!hidden lg:!block mx-auto rounded-full xl:h-auto xl:min-w-[350px] xl:w-fit"
          /> */}
              <div className="!hidden lg:!block relative mx-auto xl:min-w-[350px] 1440:min-w-[480px] xl:w-fit xl:min-h-[350px] 1440:min-h-[480px] xl:h-fit">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute top-0 left-0 w-full h-full object-contain"
                >
                  <source src={DigitalSolutionsVideo} type="video/mp4" />
                </video>
              </div>

              <Link to="/contact">
                <button className="bg-seekgreen font-farnham-text text-_1626 lg:text-_1826 uppercase rounded-3xl w-full text-white xl:mt-[67px] py-4 mb-6 transition-transform duration-200 ease-in-out hover:scale-95">
                  Request a discovery call
                </button>
              </Link>
            </>
          ) : (
            (formID && formContent && (
              <div className="-mx-10 md:mx-0">
                <ContactFormSection formID={formID} formContent={formContent} placeholders={formPlaceholders} uniqueFormClass={uniqueFormClass} />
              </div>
            ))
          )}
        </div>
      </div>
    </section>
    /*<section className="grid lg:flex lg:gap-[100px] 1536:gap-[200px] 3xl:gap-[430px] py-12 px-12">
      <div className="lg:max-w-[50%]">
        <h2 className="text-seekblue text-_3646 pb-3 font-farnham-text text-center">
          Complete Digital Marketing Solutions Partner
          <div className="border w-[60px] border-seekblue mx-auto mt-5"></div>
        </h2>
        <p className="text-black font-poppins text-_1626 pt-10">
          We’re the leading digital marketing agency in the UK, focusing on
          top-quality online content and analytics in our data-driven digital
          marketing campaigns. As a full-service digital marketing agency, SMP
          works with medium-size and large companies, crafting and enacting
          marketing plans that get real results - so choose us as your digital
          marketing partner today.
        </p>
        <div className="lg:block hidden">
          <div className="flex gap-4 items-center pt-10">
            <img src={infinity} alt="" className="h-[35px] w-[35px]"></img>
            <h4 className="text-seekblue font-poppins text-_1626 font-medium">
              Our team specialises in:
            </h4>
          </div>
          <div className="border w-full my-2 border-['#ECECEC']"></div>
          <ul className="list-disc ml-4">
            <li className="text-black font-poppins text-_1626">
              Data-driven strategies for mid-size (and larger) companies
            </li>
            <li className="text-black font-poppins text-_1626">
              Complete digital marketing solutions with measurable results
            </li>
            <li className="text-black font-poppins text-_1626">
              Managing multiple websites and brands
            </li>
          </ul>
          <div className="flex gap-4 items-center pt-10">
            <img src={infinity} alt="" className="h-[35px] w-[35px]"></img>
            <h4 className="text-seekblue font-poppins text-_1626 font-medium">
              When you partner with us, you can expect:
            </h4>
          </div>
          <div className="border w-full my-2 border-['#ECECEC']"></div>
          <ul className="list-disc ml-4">
            <li className="text-black font-poppins text-_1626">
              Clear pricing and detailed performance reports
            </li>
            <li className="text-black font-poppins text-_1626">
              Industry-specific content creation and optimisation
            </li>
            <li className="text-black font-poppins text-_1626">
              Constant strategy updates based on real-time data
            </li>
            <li className="text-black font-poppins text-_1626">
              Dedicated account managers for easy communication
            </li>
          </ul>
        </div>
      </div>
      <div>
        <div className="rounded-full bg-black block lg:block lg:w-[500px] lg:h-[500px]"></div>
        <button className="bg-seekgreen font-farnham-text uppercase rounded-3xl w-full text-white mt-[67px] py-4 mb-6">
          Request a discovery call
        </button>
      </div>
    </section>*/
  );
};

export default CompleteSection;
