import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import InfinityIcon from "../../InfinityIcon";
import { Link } from "gatsby";

const TheImportanceSocialMediaSection = () => {
  return (
    <section className="text-_1626 w-full bg-seeklightergrey py-14 px-10 lg:px-24">
      <div className="xl:max-w-screen-3xl xl:mx-auto gap-5 flex flex-col justify-evenly xl:flex-row lg:items-start">
        <div className="order-3 -ml-14 -mr-14 -mb-14 xl:order-1 lg:block xl:w-1/2 text-center xl:px-0 2xl:px-0 shadow-[5px_5px_10px_-2px_#6F7B8A]">
          <StaticImage
            objectFit="cover"
            src="../../../images/social-media-marketing-for-business.webp"
            alt="Why Seek"
            className="mx-auto h-[440px] xl:h-[825px] xl:w-fit 3xl:w-fit"
          />
        </div>

        <div className="order-2 xl:pl-16 xl:pr-0 lg:px-16 md:py-10 xl:w-1/2 flex flex-col items-start justify-start space-y-5">
          <h2 className="text-_3646 text-seekblack font-farnham-text text-left">
            The Importance of Social Media Marketing for Businesses
          </h2>
          <p className="text-_1626 font-poppins">
            Social media marketing is essential for large organisations. Here’s
            why it matters:
          </p>
          <table className="border-0 text-_1630 font-poppins">
            <tbody>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-5 opacity-40 !fill-black" />
                </td>
                <td className="pb-0">
                  <strong>Expand Brand Visibility:</strong> Reach millions of
                  potential customers across multiple platforms, increasing
                  brand awareness and recall.
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-40 !fill-black" />
                </td>
                <td className="pb-0">
                  <strong>Target the Right Audience:</strong> Use advanced
                  targeting tools to connect with key decision-makers and
                  industry influencers.
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-40 !fill-black" />
                </td>
                <td className="pb-0">
                  <strong>Strengthen Customer Relationships:</strong> Engage
                  directly with your audience to build loyalty, trust, and
                  long-term support.
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-40 !fill-black" />
                </td>
                <td className="pb-0">
                  <strong>Leverage Data for Smarter Decisions:</strong> Gain
                  valuable insights into customer behaviour and market trends to
                  optimise your strategy.
                </td>
              </tr>
            </tbody>
          </table>
          <p className="text-_1626 font-poppins">
            These benefits translate into real results. For example, some
            clients have seen a significant increase in qualified leads from
            LinkedIn, reduced customer acquisition costs through optimised
            social media advertising, and tripled website traffic driven by
            social channels.
          </p>
          <p className="text-_1626 font-poppins">
            Beyond these gains, social media shapes brand perception, manages
            reputation, and enables rapid customer service. Today’s customers
            expect fast, personalised responses—maintaining a strong social
            media presence is critical to staying competitive and fostering
            lasting customer relationships.
          </p>
          {/* CTA Button for mobile */}
          <div className="mx-auto xl:mx-inherit w-[90%] xl:w-fit relative py-5">
            <Link
              to="/digital-marketing-case-studies/"
              target="_self"
              className="font-farnham-text block text-center text-_1826 bg-seekblack text-white py-4 px-20 mt-6 rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95"
            >
              View Our Case Studies
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TheImportanceSocialMediaSection;
