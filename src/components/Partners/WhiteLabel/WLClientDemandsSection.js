import React from 'react';
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

import WhiteLabelVideo from "../../../videos/Services-WhiteLabel2X.mp4";

const WlClientDemandsSection = () => {
  return (
    <section className="text-_1626 px-8 pt-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 3xl:pt-20 4xl:px-0">
      <div className="xl:max-w-screen-3xl xl:mx-auto flex flex-col 1366:flex-row xl:gap-x-10 lg:items-center lg:justify-center pb-16">
        <div className="order-last xl:order-first text-center xl:px-0 xl:max-w-[560px] 3xl:min-w-[560px] 3xl:mx-16 2xl:px-0 2xl:mx-10">
          {/* <StaticImage src="../../../images/white-label-placeholder.webp"
            alt="Placeholder"
            className="mx-auto rounded-full h-[560px]" /> */}
          <div className="relative -mx-5 w-auto 1024:w-full min-h-[360px] h-[360px] 1024:mx-0 1024:h-[560px] xl:min-w-[480px] 1440:min-w-[560px] xl:w-fit xl:min-h-[480px] 1440:min-h-[560px] xl:h-fit">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute top-0 left-0 w-full h-full object-contain"
            >
              <source src={WhiteLabelVideo} type="video/mp4" />
            </video>
          </div>
        </div>
        <div className="pb-5 xl:pt-20 1366:pt-0 1366:w-1/2 3xl:w-fit space-y-5">
          <h2 className="text-[36px] text-seekred font-farnham-text text-left" style={{ lineHeight: '100%' }}>
            Running an agency is hard graft.
          </h2>
          <h2 className="text-_3646 font-bold text-seekblue font-farnham-text text-left pb-10">
            Keeping up with client demands? <br className="hidden lg:block" />Even harder.
            <span className="mt-5 h-[2px] w-[60px] block bg-seekblue xl:mx-0"></span>
          </h2>
          <p className='font-poppins text-_1626 pb-4'>
            That’s where Seek Marketing Partners comes in. <b>We’re a white label digital marketing agency that slots
              straight into your team quietly, seamlessly, and with no drama.</b><br /><br />
            With our white label digital marketing services, you <b>get access to seasoned specialists across SEO, PPC,
              social, content, and more.</b> No need to hire, train, or manage anyone. <b>You stay in control</b> of the
            relationship, pricing, and reputation. <b>We just make you look brilliant.</b>
          </p>
          <div className="w-full text-center lg:mb-28">
            <Link to="/contact" className="hidden font-farnham-text text-_1826 bg-seekred text-white px-8 py-3 lg:px-20 mt-4 lg:mt-10 lg:inline-block rounded-2xl
              shadow-[5px_5px_10px_0px_rgba(0,0,0,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
              Get a Free White Label Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WlClientDemandsSection;