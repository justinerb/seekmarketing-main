import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

const CmOffersSection = () => {
  return (
    <section className="max-w-screen-3xl mx-auto p-14 1024:px-20 4xl:px-0">
      <div className="pb-5 text-center grid md:text-left 1024:text-center">
        <h2 className="text-_3646 text-seekblue font-farnham-text pb-4">
          Content Marketing Services We Offer
        </h2>
        <p className="pb-5 text-center mx-auto lg:max-w-[780px] 3xl:mx-auto">
          Our content marketing services cover every stage of the content lifecycle
          , designed specifically for complex B2B organisations that need
          precision, scale, and measurable impact.
        </p>
      </div>

      <div
        className="flex flex-col 1024:flex-row flex-wrap 2xl:max-w-screen-2xl 2xl:mx-auto 2xl:mt-5 1024:gap-x-32 gap-x-28 gap-y-10 3xl:gap-y-20 3xl:gap-x-28 text-_1626
      text-center items-center 1024:items-start justify-evenly"
      >
        <div className="w-full h-fit 1024:w-[360px] xl:w-[380px] 1440:w-[425px] 3xl:w-[620px] lg:h-fit">
          <StaticImage
            src="../../../images/icon_path.webp"
            alt="Marketing ROI"
            className="size-[100px] mb-2 lg:size-[156px] lg:mb-5"
          />
          <p className="font-farnham-text text-_2131 mb-3">
            Content Strategy Development
          </p>
          <p className="text-center">
            We build comprehensive, data-driven content strategies that align
            tightly with your business goals and audience needs. It’s a detailed
            plan covering what content to create, when to publish it, and how to
            measure success, ensuring every asset drives growth.
          </p>
        </div>
        <div className="w-full h-fit 1024:w-[360px] xl:w-[380px] 1440:w-[425px] 3xl:w-[620px] lg:h-fit">
          <StaticImage
            src="../../../images/icon_seo.webp"
            alt="Marketing ROI"
            className="size-[100px] mb-2 lg:size-[156px] lg:mb-5"
          />
          <p className="font-farnham-text text-_2131 mb-3">
            SEO-Optimised Content Creation
          </p>
          <p className="text-center">
            From blog posts to white papers, case studies, and ebooks, we create
            content that appeals both to your audience and search engines. For
            many B2B content marketing services, delivering content is enough,
            but for us, our focus is on delivering valuable, relevant content
            that educates, engages, and converts.
          </p>
        </div>
        <div className="w-full h-fit 1024:w-[360px] xl:w-[380px] 1440:w-[425px] 3xl:w-[620px] lg:h-fit">
          <StaticImage
            src="../../../images/icon_promo.webp"
            alt="Marketing ROI"
            className="size-[100px] mb-2 lg:size-[156px] lg:mb-5"
          />
          <p className="font-farnham-text text-_2131 mb-3">
            Content Distribution and Promotion
          </p>
          <p className="text-center">
            Like we’ve previously mentioned, great content needs the right
            channels to perform. We develop targeted distribution strategies
            across social media, email marketing, and paid promotion to maximise
            reach and engagement, ensuring your message lands with
            decision-makers when it matters most.
          </p>
        </div>
        <div className="w-full h-fit 1024:w-[360px] xl:w-[380px] 1440:w-[425px] 3xl:w-[620px] lg:h-fit">
          <StaticImage
            src="../../../images/icon_perf.webp"
            alt="Marketing ROI"
            className="size-[100px] mb-2 lg:size-[156px] lg:mb-5"
          />
          <p className="font-farnham-text text-_2131 mb-3">
            Content Performance Analytics
          </p>
          <p className="text-center">
            We don’t stop at creation and distribution though. Our ongoing
            analytics and reporting provide clear insights into how your content
            performs, highlighting what works and identifying opportunities for
            optimisation. This data-driven approach helps you continually
            improve ROI.
          </p>
        </div>
        <div className="w-full h-fit 1024:w-[360px] xl:w-[380px] 1440:w-[425px] 3xl:w-[620px] lg:h-fit">
          <StaticImage
            src="../../../images/icon_leadership.webp"
            alt="Marketing ROI"
            className="size-[100px] mb-2 lg:size-[156px] lg:mb-5"
          />
          <p className="font-farnham-text text-_2131 mb-3">
            Thought Leadership Development
          </p>
          <p className="text-center">
            Establish your brand as an authority in your sector. We help craft
            executive articles, expert reports, and research-backed content that
            showcase your industry expertise, positioning your business as a
            trusted voice and go-to resource.
          </p>
        </div>
        <div className="w-full h-fit 1024:w-[360px] xl:w-[380px] 1440:w-[425px] 3xl:w-[620px] lg:h-fit flex flex-col justify-between">
          <div>
            <p className="font-farnham-text text-seekred text-_2131 mb-3">
              What You Can Expect From Us
            </p>
            <p className="text-center">
              At Seek Marketing Partners, you’ll get data-driven strategies
              tailored to your business goals, high-quality content that engages
              your audience, and clear, measurable results. We’re not just a
              content marketing agency. We’re your strategic partner,
              continuously optimising your content to fuel enterprise growth.
            </p>
          </div>
          <Link to="/contact/">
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

export default CmOffersSection;
