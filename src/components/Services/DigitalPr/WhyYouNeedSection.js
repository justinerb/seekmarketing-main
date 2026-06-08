import React from "react";
import { StaticImage } from "gatsby-plugin-image";

const WhyYouNeedSection = () => {
  return (
    <section className="text-_1626 pt-14 px-10 lg:px-24">
      <div className="xl:max-w-screen-3xl xl:mx-auto gap-10 flex flex-col xl:flex-row lg:items-center">
        <div className="pb-5 xl:w-3/6 space-y-5">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-center xl:text-left">
            Why You Need Digital Public Relations Services
          </h2>
          <p className="font-poppins text-_1626">
            Digital PR mixes old-school public relations with new online
            tactics. At Seek Marketing Partners, we do more than the usual
            strategies to make your brand visible online. We've got plans that
            work no matter what industry you’re in because we know each business
            faces various challenges when moving services online.
          </p>
          <p className="font-poppins text-_1626">
            Our digital PR services focus on making{" "}
            <a
              href="/services/content-marketing-services/"
              className="text-seekred"
            >
              good content
            </a>
            , talking to important people online, and making your brand easier
            to find on the internet. We help you reach more people, make your
            online reputation better, and grow your business.
          </p>
          <p className="font-poppins text-_1626">
            We do everything from writing content that resonates with readers to
            keeping an eye on what people say about your brand online. It's all
            part of a big plan to help your business do better, from creating
            leads to generating sales.
          </p>
        </div>
        <div className="hidden xl:block xl:w-3/6 text-center xl:px-0 2xl:px-0">
          <StaticImage
            src="../../../images/digital-pr.webp"
            alt="Placeholder"
            className="mx-auto xl:h-auto xl:w-fit 3xl:w-[560px]"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyYouNeedSection;
