import React from "react";
import { StaticImage } from "gatsby-plugin-image";

const WhatWeOffer = () => {
  return (
    <section
      id="graphicDesignServices"
      className="p-10 md:px-14 md:py-10 xl:px-20 2xl:px-32"
    >
      <p className="text-_3646 text-center font-farnham-text">
        What We Offer: Graphic Design Services Built for Impact
      </p>
      <p className="text-_1626 text-left font-poppins mt-8 max-w-[1362px]">
        At Seek Marketing Partners, we don’t just create visuals. We design
        strategic assets that help your business get noticed, engage audiences,
        and deliver measurable results. Here’s what we bring to the table:
      </p>
      <div
        className="py-8 grid
          md:grid-cols-2
          gap-8 2xl:gap-12
        "
      >
        <div className="bg-seeklightergrey p-6  shadow-md">
          <div className="flex justify-center items-center space-x-4 mb-4">
            <div className="text-black text-3xl">
              <StaticImage
                src="../../../images/whatweoffer1.png"
                alt="Placeholder"
                className="w-full h-full"
              />
            </div>
            <h2 className="text-_2131 font-farnham-text text-black">
              Infographic Creation
            </h2>
          </div>
          <p className="text-gray-700 text-_1626 font-poppins leading-relaxed">
            We simplify complex data and ideas into compelling, easy-to-digest
            visuals called infographics. These help your audience retain
            information longer and understand key messages quickly, making your
            content more memorable and shareable.
          </p>
        </div>
        <div className="bg-seeklightergrey p-6  shadow-md">
          <div className="flex justify-center items-center space-x-4 mb-4">
            <div className="text-black text-3xl">
              <StaticImage
                src="../../../images/whatweoffer2.png"
                alt="Placeholder"
                className="w-full h-full"
              />
            </div>
            <h2 className="text-_2131 font-farnham-text text-black">
              Logo Creation
            </h2>
          </div>
          <p className="text-gray-700 text-_1626 font-poppins leading-relaxed">
            Your logo is your brand’s visual signature. We craft unique,
            memorable logos that capture your brand’s personality and values. A
            well-designed logo strengthens recognition and sets you apart in a
            crowded market.
          </p>
        </div>
        <div className="bg-seeklightergrey p-6  shadow-md">
          <div className="flex justify-center items-center space-x-4 mb-4">
            <div className="text-black text-3xl">
              <StaticImage
                src="../../../images/whatweoffer3.png"
                alt="Placeholder"
                className="w-full h-full"
              />
            </div>
            <h2 className="text-_2131 font-farnham-text text-black">
              Social Media Creatives
            </h2>
          </div>
          <p className="text-gray-700 text-_1626 font-poppins leading-relaxed">
            In a feed full of noise, eye-catching social media visuals are
            crucial. We design scroll-stopping content tailored for each
            platform to boost engagement, increase visibility, and drive
            meaningful interactions.
          </p>
        </div>
        <div className="bg-seeklightergrey p-6  shadow-md">
          <div className="flex justify-center items-center space-x-4 mb-4">
            <div className="text-black text-3xl">
              <StaticImage
                src="../../../images/whatweoffer4.png"
                alt="Placeholder"
                className="w-full h-full"
              />
            </div>
            <h2 className="text-_2131 font-farnham-text text-black">
              Branding
            </h2>
          </div>
          <p className="text-gray-700 text-_1626 font-poppins leading-relaxed">
            Consistency is key. We ensure your brand’s look and feel (colours,
            typography, imagery) are cohesive across every touchpoint. This
            builds trust, strengthens brand recall, and helps convert prospects
            into loyal customers.
          </p>
        </div>
        <div className="bg-seeklightergrey p-6  shadow-md">
          <div className="flex justify-center items-center space-x-4 mb-4">
            <div className="text-black text-3xl">
              <StaticImage
                src="../../../images/whatweoffer5.png"
                alt="Placeholder"
                className="w-full h-full"
              />
            </div>
            <h2 className="text-_2131 font-farnham-text text-black">
              Ad Creatives
            </h2>
          </div>
          <p className="text-gray-700 text-_1626 font-poppins leading-relaxed">
            Our ad designs are made to grab attention and prompt action. Whether
            for digital or print, we create visuals that cut through the clutter
            and increase click-through and conversion rates.
          </p>
        </div>
        <div className="bg-seeklightergrey p-6  shadow-md">
          <div className="flex justify-center items-center space-x-4 mb-4">
            <div className="text-black text-3xl">
              <StaticImage
                src="../../../images/whatweoffer6.png"
                alt="Placeholder"
                className="w-full h-full"
              />
            </div>
            <h2 className="text-_2131 font-farnham-text text-black">
              PowerPoint Presentations
            </h2>
          </div>
          <p className="text-gray-700 text-_1626 font-poppins leading-relaxed">
            We transform your ideas into clear, engaging presentations that hold
            attention and communicate your message effectively. Great
            presentations improve understanding and make your pitch or report
            stand out.
          </p>
        </div>
        <div className="bg-seeklightergrey p-6  shadow-md">
          <div className="flex justify-center items-center space-x-4 mb-4">
            <div className="text-black text-3xl">
              <StaticImage
                src="../../../images/whatweoffer7.png"
                alt="Placeholder"
                className="w-full h-full"
              />
            </div>
            <h2 className="text-_2131 font-farnham-text text-black">
              App Design
            </h2>
          </div>
          <p className="text-gray-700 text-_1626 font-poppins leading-relaxed">
            We design clean, user-friendly app interfaces that enhance the user
            experience and keep customers coming back. Well-crafted app design
            directly contributes to longer session times and higher user
            retention.
          </p>
        </div>
        <div className="bg-seekred text-center p-6  shadow-md">
          <p className="text-white text-_1626 font-poppins leading-relaxed my-10">
            Ready to take your brand up a level? Let’s talk and see how design
            with a strategy behind it can drive serious impact.
          </p>
          <a
            href="/contact/"
            className="text-white font-poppins text-_1626 underline"
          >
            Get a Graphic Design Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhatWeOffer;
