import React from "react";
import InfinityIcon from "../../InfinityIcon";
import { Link } from "gatsby";

const ContentMarketingConsultation = () => {
  return (
    <section className="xl:max-w-screen-3xl xl:m-auto text-_1626 lg:px-8 py-16 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-28 4xl:px-0">
      <div className="w-full h-full flex flex-col gap-6 lg:gap-0 lg:flex-row items-stretch justify-between lg:border lg:border-seekblack">
        <div className="basis-full lg:basis-3/5 flex flex-col justify-center gap-4 px-14 lg:px-6 py-6">
          <h2 className="text-_3646 text-seekback font-farnham-text mb-4">
            Get a Content Marketing Consultation
          </h2>
          <p className="text-left font-poppins text-_1626">
            Ready to take your content marketing services to the next level
            and drive real growth for your business? Let’s have a straightforward
            conversation about how our data-led approach can align your content with
            your brand and business goals.
          </p>
          <p className="text-left font-poppins text-_1626">
            Contact Seek Marketing Partners today for a comprehensive content marketing consultation.
          </p>
          <p className="text-left font-poppins text-_1626">
            Our experts will:
          </p>
          <table className="border-0 ml-2 lg:ml-6">
            <tbody>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 lg:pr-0 opacity-50 !fill-black" />
                </td>
                <td className="pb-2 font-poppins text-_1626">
                  Review your existing content to uncover opportunities for improvement
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] opacity-50 !fill-black" />
                </td>
                <td className="pb-2 font-poppins text-_1626">
                  Analyse your competitors’ content strategies and identify gaps
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] opacity-50 !fill-black" />
                </td>
                <td className="pb-2 font-poppins text-_1626">
                  Develop a tailored content plan designed specifically for your business needs
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] opacity-50 !fill-black" />
                </td>
                <td className="pb-2 font-poppins text-_1626">
                  Demonstrate how our data-driven methods deliver measurable growth
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] opacity-50 !fill-black" />
                </td>
                <td className="font-poppins text-_1626">
                  Discuss scalable solutions that evolve alongside your business
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="basis-full lg:basis-2/5 bg-seekblack flex flex-col justify-center gap-4 px-16 lg:px-20 py-10">
          <p className="text-left text-seeklightgrey font-semibold font-poppins text-_1626">
            Don’t let ineffective content hold you back. Partner with Seek Marketing Partners to unlock the
            full potential of content marketing services that’s fully designed for enterprise success.
          </p>
          <p className="text-left text-seeklightgrey font-poppins text-_1626">
            We can help you create content that not only attracts attention, but
            converts leads into loyal customers, fueling sustainable business growth.
          </p>
          <Link to="/contact" target="_self">
            <button
              className="font-farnham-text text-_1826 text-white bg-seekred py-3 px-6 lg:px-12 rounded-2xl
            mx-auto shadow-[5px_5px_10px_0px_rgba(0,0,0,0.5)] mt-10 transform transition-transform duration-200 ease-in-out hover:scale-95"
            >
              Get a Content Marketing Consultation
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContentMarketingConsultation;
