import React from "react";
import Layout from "../components/Layout";
import SEO from "../components/SEO/SEO";
import { Link } from "gatsby";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

// Featured Image Temp
//import tempImg from "../images/wl-graphicdesign.webp";
import tempGIF from "../images/ppc-location-icon.gif";

import page_vid_s4bg from "../images/industries_inner_dataled.mp4";

import logo_brand_1 from "../images/logo_bw_recontainers-direct.png";
import logo_brand_2 from "../images/logo_bw_austin-werner.png";
import logo_brand_3 from "../images/logo_bw_intellichief.png";
import logo_brand_4 from "../images/logo_bw_receeve.png";
import logo_brand_5 from "../images/logo_bw_beast.png";
import logo_brand_6 from "../images/logo_bw_biblica.png";
import logo_brand_7 from "../images/logo_bw_boating-in-dc.png";
import logo_brand_8 from "../images/logo_bw_multiquip.png";
import logo_brand_9 from "../images/logo_bw_hr-show.png";
import logo_brand_10 from "../images/logo_bw_howardstott.png";
import logo_brand_11 from "../images/logo_bw_exphand.png";
import logo_brand_12 from "../images/logo_bw_gerda.png";
import logo_brand_13 from "../images/logo_bw_mighty-sesame.png";
import logo_brand_14 from "../images/logo_bw_dorot-gardens.png";
import logo_brand_15 from "../images/logo_bw_surreal.png";
import logo_brand_16 from "../images/logo_bw_absolutely-gluten-free.png";
import logo_brand_17 from "../images/logo_bw_hoover-dam.png";
import logo_brand_18 from "../images/logo_bw_adv-unbound.png";

import smp_logo_black from "../images/SMPLogoBlack.png";

import cAustinWerner from "../images/AustinWerner.png";
import cExpHand from "../images/ExpHand.png";
import cAdventureUnbound from "../images/AdventuresUnbound.png";
import cDorotGarden from "../images/Dorot_Logo_White_RGB.webp";
import cRecontainers from "../images/recontainers.webp";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

export const Head = ({ pageContext }) => (
  <SEO
    title={pageContext?.content?.seo?.seoTitle}
    description={pageContext?.content?.seo?.seoMetaDescription}
    keywords={pageContext?.content?.seo?.focusKeywords}
  />
);

/**
 * @param {object} pageContext
 * @returns {JSXInternal.Element}
 * @constructor
 */
export default function locationsInner({ pageContext }) {
  const innerData = pageContext?.content?.locationsInner;
  const featuredImage = getImage(pageContext?.content?.featuredImage?.node);
  // const featuredImage = pageContext?.content?.featuredImage?.node?.sourceUrl;

  const tempData2 = {
    title: innerData?.title,
    description: innerData?.description,

    section2Title: innerData?.section2Title,
    section2Desc: `When your marketing needs are complex, you need a partner who delivers real results, not empty promises. As a leading digital marketing agency based in Bury, Seek Marketing Partners stands out because:`,
    section2Cards: [
      {
        title: "Proven Results",
        description: `We deliver measurable outcomes that maximise your return on investment and show clear performance gains over time.`,
      },
      {
        title: "Specialist Support",
        description: `We help mid-size and large organisations tackle complex marketing challenges with tailored strategies.`,
      },
      {
        title: "Technology + Data",
        description: `We use advanced tools and analytics to uncover insights and give your business a competitive edge.`,
      },
      {
        title: "Transparent Reporting",
        description: `We provide clear, no-fluff performance data so you always understand what’s driving results.`,
      },
      {
        title: "Future-Focused Approach",
        description: `We stay ahead of trends and algorithm changes to keep your marketing strong, effective, and ready for tomorrow.`,
      },
    ],
    section2SubText: `We combine local expertise with strategic precision to help your business grow confidently.`,

    section3Title: "Comprehensive Digital Marketing Services in Bury",
    section3Desc: `Seek Marketing Partners provides tailored digital marketing services in Bury, using data-driven strategies to improve visibility, generate quality leads, and drive measurable growth.`,
    section3Cards: [
      {
        icon: tempGIF,
        url: "/",
        title: "Content Marketing",
        description:
          "We create content strategies that attract, engage, and convert your ideal customers. From blogs and videos to reports and social posts, every piece strengthens your brand authority, improves visibility, and supports measurable business growth through strategic storytelling and cross-channel integration.",
      },
      {
        icon: tempGIF,
        url: "/",
        title: "Lead Generation",
        description:
          "We design precise, data-backed lead generation campaigns that attract high-quality prospects and convert them into paying customers. Our strategies prioritise relevance, audience alignment, and ongoing optimisation to maximise sales efficiency and deliver consistent, scalable growth for your business.",
      },
      {
        icon: tempGIF,
        url: "/",
        title: "Search Engine Optimisation (SEO)",
        description:
          "Our SEO strategies improve your website’s visibility, performance, and authority. Through detailed audits, smart keyword targeting, on-page refinement, and quality link building, we help your business gain sustainable organic traffic and maintain a strong search presence.",
      },
      {
        icon: tempGIF,
        url: "/",
        title: "Pay-Per-Click (PPC) Advertising",
        description:
          "We run targeted, cost-effective PPC campaigns that deliver measurable ROI. Every ad is built around your ideal customers, refined through data insights, and optimised in real time to drive engagement, increase conversions, and maximise your advertising spend.",
      },
      {
        icon: tempGIF,
        url: "/",
        title: "Web Development",
        description: `We build fast, secure, and responsive websites that convert visitors into customers. Our web development combines intuitive design, strong SEO foundations, and a seamless <a href="https://digitalmarketinginstitute.com/blog/why-user-experience-is-key-to-digital-marketing-success">user experience</a> to support your marketing goals and long-term business growth.`,
      },
      {
        icon: tempGIF,
        url: "/",
        title: "Email Marketing",
        description:
          "Our targeted email campaigns keep your customers engaged and drive repeat business. Through personalisation, automation, and consistent testing, we deliver messages that resonate, build loyalty, and encourage meaningful action across every customer journey.",
      },
      {
        icon: tempGIF,
        url: "/",
        title: "Social Media Marketing",
        description:
          "We manage social media that connects your brand with the right audience. Our team crafts engaging content, builds active communities, and runs paid campaigns that strengthen relationships, boost visibility, and drive measurable engagement across every platform.",
      },
      {
        icon: tempGIF,
        url: "/",
        title: "Data Science and Analytics",
        description:
          "We turn complex data into clear, actionable insights that guide smarter marketing decisions. By tracking performance, segmenting audiences, and forecasting trends, we help your business focus resources where they deliver the greatest impact.",
      },
    ],

    section4Title: "Smart Solutions for Complex Marketing Challenges",
    section4Desc: `
      We understand that marketing today is more complicated than ever. That’s why we design clear, data-driven solutions that cut through the noise and deliver real impact. Whether it’s improving visibility, increasing conversions, or fixing underperforming campaigns, our approach is built around solving the challenges that hold your business back. 
      <br/><br/>
      We combine strategy, creativity, and technical expertise to turn complex marketing problems into measurable progress. With Seek Marketing Partners, you get practical, effective solutions that move your business forward with confidence.
    `,

    section5Title: "Our Credentials",

    section6Title: "Case Study Snapshots",
    section6Desc: `Working closely with clients, we define goals, set KPIs, and deliver strategies that scale. These snapshots show how effective digital marketing for accountants can drive measurable results.`,

    section7Title:
      "Leading Digital Marketing Agency in Bury Driving Real Results",
    section7Desc: `As a leading digital marketing agency based in Bury, Seek Marketing Partners helps businesses grow online through data-driven strategies and advanced technology. We understand the local market and continuously optimise your campaigns for measurable results. Contact us today to review your current marketing and discover how we can help your business thrive.`,
  };

  const SliderCard = ({ card }) => {
    return (
      <div
        className="bg-black shadow-[6px_6px_4px_0_rgba(0,0,0,0.25)] w-[216px] h-[300px] p-5 
        3xl:w-[350px] 3xl:h-[432.657px] 3xl:py-[33px] 3xl:px-[25px] flex flex-col justify-center
      "
      >
        <p className="font-poppins text-white text-_2024 leading-normal font-bold text-center pb-5 3xl:pb-7 3xl:text-_3000">
          {card.title}
        </p>
        <div
          className="font-poppins text-white text-_1626 leading-normal text-center 3xl:text-_2100 3xl:leading-relaxed "
          dangerouslySetInnerHTML={{ __html: card.description }}
        />
      </div>
    );
  };

  const ServicesCard = ({ card, index }) => {
    return (
      <div className="flex flex-col items-start p-5">
        <div
          className={`flex flex-row flex-shrink-0 gap-x-2.5 1440:gap-x-[35px] md:gap-x-5 ${
            index % 2 === 1 ? "md:flex-row-reverse" : ""
          }`}
        >
          <div className="flex flex-col gap-5 1440:gap-x-[35px] flex-shrink-0 pt-5 md:pt-0 md:self-center ">
            <img
              src={card.icon?.node?.sourceUrl}
              className="block w-[79px] h-[79px] md:h-[80px] 1440:w-[70px] 1440:h-[70px] 3xl:w-[100px] 3xl:h-[100px] flex-none"
            />
            <Link
              to={card.url}
              className="w-[79px] md:hidden text-_1626 text-center text-seekred font-poppins leading-normal px-5 text-wrap"
            >
              Learn More
            </Link>
          </div>
          <div className="space-y-5">
            <h3 className="text-_1826 xl:text-_3000 leading-normal xl:leading-relaxed font-poppins font-bold">
              {card.title}
            </h3>
            <div
              className="text-_1626 xl:text-_2100 leading-normal xl:leading-relaxed tracking-tight font-poppins"
              dangerouslySetInnerHTML={{ __html: card.description }}
            />
            <Link
              to={card.url}
              className="hidden md:block text-_1424 xl:text-_1826 text-seekred font-poppins leading-normal"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const ArrowSvg = ({ ...props }) => {
    return (
      <svg
        width="60"
        height="30"
        viewBox="0 0 80 39"
        fill="inherit"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <path d="M54.0607 21.0607C54.6464 20.4749 54.6464 19.5251 54.0607 18.9393L44.5147 9.3934C43.9289 8.80761 42.9792 8.80761 42.3934 9.3934C41.8076 9.97918 41.8076 10.9289 42.3934 11.5147L50.8787 20L42.3934 28.4853C41.8076 29.0711 41.8076 30.0208 42.3934 30.6066C42.9792 31.1924 43.9289 31.1924 44.5147 30.6066L54.0607 21.0607ZM2 19.5H3.5C3.5 10.6634 10.6634 3.5 19.5 3.5V2V0.5C9.00659 0.5 0.5 9.00659 0.5 19.5H2ZM19.5 2V3.5H49.5V2V0.5H19.5V2ZM49.5 2V3.5C58.3366 3.5 65.5 10.6634 65.5 19.5H67H68.5C68.5 9.00659 59.9934 0.5 49.5 0.5V2ZM67 19.5H65.5C65.5 28.3366 58.3366 35.5 49.5 35.5V37V38.5C59.9934 38.5 68.5 29.9934 68.5 19.5H67ZM49.5 37V35.5H19.5V37V38.5H49.5V37ZM19.5 37V35.5C10.6634 35.5 3.5 28.3366 3.5 19.5H2H0.5C0.5 29.9934 9.00659 38.5 19.5 38.5V37ZM17 20V21.5H53V20V18.5H17V20Z" />
      </svg>
    );
  };

  const ClientCard = ({
    className,
    link,
    logo,
    details,
    name,
    description,
  }) => {
    return (
      <div
        className={`
        relative w-[320px] h-[450px] p-2 py-[28px] mb-8 rounded-[20px] max-w-[530px] fill-seekblack bg-[#6F7B8A]
        shadow-[6px_6px_4px_0px_rgba(19,51,63,0.30)] 
        1024:p-10 1024:px-11 1024:w-[530px] 1024:h-[650px] 1024:shadow-[6px_6px_4px_6px_rgba(19,51,63,0.50)]
        ${className}
      `}
      >
        <div className="flex flex-col items-start justify-between h-full">
          <div className="relative">
            <img
              src={logo}
              className="mb-7 w-[441px] h-[160px] object-contain place-self-center"
              alt=""
            />
            {details && details?.length > 0 && (
              <ul className="list-outside ml-5 list-disc text-_1114 1024:text-_1630 text-white">
                {Array.from(details).map((text, i) => (
                  <li key={`ccd-${i}`}>{text}</li>
                ))}
              </ul>
            )}
          </div>
          <div className="text-white relative font-poppins pb-10">
            <p className="text-_1626 1024:text-_2125">{name}</p>
            <p className="text-_1212 1024:text-_1626">{description}</p>
            <a href={link}>
              <ArrowSvg className="mt-6" />
            </a>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <section className="locations-inner-content flex flex-col w-full">
        <div className="w-full h-[268px] md:h-[360px] overflow-hidden xl:order-2">
          {/* <img src={featuredImage} className="w-full h-full object-cover aspect-auto" /> */}
          <GatsbyImage
            image={featuredImage}
            className="w-full h-full object-cover aspect-auto"
            alt="Featured Image"
          />
        </div>
        <div className="flex flex-col w-full p-5 md:p-10 gap-5 xl:pt-20 xl:gap-[60px] items-center max-w-screen-3xl 3xl:place-self-center">
          <h1 className="text-_4050 1024:text-_4600 xl:text-_5656 xl:text-left font-farnham-text tracking-tight md:text-center 1024:leading-normal xl:leading-[65px]">
            {innerData?.title}
          </h1>
          <div
            className="text-_1626 1024:text-_2100 leading-normal 1024:leading-relaxed font-poppins"
            dangerouslySetInnerHTML={{ __html: innerData?.description }}
          />

          <div className="py-9 360:px-[23px] text-center">
            <Link
              to={innerData.buttonLink || "/contact"}
              className="relative inline-block"
            >
              <div
                className="
                p-3.5 w-full max-w-[540px] 3xl:max-w-[556px] rounded-[11.629px] 1440:rounded-[14.2] 3xl:rounded-[20px] bg-seekred text-white text-_2024 leading-normal font-farnham-text text-center shadow-[3.489px_5.815px_2.326px_0_rgba(0,0,0,0.45)]
                md:px-14
              "
              >
                {innerData.buttonText ||
                  "Get Your Digital Marketing Consultation Today"}
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="locations-inner-content flex flex-col w-full items-start p-5 md:p-10 gap-2.5 mb-5 md:mb-0 1024:gap-y-5 max-w-screen-3xl 3xl:place-self-center">
        {/* 3xl:right-[-270px] 1440:right-[-400px] xl:right-[-340px] 1024:right-[-240px] md:right-[-220px] right-[-45%] h-[390px] md:h-[547px] xl:h-[813px] 3xl:h-[663px] */}
        <img
          className="block !absolute md:top-2.5 1024:top-2.5 top-[20px] bottom-0 opacity-10 aspect-auto md:max-h-[547px] right-[-30%] -z-10"
          src={smp_logo_black}
          alt=""
        />

        <h2 className="text-_3000 1024:text-_4600 1024:w-full xl:text-_5056 text-center 3xl:w-full font-farnham-text leading-tight tracking-tight 1024:tracking-tighter">
          {innerData?.section2Title}
        </h2>
        <div className="1024:flex 1024:items-center xl:items-start 1024:gap-x-10 3xl:gap-x-20">
          <div
            className="text-_1626 1024:text-_2100 leading-normal 1024:leading-relaxed font-poppins 1024:flex-1 3xl:max-w-[818px] 4xl:max-w-[60%]"
            dangerouslySetInnerHTML={{ __html: innerData?.section2Desc }}
          />
          <div className="hidden 1024:block">
            <Link to="/contact">
              <div
                className="
                p-[15px] py-2.5 w-full max-w-[365px] 3xl:py-5 3xl:max-w-[556px] rounded-[11.629px] 1440:rounded-[14.2] 3xl:rounded-[20px] bg-seekred text-white leading-6 text-_2024 3xl:text-_2426 3xl:px-10 tracking-tight font-farnham-text font-normal text-center shadow-[3.489px_5.815px_2.326px_0_rgba(0,0,0,0.45)] text-wrap
              "
              >
                Get Your Digital Marketing Consultation Today
              </div>
            </Link>
          </div>
        </div>

        <Swiper
          spaceBetween={10}
          slidesPerView={"auto"}
          modules={[Pagination]}
          loop={false}
          // slidesOffsetAfter={20}
          centerInsufficientSlides={true}
          pagination={{
            el: ".swiper-navs",
            clickable: true,
          }}
          className={`w-full location-card-slider pb-10 ${
            innerData?.section2Cards && innerData?.section2Cards.length <= 4
              ? ""
              : ""
          }`}
          breakpoints={{
            1280: {
              spaceBetween: 35,
            },
          }}
        >
          {innerData?.section2Cards && innerData?.section2Cards.length > 0
            ? innerData?.section2Cards.map((card, idx) => (
                <SwiperSlide key={idx} className="pb-[6px]">
                  <SliderCard card={card} />
                </SwiperSlide>
              ))
            : ""}
          <div className="swiper-navs text-center pt-5"></div>
        </Swiper>

        {innerData?.section2Subtext && (
          <div
            className="text-_1626 1024:text-_2024 leading-normal 1024:leading-relaxed font-poppins"
            dangerouslySetInnerHTML={{ __html: innerData?.section2Subtext }}
          />
        )}
      </section>

      <section className="locations-inner-content w-full max-w-screen-3xl 3xl:place-self-center">
        <div className="p-5 md:p-10 1024:flex 1024:gap-x-10 1024:items-center 3xl:gap-x-20">
          <div className="flex flex-col items-start gap-5 1024:flex-1 xl:gap-10 3xl:max-w-[818px] 4xl:max-w-[60%]">
            <h2 className="text-_3000 1024:text-_4600 xl:text-_5056 text-center font-farnham-text leading-tight tracking-tight 1024:tracking-tighter 1024:text-left">
              {innerData?.section3Title}
            </h2>
            <div
              className="text-_1626 xl:text-_2100 leading-normal xl:leading-relaxed font-poppins xl:hidden 1440:block"
              dangerouslySetInnerHTML={{ __html: innerData?.section3Desc }}
            />
          </div>
          <div className="hidden 1024:block">
            <Link to="/contact">
              <div
                className="
                p-[15px] py-2.5 1440:rounded-[14.2] w-full max-w-[365px] 1440:max-w-[378px] 3xl:py-5 3xl:max-w-[556px] rounded-[11.629px] 3xl:rounded-[20px] bg-seekred text-white leading-6 text-_2024 3xl:text-_2426 3xl:px-10 tracking-tight font-farnham-text font-normal text-center shadow-[3.489px_5.815px_2.326px_0_rgba(0,0,0,0.45)] text-wrap
              "
              >
                Get Your Digital Marketing Consultation Today
              </div>
            </Link>
          </div>
        </div>

        {/* 1280 */}
        <div className="hidden xl:block 1440:hidden px-10">
          <div
            className="text-_2100 leading-relaxed font-poppins"
            dangerouslySetInnerHTML={{ __html: innerData?.section3Desc }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 1440:gap-x-[35px]">
          {innerData?.section3Cards && innerData?.section3Cards.length > 0
            ? innerData?.section3Cards.map((card, idx) => (
                <ServicesCard key={idx} card={card} index={idx} />
              ))
            : ""}
        </div>
      </section>

      <section className="locations-inner-content w-full overflow-hidden relative pb-32 1024:pb-20 xl:pb-0 1440:pb-36 mt-10 1440:mb-16 bg-black">
        <video
          loop={true}
          playsInline={true}
          muted={true}
          className="w-full h-full object-cover top-0 left-0 -bottom-32 right-0 z-0 block opacity-60 !absolute"
          autoPlay={true}
          controls={false}
        >
          <source src={page_vid_s4bg} type="video/mp4" />
        </video>

        {/* 1024, 1440 */}
        <div className="hidden z-10 relative 1024:flex xl:hidden 1440:flex items-center p-10 gap-x-[35px] 1440:gap-x-[60px] 3xl:px-20 max-w-screen-3xl 3xl:place-self-center">
          <div className="flex-1 flex flex-col space-y-5 min-w-[410px]">
            <h2 className="text-_3000 text-white 1024:text-_4600 text-center font-farnham-text leading-tight tracking-tight 1024:tracking-tighter 1024:text-left 1440:w-full">
              {innerData?.section4Title}
            </h2>
            <Link
              to="/contact"
              className="my-2.5 inline-block 1440:w-full place-self-start 3xl:place-self-center"
            >
              <div className="p-2.5 px-5 1440:max-w-[312.9px] 1440:w-full 3xl:max-w-[418px] 1440:py-5 rounded-[7.246px] 1440:rounded-[14.2px] 3xl:rounded-[20px] bg-seekred text-white text-_2024 leading-none font-farnham-text text-center shadow-[3.489px_5.815px_2.326px_0_rgba(0,0,0,0.45)]">
                Request a Discovery Call
              </div>
            </Link>
          </div>
          <div
            className="text-_1626 xl:text-_2100 text-white leading-normal xl:leading-relaxed font-poppins 1440:py-5"
            dangerouslySetInnerHTML={{ __html: innerData?.section4Desc }}
          />
        </div>

        {/* Smaller / 1280 */}
        <div className="1024:hidden 1440:hidden xl:flex z-10 relative flex flex-col items-start justify-center py-10 px-5 xl:px-8 xl:py-12 gap-5 xl:gap-[25px]">
          <h2 className="text-white text-_3000 1024:text-_4600 xl:text-_5056 text-center font-farnham-text leading-9 tracking-tight 1024:tracking-tighter 1024:text-left xl:pb-8">
            {innerData?.section4Title}
          </h2>
          <div
            className="text-white text-_1626 xl:text-_2100 leading-normal xl:leading-relaxed font-poppins"
            dangerouslySetInnerHTML={{ __html: innerData?.section4Desc }}
          />

          <Link
            to="/contact"
            className="my-2.5 place-self-end xl:place-self-start"
          >
            <div className="p-2.5 px-5 w-full rounded-[7.246px] bg-seekred text-white text-_2024 xl:text-_2426 leading-none font-farnham-text text-center shadow-[3.489px_5.815px_2.326px_0_rgba(0,0,0,0.45)]">
              Request a Discovery Call
            </div>
          </Link>
        </div>
      </section>

      <section className="locations-inner-content py-5 md:py-10 max-w-screen-3xl 3xl:place-self-center">
        <div className="flex flex-col items-center">
          <h2 className="text-_3000 1024:text-_4600 xl:text-_5056 text-center font-farnham-text leading-tight tracking-tight 1024:tracking-tighter">
            {innerData?.section5Title}
          </h2>
          <div className="p-5 grid grid-cols-3 md:grid-cols-6 gap-x-5 gap-y-[20px] md:gap-5 xl:gap-10 3xl:px-20 1440:px-7 1024:px-10">
            <img src={logo_brand_1} />
            <img src={logo_brand_2} />
            <img src={logo_brand_3} />
            <img src={logo_brand_4} />
            <img src={logo_brand_5} />
            <img src={logo_brand_6} />
            <img src={logo_brand_7} />
            <img src={logo_brand_8} />
            <img src={logo_brand_9} />
            <img src={logo_brand_10} />
            <img src={logo_brand_11} />
            <img src={logo_brand_12} />
            <img src={logo_brand_13} />
            <img src={logo_brand_14} />
            <img src={logo_brand_15} />
            <img src={logo_brand_16} />
            <img src={logo_brand_17} />
            <img src={logo_brand_18} />
          </div>
        </div>
      </section>

      <section className="locations-inner-content py-5">
        <div className="bg-black py-5">
          <div className="flex flex-col items-center px-5 1024:px-20 xl:px-16 py-3 gap-5 max-w-screen-2xl 3xl:place-self-center 3xl:pt-10">
            <h2 className="text-white text-_3000 1024:text-_4600 xl:text-_5056 text-center font-farnham-text leading-tight tracking-tight 1024:tracking-tighter">
              {innerData?.section6Title}
            </h2>
            <div
              className="text-white text-center text-_1626 xl:text-_2100 leading-normal xl:leading-relaxed font-poppins"
              dangerouslySetInnerHTML={{ __html: innerData?.section6Desc }}
            />
          </div>
          <Swiper
            effect="coverflow"
            grabCursor={true}
            modules={[EffectCoverflow, Pagination]}
            centeredSlides={true}
            loop={false}
            watchSlidesProgress={true}
            /* pagination={{
              el: ".client-card-navs",
              clickable: true
            }} */
            pagination={false}
            className="w-[375px] px-[10px] sm:w-full sm:mt-10 1024:max-w-screen-1024 1024:px-5 1440:w-full 1440:max-w-full 3xl:max-w-full 3xl:px-0 overflow-visible"
            breakpoints={{
              1920: {
                slidesPerView: "auto",
                initialSlide: 2,
                coverflowEffect: {
                  rotate: 0,
                  stretch: 90,
                  depth: 140,
                  modifier: 2,
                  slideShadows: false,
                },
              },
              1440: {
                slidesPerView: "auto",
                initialSlide: 2,
                coverflowEffect: {
                  rotate: 0,
                  stretch: 80,
                  depth: 160,
                  modifier: 3,
                  slideShadows: false,
                },
              },
              1024: {
                slidesPerView: "auto",
                initialSlide: 2,
                coverflowEffect: {
                  rotate: 0,
                  stretch: 40,
                  depth: 140,
                  modifier: 5,
                  slideShadows: false,
                },
              },
              768: {
                slidesPerView: "auto",
                initialSlide: 0,
                coverflowEffect: {
                  rotate: 0,
                  stretch: 160,
                  depth: 130,
                  modifier: 2,
                  slideShadows: false,
                },
              },
              390: {
                slidesPerView: "auto",
                initialSlide: 0,
                navigation: {
                  enabled: false,
                },
                coverflowEffect: {
                  rotate: 0,
                  stretch: 105,
                  depth: 135,
                  modifier: 3,
                  slideShadows: false,
                },
              },
              360: {
                slidesPerView: 1.1,
                initialSlide: 0,
                navigation: {
                  enabled: false,
                },
                coverflowEffect: false,
              },
              320: {
                slidesPerView: 1,
                initialSlide: 0,
                navigation: {
                  enabled: false,
                },
                coverflowEffect: false,
              },
            }}
          >
            <SwiperSlide className="max-w-[530px]">
              <ClientCard
                name="Austin Werner"
                description="Tech Recruitment Agency"
                link="/digital-marketing-case-studies/austin-werner/"
                logo={cAustinWerner}
                details={[
                  "Double the number of keywords ranking worldwide",
                  "400% increase in Google searh impressions",
                  "All in just three months",
                ]}
                className=""
              />
            </SwiperSlide>
            <SwiperSlide className="max-w-[530px]">
              <ClientCard
                name="ExpHand"
                description="Prosthetic Arm Manufacturer"
                link="/digital-marketing-case-studies/exphand-prosthetics/"
                logo={cExpHand}
                details={[
                  "More than 300% increase in total keyword rankings",
                  "12x the number of page-1 rankings",
                  "More than 567% increase in site traffic",
                ]}
                className="bg-seekblack fill-white"
              />
            </SwiperSlide>
            <SwiperSlide className="max-w-[530px]">
              <ClientCard
                name="Dorot Gardens"
                description="Food & Beverage"
                link="/digital-marketing-case-studies/dorot-gardens/"
                logo={cDorotGarden}
                details={[
                  "More than 90% increase in total and new users",
                  "More than 120% increase in returning users",
                  "More than 75% increase in conversions",
                ]}
                className=""
              />
            </SwiperSlide>
            <SwiperSlide className="max-w-[530px]">
              <ClientCard
                name="Recontainers Direct"
                description="eCommerce"
                link="/digital-marketing-case-studies/recontainers-direct/"
                logo={cRecontainers}
                details={[
                  "More than 1000% increase in total and new users",
                  "More than 750% increase in returning users",
                  "More than 900% increase in overall event count",
                ]}
                className={`bg-seekblack fill-white`}
              />
            </SwiperSlide>
            <SwiperSlide className="max-w-[530px]">
              <ClientCard
                name="Guest Services Inc."
                description="Hospitality Management"
                link="/digital-marketing-case-studies/adventures-unbound/"
                logo={cAdventureUnbound}
                details={[
                  "780% increase in conversions / key events",
                  "More tham 4300% increase in Google search impressions",
                  "More than 31,000% increase in total number of keywords ranking worldwide",
                ]}
                className={``}
              />
            </SwiperSlide>
          </Swiper>
          <div className="client-card-navs text-center pt-5"></div>
        </div>
      </section>

      <section className="locations-inner-content w-full md:pb-10 1024:py-10 1024:pb-44 xl:pb-52 max-w-screen-3xl 3xl:place-self-center 4xl:pb-20">
        {/* 1024 */}
        <div className="hidden 1024:flex flex-row xl:h-full">
          <div className="p-5 xl:p-10 pl-10 space-y-6 flex-1 xl:w-1/2 3xl:w-auto">
            <h2 className="text-_3000 1024:text-_4600 xl:text-_5056 text-center font-farnham-text leading-tight tracking-tight 1024:tracking-tighter 1024:text-left xl:leading-[60px] xl:pb-7 1440:pb-0">
              {innerData?.section7Title}
            </h2>
            <div
              className="text-_1626 xl:text-_2100 leading-normal xl:leading-relaxed font-poppins"
              dangerouslySetInnerHTML={{ __html: innerData?.section7Desc }}
            />

            <Link
              to="/contact"
              className="my-2.5 inline-block py-8 sm:py-0 1024:pt-5 xl:block 1440:inline-block"
            >
              <div className="p-4 px-6 xl:px-5 1440:px-7 w-full 3xl:w-auto 3xl:p-[16px] 3xl:px-10 rounded-[10px] 1440:rounded-[14.2] 3xl:rounded-[20px] bg-seekred text-white tracking-wide xl:tracking-tighter 1440:tracking-normal text-_1424 xl:text-[22px] 3xl:text-_2434 leading-none font-farnham-text text-center shadow-[3.489px_5.815px_2.326px_0_rgba(0,0,0,0.45)]">
                Get Your Digital Marketing Consultation Today
              </div>
            </Link>
          </div>
          <div className="w-[441px] h-[468px] xl:w-1/2 xl:h-auto 3xl:w-1/3 overflow-hidden">
            {/* <img
              src={featuredImage}
              className="h-full 3xl:min-w-[691px] max-w-[unset]"
            /> */}
            <GatsbyImage
              image={featuredImage}
              className="h-full 3xl:min-w-[691px] max-w-[unset]"
              alt="Featured Image"
            />
          </div>
        </div>

        {/* Smaller */}
        <div className="1024:hidden">
          <div className="flex flex-col gap-8">
            <div className="flex flex-row gap-x-5 p-5 pb-0">
              <div className="flex-1">
                <h2 className="text-_3000 font-farnham-text leading-9 tracking-tight pt-5 md:p-0">
                  {innerData?.section7Title}
                </h2>
              </div>
              <div className="hidden md:block">
                <Link to="/contact">
                  <div
                    className="
                  p-[15px] py-2 w-full max-w-[265px] rounded-[11.629px] bg-seekred text-white leading-6 text-_2024 tracking-tight font-farnham-text font-normal text-center shadow-[3.489px_5.815px_2.326px_0_rgba(0,0,0,0.45)] text-wrap
                "
                  >
                    Get Your Digital Marketing Consultation Today
                  </div>
                </Link>
              </div>
            </div>
            <div
              className="text-_1626 leading-normal font-poppins px-5"
              dangerouslySetInnerHTML={{ __html: innerData?.section7Desc }}
            />
            {/* <img
              src={featuredImage}
              className="hidden md:block w-full h-[317px] 3xl:h-[587px] 1440:h-[671px] xl:h-[692px] 1024:h-[468px] self-end"
            /> */}
            <GatsbyImage
              image={featuredImage}
              className="hidden md:block w-full h-[317px] 3xl:h-[587px] 1440:h-[671px] xl:h-[692px] 1024:h-[468px] self-end"
              alt="Featured Image"
            />
          </div>
          <div className="px-5 md:hidden">
            <div className="py-9 360:px-[23px] place-self-center">
              <Link to="/contact">
                <div
                  className="
                p-3.5 w-full max-w-[540px] rounded-[11.629px] bg-seekred text-white leading-6 text-_2024 font-farnham-text text-center shadow-[3.489px_5.815px_2.326px_0_rgba(0,0,0,0.45)]
                md:px-12
              "
                >
                  Get Your Digital Marketing Consultation Today
                </div>
              </Link>
            </div>
          </div>
          {/* <img
            src={featuredImage}
            className="sm:hidden w-full aspect-auto max-h-[317px] self-end"
          /> */}
          <GatsbyImage
            image={featuredImage}
            className="sm:hidden w-full aspect-auto max-h-[317px] self-end"
            alt="Featured Image"
          />
        </div>
      </section>
    </Layout>
  );
}
