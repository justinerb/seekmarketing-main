import React from 'react';
import {StaticImage} from "gatsby-plugin-image";
import { Link } from 'gatsby';

const SolutionBannerSection = () => {
  return (
    <section className="bg-seekblack text-center text-white text-_2131 xl:text-_3646 p-20 px-5 md:px-10 lg:px-14 1440:px-20 2xl:px-40">
      <p className="font-farnham-text ">
        If you can’t determine what digital marketing service you need, head to our &nbsp;
        <Link to='#' target='_self'><span className="bg-white text-seekred px-1 font-bold font-farnham-text">Digital Marketing Problems page</span></Link>. We’ll help you pinpoint the issue and match it with the right solution.
      </p>
      <StaticImage className="mt-12" alt="Icon" src="../../images/SMPIconWhite.png" width={47} height={58} />
    </section>
  );
};

export default SolutionBannerSection;