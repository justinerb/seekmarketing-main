import React from 'react';
import SmpLightBg from '../../../images/smp-bg.webp';
import {StaticImage} from "gatsby-plugin-image";
import {Link} from "gatsby";

const WlPartnersApproachSection = () => {
  return (
    <section className="text-_1626 pb-28 px-8 1024:pb-14 1024:px-10 py-14 2xl:px-24 3xl:py-20 3xl:px-28" style={{
      backgroundImage: `url(${SmpLightBg})`,
      backgroundSize: 'cover',
    }}>
      <div className="xl:max-w-screen-3xl xl:mx-auto">

        <div className="pb-5 xl:text-center max-w-[768px] 3xl:max-w-[1091px] mx-auto">
          <h2 className="text-_3646 text-seekblue font-farnham-text pb-5">
            The Seek Marketing Partners Approach
          </h2>
          <p className="pb-5">Our approach to white label digital marketing keeps things simple. You run your agency.
            We deliver behind the scenes.</p>
        </div>

        <div className="grid grid-cols-1 1024:grid-cols-2 3xl:grid-cols-3 gap-5">

          <div className="w-full 3xl:w-[450px] xl:w-full text-white bg-seekblack text-_1626">
            <StaticImage src="../../../images/wl-image_welisten.webp" alt="We Listen" objectFit="cover" className="h-[137px] w-full" />
            <div className="h-[230px] w-full flex flex-col p-8 space-y-3 justify-center">
              <p className="font-farnham-text text-seekred text-_2131">We Listen</p>
              <p>
                We start by understanding your agency’s goals, your clients’ expectations, and your brand voice.
                The aim? To slot into your team so smoothly, it’s like we were always there.
              </p>
            </div>
          </div>

          <div className="w-full 3xl:w-[450px] xl:w-full text-white bg-seekblack text-_1626">
            <StaticImage src="../../../images/wl-image_weplan.webp" alt="We Listen" objectFit="cover" className="h-[137px] w-full" />
            <div className="h-[230px] w-full flex flex-col p-8 space-y-3 justify-center">
              <p className="font-farnham-text text-seekred text-_2131">We Plan</p>
              <p>
                Using audience insights and market data, we build strategies that align with your agency’s offering.
                Every plan is tailored to your clients’ needs and designed to drive measurable outcomes.
              </p>
            </div>
          </div>

          <div className="w-full 3xl:w-[450px] xl:w-full text-white bg-seekblack text-_1626">
            <StaticImage src="../../../images/wl-image_wedeliver.webp" alt="We Listen" objectFit="cover" className="h-[137px] w-full" />
            <div className="h-[230px] w-full flex flex-col p-8 space-y-3 justify-center">
              <p className="font-farnham-text text-seekred text-_2131">We Deliver</p>
              <p>
                From PPC campaigns and SEO audits to social media content and web builds, we execute under your name.
                Everything we do is seamless, branded, and ready for you to present as your own.
              </p>
            </div>
          </div>

          <div className="w-full 3xl:w-[450px] xl:w-full text-white bg-seekblack text-_1626">
            <StaticImage src="../../../images/wl-image_wereport.webp" alt="We Listen" objectFit="cover" className="h-[137px] w-full" />
            <div className="h-[230px] w-full flex flex-col p-8 space-y-3 justify-center">
              <p className="font-farnham-text text-seekred text-_2131">We Report</p>
              <p>
                We provide clear, branded dashboards and detailed reports showing campaign performance. You’ll have
                the insights and data you need to impress clients and keep them coming back.
              </p>
            </div>
          </div>

          <div className="w-full 3xl:w-[450px] xl:w-full text-white bg-seekblack text-_1626">
            <StaticImage src="../../../images/wl-image_weoptimize.webp" alt="We Listen" objectFit="cover" className="h-[137px] w-full" />
            <div className="h-[230px] w-full flex flex-col p-8 space-y-3 justify-center">
              <p className="font-farnham-text text-seekred text-_2131">We Optimise</p>
              <p>
                Digital marketing doesn’t stand still, and neither do we. We constantly monitor results, tweak campaigns, and suggest improvements to keep performance climbing.
              </p>
            </div>
          </div>

          <div className="w-full 3xl:w-[450px] xl:w-full text-white bg-seekred text-_2024 px-10">
            <div className="h-[137px] text-right flex flex-col items-end justify-center">
              <StaticImage src="../../../images/SMPIconWhite.png" alt="SMP Logo" objectFit="cover" className="h-[55px] w-[45px]" />
            </div>
            <div className="h-[230px] w-full flex flex-col py-5 space-y-3 justify-start text-right">
              <p>
                We’re a white label digital <br className="hidden 3xl:block"/>marketing agency that slots
                <br className="hidden 3xl:block"/>straight into your team quietly, <br className="hidden 3xl:block"/>
                seamlessly, and with no drama.
              </p>
              <Link to={'/about'} className="underline pt-2">
                Meet Our Team
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default WlPartnersApproachSection;