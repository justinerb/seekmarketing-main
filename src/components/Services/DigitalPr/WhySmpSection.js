import React from 'react';
import { StaticImage } from "gatsby-plugin-image";
import InfinityIcon from "../../InfinityIcon";
import { Link } from 'gatsby';

const WhySmpSection = () => {
  return (
    <section className="text-_1626 w-full bg-gray-100 py-14 px-10 lg:px-24">
      <div className="xl:max-w-screen-3xl xl:mx-auto gap-5 flex flex-col xl:flex-row lg:items-center">
        <div className="pb-5 md:py-10 xl:w-1/2 space-y-5">
          <div className="flex items-center gap-6 pb-14 lg:pb-8">
            <div className="block lg:hidden">
              <StaticImage src="../../../images/whyseek.png"
                alt="Placeholder"
                className="w-[120px] h-[120px] rounded-lg object-scale-down" />
            </div>
            <h2 className="text-_3646 text-seekblack font-farnham-text text-left">
              Why Choose Seek Marketing Partners
            </h2>
          </div>
          <p className="text-_1626 font-poppins">
            Choosing Seek Marketing Partners means partnering with a team that doesn’t just do digital PR—we engineer
            it for growth.
          </p>
          <p className="text-_1626 font-poppins">
            What sets us apart?
          </p>

          <table className="border-0 text-_1630 font-poppins">
            <tbody>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-5 opacity-50 !fill-black" /></td>
                <td className="pb-5"><strong>Specialist-Led Execution:</strong> Our team combines deep experience in digital PR, content strategy, and SEO. We’re specialists who stay ahead of what moves the market.</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td className="pb-5"><strong>Data-Driven Approach:</strong> Every decision is grounded in performance data. From pitch strategy to channel selection, our campaigns are built to deliver ROI, not noise.</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td className="pb-5"><strong>Customised for Competitive Edge:</strong> No two brands are alike. Our digital PR services are tailored to your vertical, audience, and positioning, so you don’t just keep up, you pull ahead.</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td className="pb-5"><strong>Full Transparency, Always:</strong> You’ll know what’s working, what’s being tested, and what’s next. Our reporting gives you a clear view of how digital PR contributes to your broader marketing goals.</td>
              </tr>
              <tr>
                <td className="align-top"><InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" /></td>
                <td><strong>Cross-Channel Cohesion:</strong> We don’t treat digital PR as a silo. We connect it with your SEO, content, and paid strategy to drive momentum across the entire funnel.</td>
              </tr>
            </tbody>
          </table>
          <p className="text-_1626 font-poppins">
            When growth matters, you need more than coverage. You need a partner who turns visibility into measurable business impact. That’s what we do.
          </p>
          {/* CTA Button for mobile */}
          <div className="w-full flex items-center justify-center lg:hidden">
            <Link to="/contact" target="_self">
              <button className="font-farnham-text text-_1826 bg-seekred text-white py-3 px-20 mt-6 rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
                Get a Digital PR Consultation Today
              </button>
            </Link>
          </div>
        </div>
        <div className="hidden lg:block xl:w-1/2 text-center xl:px-0 2xl:px-0">
          <StaticImage src="../../../images/WhySeek.png"
            alt="Why Seek"
            className="mx-auto xl:h-auto xl:w-fit 3xl:w-fit" />
        </div>
      </div>
    </section>
  );
};

export default WhySmpSection;