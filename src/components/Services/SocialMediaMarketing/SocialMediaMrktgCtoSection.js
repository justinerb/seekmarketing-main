import React from "react";
import { Link } from "gatsby";

const SocialMediaMrktgCtoSection = () => {
  return (
    <section className="bg-seekblue text-white">
      <div className="xl:max-w-screen-3xl xl:m-auto px-10 lg:px-24 py-12">
        <div className="flex flex-col xl:flex-row xl:gap-16 items-center">
          <div className="w-full text-center xl:w-4/12 flex flex-col xl:items-end">
            <h2 className="lg:text-right w-[60%] xl:w-auto mx-auto text-_3545 font-farnham-text pb-8 xl:pb-0">
              Why Choose <br className="hidden xl:inline" />
              Seek Marketing Partners
            </h2>
            <div className="hidden xl:inline-block xl:w-[70%] text-right">
              <Link
                to="/contact/"
                target="_self"
                className="font-farnham-text text-center text-_1826 bg-seekred py-3 px-10 mt-8 block rounded-2xl
                  transform transition-transform duration-200 ease-in-out hover:scale-95
                  shadow-[5px_5px_10px_-2px_#FFFFFFB3]"
              >
                Contact Us
              </Link>
            </div>
          </div>
          <div className="xl:w-7/12 space-y-5">
            <p className="lg:text-left text-_1626">
              When you work with Seek Marketing Partners for social media
              marketing, you benefit from our deep expertise in addressing the
              complexities of large organisations. We tailor bespoke social
              media strategies that align precisely with your unique business
              goals.
            </p>
            <p className="lg:text-left text-_1626">
              Our approach is firmly data-driven and results-focused, ensuring
              every campaign is grounded in rigorous analysis and designed to
              deliver measurable outcomes.
            </p>
            <p className="lg:text-left text-_1626">
              We also leverage cutting-edge marketing tools and technologies to
              optimise your campaigns for maximum efficiency and impact.
              Supported by a team of experienced professionals with extensive
              cross-industry knowledge, we apply diverse insights to craft
              social media strategies that truly resonate with your audience and
              drive business growth.
            </p>
          </div>
          <div className="xl:hidden w-[90%] text-right py-10">
            <Link
              to="/contact"
              target="_self"
              className="font-farnham-text text-center text-_1826 bg-seekred hover:bg-seekyellow
                hover:text-seekblack py-3 px-10 mt-8 block rounded-2xl
                  transform transition-transform duration-200 ease-in-out hover:scale-95
                  shadow-[5px_5px_10px_-2px_#FFFFFFB3]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialMediaMrktgCtoSection;
