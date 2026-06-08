import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

const DesignThatWorks = () => {
  return (
    <section className="p-10 md:px-14 md:py-10 xl:px-20 2xl:px-32">
      <p className="text-center text-_3646 font-farnham-text">
        Design That Works Across Channels and Campaigns
      </p>
      <p className="font-poppins text-_1626 text-center mt-8 max-w-[1362px]">
        Graphic design isn’t just about making things look good—it’s a critical
        part of modern marketing that drives recognition, improves user
        experience, and supports business goals across every touchpoint. Here’s
        how effective design delivers:
      </p>
      <div
        className="mt-8 2xl:-mx-12 grid
            md:grid-cols-2
            lg:grid-cols-s3
            2xl:grid-cols-5 gap-4
      "
      >
        <div className="flex flex-col h-full">
          <div className="bg-seekblue p-6 h-[390px]">
            <p className="text-_2426 font-poppins font-medium text-white text-center">
              Brand Consistency
            </p>
            <p className="text-_1626 font-poppins text-white mt-4">
              When your visual identity is consistent, from your logo to your
              ads to your social posts, people recognise your brand faster and
              trust it more. That consistency builds long-term recognition and
              supports revenue growth.
            </p>
          </div>
          <StaticImage
            src="../../../images/design1.png"
            alt="Brand Consistency"
            className="w-full h-[273px]"
          ></StaticImage>
        </div>
        <div className="flex flex-col h-full">
          <StaticImage
            src="../../../images/design2.png"
            alt="Brand Consistency"
            className="w-full h-[273px]"
          ></StaticImage>
          <div className="bg-seekblue p-6 h-[390px]">
            <p className="text-_2426 font-poppins font-medium text-white text-center">
              User Experience (UX)
            </p>
            <p className="text-_1626 font-poppins text-white mt-4">
              Good design removes friction. On websites and apps, clear layout,
              smart use of space, and strong visual cues guide users to take
              action, whether it’s making a purchase, signing up, or getting in
              touch.
            </p>
          </div>
        </div>
        <div className="flex flex-col h-full">
          <div className="bg-seekblue p-6 h-[390px]">
            <p className="text-_2426 font-poppins font-medium text-white text-center">
              Content Marketing
            </p>
            <p className="text-_1626 font-poppins text-white mt-4">
              Strong visuals bring content to life. From blog headers to
              data-driven graphics, well-designed content grabs attention,
              improves readability, and gets shared more often.
            </p>
          </div>
          <StaticImage
            src="../../../images/design3.png"
            alt="Brand Consistency"
            className="w-full h-[273px]"
          ></StaticImage>
        </div>
        <div className="flex flex-col h-full">
          <StaticImage
            src="../../../images/design4.png"
            alt="Brand Consistency"
            className="w-full h-[273px]"
          ></StaticImage>
          <div className="bg-seekblue p-6 h-[390px]">
            <p className="text-_2426 font-poppins font-medium text-white text-center">
              Social Media Impact
            </p>
            <p className="text-_1626 font-poppins text-white mt-4">
              {" "}
              Visuals are everything on social. Striking, on-brand creatives
              help your posts stand out, increase engagement, and boost reach
              across platforms like Instagram, LinkedIn, and X (Twitter).
            </p>
          </div>
        </div>
        <div className="flex flex-col h-full">
          <div className="bg-seekblue p-6 h-[390px]">
            <p className="text-_2426 font-poppins font-medium text-white text-center">
              Ad Performance
            </p>
            <p className="text-_1626 font-poppins text-white mt-4">
              Whether it’s a display ad or a promoted post, the right creative
              makes all the difference. We design custom visuals that outperform
              generic templates and get real results—more clicks, conversions,
              and ROI.
            </p>
          </div>
          <StaticImage
            src="../../../images/design5.png"
            alt="Brand Consistency"
            className="w-full h-[273px]"
          ></StaticImage>
        </div>
      </div>
      <div className="flex justify-center py-8">
        <Link to="/digital-marketing-case-studies/" target="_self">
          <button className="font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 mt-14 block rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
            View Our Case Studies
          </button>
        </Link>
      </div>
    </section>
  );
};

export default DesignThatWorks;
