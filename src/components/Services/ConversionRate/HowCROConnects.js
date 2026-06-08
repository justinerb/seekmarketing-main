import { StaticImage } from "gatsby-plugin-image";
import React from "react";
import { Link } from "gatsby";

const HowCROConnects = () => {
  return (
    <section className="grid lg:grid-cols-2 px-10 py-14 lg:px-24 lg:py-20 gap-6 lg:gap-10 mx-auto">
      <div className="max-w-[610px]">
        <h2 className="text-_3646 text-seekblack font-farnham-text text-left pb-8">
          How CRO Connects with SEO, Paid Media, and Analytics
        </h2>
        <p className="pb-5 text-left text-_1626 font-poppins">
          Conversion optimisation doesn’t exist in a vacuum. It directly
          improves ROI on every channel.
        </p>
        <p className="pb-5 text-left text-_1626 font-poppins">
          Our CRO work often feeds into broader marketing strategies—we play
          well with others, or we can lead the charge.
        </p>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        <Link to="/services/search-engine-optimisation/">
          <div className="flex items-start gap-4 min-h-[100px]">
            <StaticImage src="../../../images/seo.svg"></StaticImage>
            <div className="grid">
              <span className="font-poppins font-medium text-seekdarkerblue text-_2434 whitespace-normal">
                SEO
              </span>
              <span className="">
                Higher on-site engagement = better rankings
              </span>
            </div>
          </div>
        </Link>
        <Link to="/services/pay-per-click/">
          <div className="flex items-start gap-4 min-h-[100px]">
            <StaticImage src="../../../images/ppc.svg"></StaticImage>
            <div className="grid">
              <span className="font-poppins font-medium text-seekdarkerblue text-_2434 whitespace-normal">
                Paid Ads
              </span>
              <span className="">
                Lower CPA and better landing page performance
              </span>
            </div>
          </div>
        </Link>
        <Link to="/services/email-marketing-services/">
          <div className="flex items-start gap-4 min-h-[100px]">
            <StaticImage src="../../../images/socialmarketing.svg"></StaticImage>
            <div className="grid">
              <span className="font-poppins font-medium text-seekdarkerblue text-_2434 whitespace-normal">
                Email & CRM
              </span>
              <span className="">
                Better CTAs, segmentation, and nurture flows
              </span>
            </div>
          </div>
        </Link>
        <Link to="/services/data-science-marketing-agency/">
          <div className="flex items-start gap-4 min-h-[100px]">
            <StaticImage src="../../../images/analytics.svg"></StaticImage>
            <div className="grid">
              <span className="font-poppins font-medium text-seekdarkerblue text-_2434 whitespace-normal">
                Analytics
              </span>
              <span className="">
                Clearer insight into what’s working and why
              </span>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
};

export default HowCROConnects;
