import React from 'react';
import {StaticImage} from "gatsby-plugin-image";
import {Link} from "gatsby";

const IconItem = ({ title, text, children }) => {
  return (
    <div className="flex-grow min-h-[420px] xl:min-h-fit w-full xl:basis-[30%] xl:max-w-[50%] p-5
                    2xl:max-w-[430px] 3xl:max-w-[435px] border border-black xl:border-0
                    flex flex-col justify-evenly h-full">
      <div className="flex flex-col 1024:flex-row items-center justify-start">
        <div className="size-[67px] xl:w-[108px] xl:h-[108px] inline-block">
          {children}
        </div>
        <div className="font-farnham-text text-_2131 1024:pl-3 xl:px-5" dangerouslySetInnerHTML={{ __html: title }}></div>
      </div>
      <p className="text-left text_1626 pt-4 font-poppins">{text}</p>
    </div>
  );
};

const OurSocialMediaMrktgSection = () => {
  return (
    <section className="text-_1626 px-10 lg:px-24 py-14">
      <div className="xl:max-w-screen-3xl xl:mx-auto">
        <div className="pb-12 text-center max-w-[768px] mx-auto">
          <h2 id="services" className="text-_3646 text-seekblue font-farnham-text pb-5">
            Our Social Media Marketing Services
          </h2>
          <p className="pb-5 text-_1626 font-poppins text-left xl:text-center">
            Seek Marketing Partners offers a comprehensive suite of services tailored specifically for large businesses seeking measurable growth and market leadership:
          </p>
        </div>
        <div className="grid grid-cols-2 xl:flex xl:w-full xl:flex-row flex-wrap items-start justify-center
                        pb-10 1440:px-1.5 2xl:px-0
                        gap-4 md:gap-24 1024:gap-10 1440:gap-20 2xl:gap-7 3xl:gap-16">
          <IconItem
            title="Strategic Social Media Planning"
            text="We develop customised strategies aligned with your business objectives and industry dynamics.
            Our plans identify key opportunities, define target audiences, and set clear performance goals to
            maximise impact."
          >
            <StaticImage
              src="../../../images/icon_seo.webp"
              alt="Strategic Social Media Planning"
              className="size-full"
            />
          </IconItem>

          <IconItem
            title="Content Creation"
            text="Our team produces engaging, share-worthy content that amplifies your brand message and drives
            audience interaction. From compelling posts to insightful articles, every piece is crafted to resonate
            with your target market."
          >
            <StaticImage
              src="../../../images/icon_creation.png"
              alt="Content Creation"
              className="size-full"
            />
          </IconItem>

          <IconItem
            title="Video Marketing"
            text="We create high-quality videos optimised for social platforms, designed to capture attention,
            communicate your story effectively, and inspire action. Video content is a proven driver of engagement
            and conversion in today’s digital landscape."
          >
            <StaticImage
              src="../../../images/icon_video.webp"
              alt="Video Marketing"
              className="size-full"
            />
          </IconItem>

          <IconItem
            title="Influencer Marketing"
            text="Leveraging relationships with industry-leading influencers, we extend your reach and credibility.
            Our influencer campaigns are carefully managed to ensure authentic messaging that connects with new and
            relevant audiences."
          >
            <StaticImage
              src="../../../images/icon_hash.webp"
              alt="Influencer Marketing"
              className="size-full"
            />
          </IconItem>

          <IconItem
            title={`Digital Engagement & Community <p class="hidden xl:inline font-farnham-text text-_2131">Management</p>`}
            text="We build and nurture online communities that foster brand loyalty and advocacy. Through active
            engagement and thoughtful moderation, we help transform followers into passionate brand supporters."
          >
            <StaticImage
              objectFit="contain"
              src="../../../images/icon_community.webp"
              alt="Digital Engagement & Community Management"
              className="size-full"
            />
          </IconItem>

          <IconItem
            title="Targeted Social Media Advertising"
            text="Our data-driven ad campaigns are tailored to reach precise audiences across platforms such as
            LinkedIn, Facebook, Instagram, Twitter, and TikTok. We continuously optimise ads to maximise ROI and
            support your business growth objectives."
          >
            <StaticImage
              objectFit="contain"
              src="../../../images/icon_targeted.webp"
              alt="Targeted Social Media Advertising"
              className="size-full"
            />
          </IconItem>

        </div>
      </div>
      <div className="text-center">
        <Link to="#view-our-case-studies" target="_self">
          <div className="inline-block py-5 px-8 xl:px-20 text-center bg-seekred mt-6 rounded-2xl shadow-lg shadow-[#6F7B8A]
                         transform transition-transform duration-200 ease-in-out hover:scale-95">
            <span
              className="font-farnham-text text-_1826 text-white">
              Explore Our Social Media Marketing Services
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
};

export default OurSocialMediaMrktgSection;