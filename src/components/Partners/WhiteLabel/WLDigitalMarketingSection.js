import React from 'react';
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";
import WLSeoImage from "../../../images/wl-seo.webp";
import WLPPCImage from "../../../images/wl-ppc.webp";
import WLGraphicDesign from "../../../images/wl-graphicdesign.webp";
import WLWebDev from "../../../images/wl-webdev.webp";
import WLEmailMktg from "../../../images/wl-email-marketing.webp";
import WLSocial from "../../../images/wl-social.webp";
import WLCMktg from "../../../images/wl-content-marketing.webp";
import WLDataScience from "../../../images/wl-datascience.webp";
import WLCro from "../../../images/wl-cro.webp";
import WLDigitalPr from "../../../images/wl-digital-pr.webp";
import WLLeadGen from "../../../images/wl-leadgen.webp";

const WlDigitalMarketingSection = () => {
  const msvc_data = [
    {
      title: 'SEO That Delivers',
      text: 'We build SEO campaigns that go beyond rankings. From technical audits and smart keyword strategies to link-building and on-page fixes, we create long-term visibility and traffic your clients can see, measure, and rely on.',
      image: WLSeoImage,
      first: false,
    }, {
      title: 'PPC That Brings ROI',
      text: 'We manage Google Ads, Bing, and LinkedIn campaigns with precision. From targeting and ad copy to spend pacing and optimisations, we focus on delivering real ROI, keeping your clients happy and your agency reputation intact.',
      image: WLPPCImage,
      first: true,
    }, {
      title: 'Graphic Design That Cuts Through',
      text: 'Our design team creates high-impact visuals, including logos, social creatives, and ads, that help your clients stand out. Every asset is crafted to support campaigns, boost engagement, and strengthen brand recognition across all platforms.',
      image: WLGraphicDesign,
      first: false,
    }, {
      title: 'Web Design & Development That Converts',
      text: 'Our websites are built for performance. With responsive design, UX best practices, and SEO-friendly builds, we help your clients turn traffic into conversions seamlessly.',
      image: WLWebDev,
      first: true,
    }, {
      title: 'Email Marketing That Sells',
      text: 'We create automated email journeys, smart segmentation, and copy that clicks. From nurturing leads to reactivating customers, our campaigns drive loyalty and long-term client relationships for your agency.',
      image: WLEmailMktg,
      first: true,
      isYellow: true,
    }, {
      title: 'Social Media Marketing That Builds Brands',
      text: 'We craft organic and paid campaigns that grow audiences and spark engagement. Our content strategies help your clients stay visible, relevant, and loved across every social platform that matters.',
      image: WLSocial,
      first: false,
      isYellow: true,
    }, {
      title: 'Content Marketing That Wins Trust',
      text: 'Our writers produce blogs, whitepapers, and lead magnets that position your clients as experts. Designed to rank, engage, and convert, this content becomes a powerful tool for inbound growth.',
      image: WLCMktg,
      first: true,
      isYellow: true,
    }, {
      title: 'Data Science & Analytics',
      text: 'We make sense of complex data for your clients. From custom dashboards to actionable insights, our analytics help shape strategies, refine campaigns, and prove ROI with clear, branded reporting.',
      image: WLDataScience,
      first: false,
      isYellow: true,
    }, {
      title: 'Conversion Rate Optimisation (CRO)',
      text: 'We analyse user behaviour, test variations, and remove friction from journeys. The result? Higher conversions, lower acquisition costs, and more value from every campaign you run.',
      image: WLCro,
      first: false,
    }, {
      title: 'Digital PR That Builds Authority',
      text: 'We secure placements in high-authority publications to boost visibility and trust. No vanity metrics. Just smart outreach that strengthens your clients’ SEO and positions them as leaders in their space.',
      image: WLDigitalPr,
      first: true,
    }, {
      title: 'Lead Generation That Fills Pipelines',
      text: 'We design multi-channel systems to deliver qualified leads. From landing pages and gated content to email sequences and paid campaigns, we help your clients attract buyers who are ready to act.',
      image: WLLeadGen,
      first: false,
    },
  ];

  return (
    <section className="text-_1626 px-8 1024:px-10 py-14 2xl:px-24 3xl:py-20 3xl:px-28">
      <div className="xl:max-w-screen-3xl xl:mx-auto">

        <div className="pb-12 xl:text-center max-w-[768px] 3xl:max-w-[1091px] mx-auto">
          <h2 className="text-_3646 text-seekblue font-farnham-text pb-5">
            Our White Label Digital Marketing Services
          </h2>
          <p className="pb-5">Our white label digital marketing services are built to help agencies
            deliver results that keep clients loyal and revenue flowing.</p>
        </div>

        <div className="grid grid-cols-1 1024:grid-cols-2 1366:grid-cols-3 3xl:grid-cols-4 gap-5 w-full items-start justify-center max-h-[480px] overflow-y-scroll xl:overflow-visible xl:max-h-none">

          {msvc_data.map((item) => (
            <div className="w-full h-full xl:h-[470px] xl:w-full 1440:h-full 1440:w-full 3xl:w-[325px] text-white bg-seekblack flex flex-col justify-center xl:justify-start relative overflow-hidden">
              <div className="w-full 1366:h-[350px] 3xl:h-[340px] xl:h-[270px] h-full p-8 flex flex-col justify-center space-y-5 z-10">
                <p className={`${item.isYellow ? 'text-seekyellow' : 'text-seekred'} text-_1921`}>{item.title}</p>
                <p className="text-_1626">{item.text}</p>
              </div>
              <div className={`h-full overflow-hidden w-full absolute z-0 bg-seekblack bg-opacity-90
                    xl:relative xl:w-[100%] xl:h-[240px] xl:bg-blend-normal xl:bg-opacity-100 xl:bg-transparent
                    ${item.first ? 'xl:order-first' : 'xl:order-last'}
                   `}
                style={{
                  backgroundImage: `url(${item.image})`,
                  backgroundSize: "cover",
                  backgroundBlendMode: "darken",
                  backgroundPosition: "center center",
                }}></div>
            </div>
          ))}

          <div className="1024:w-full 3xl:w-[325px] h-full text-white bg-seekred flex flex-col">
            <div className="w-full h-full p-8 flex flex-col justify-center space-y-5">
              <p className="text-_1626">
                We’ve been in the agency game long enough to know how critical this is. That’s exactly why we set up
                our white label programme to back you up every step of the way.
              </p>
              <div className="self-start flex flex-row items-center justify-start xl:space-x-3">
                <StaticImage src="../../../images/hereicon.png" alt="Link" className="h-[50px] w-[50px] order-last xl:order-first" />
                <Link to={'/about'} className="underline pt-1 pr-3 xl:pr-0">
                  <span className="hidden xl:block">Learn More About Us</span>
                  <span className="xl:hidden">Learn More</span>
                </Link>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-14 mb-5 flex text-center justify-center">
          <Link to="/digital-marketing-services" className="inline-block lg:w-auto font-farnham-text text-_1826 bg-seekred text-white px-8 py-3
            lg:px-20 rounded-2xl shadow-[5px_5px_10px_0px_rgba(0,0,0,0.5)]
            transform transition-transform duration-200 ease-in-out hover:scale-95">
            Explore Our Digital Marketing Services
          </Link>
        </div>

      </div>
    </section>
  );
};

export default WlDigitalMarketingSection;