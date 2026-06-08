import React from "react";

import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

const CaseStudyEndBanner = () => {
  return (
    <section className="w-full flex items-stretch mb-16">
      <div className="hidden lg:inline-block lg:flex-1 ">
        <StaticImage
          alt="SMP Logo"
          src="../../images/wl-smp-logo.webp"
          className="w-full h-full"
          objectFit="cover"
          objectPosition="center"
        />
      </div>
      <div className="w-full h-full flex flex-col items-center justify-center py-14 px-10 lg:px-24 bg-seekblue">
        <div className="xl:max-w-screen-3xl xl:mx-auto text-white space-y-6">
          <h2 className="font-farnham-text md:max-w-3xl md:mx-auto text-center text-_3545">
            Be a Part of Our Digital Marketing Case Studies
          </h2>
          <p className="text-_1626 text-center font-poppins max-w-[1097px]">
            These case studies show what happens when strategy, creative, and
            measurement work together: clear objectives, disciplined testing,
            and accountable execution that drives commercial results. Whether
            the goal is to lower CPA, scale profitable ROAS, or build a
            predictable organic revenue stream, the examples above illustrate
            repeatable playbooks that move the business needle.
          </p>
          <p className="text-_1626 text-center font-poppins max-w-[1097px]">
            If you’re looking for proof, this hub is it – practical,
            outcome-focused examples of work we run every day. Want us to map
            what a similar plan would look like for your business? Book a
            digital marketing consultation and we’ll prepare a tailored
            shortlist of high-impact experiments.
          </p>
          <p className="text-_1626 text-center font-poppins max-w-[1097px]">
            Ready to make your next campaign one of our next digital marketing
            case studies?
          </p>
        </div>
        <Link to="/contact" target="_self">
          <button className="font-farnham-text text-_1826 bg-seekred text-white py-3 px-20 mt-10 block rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Get Your Free Digital Marketing Audit Today
          </button>
        </Link>
      </div>
    </section>
  );
};

export default CaseStudyEndBanner;
