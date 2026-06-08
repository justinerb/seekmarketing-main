import React, { useEffect, useRef } from "react";
import { Link, Slice } from "gatsby";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

import page_img_smp from "../images/industries_inner_img.jpg";
import smp_logo_white from "../images/SMPIconWhite.png";
import smp_logo_black from "../images/SMPLogoBlack.png";

import page_vid_accountants from "../images/industries_inner_accountants.mp4";
import page_vid_accountants_mob from "../images/industries_inner_accountants_mob.mp4";
import page_vid_dataled from "../images/industries_inner_dataled.mp4";
import page_vid_grid from "../videos/Services-WhiteLabel-Hero.mp4";

import arrow_underline from "../images/arrow_underline.png";
import hand_pointer_white from "../images/hand_pointer_white.gif";

import cExpHand from "../images/ExpHand.png";
import cAdventureUnbound from "../images/AdventuresUnbound.png";
import cAustinWerner from "../images/AustinWerner.png";
import cDorotGarden from "../images/Dorot_Logo_White_RGB.webp";
import cRecontainers from "../images/recontainers.webp";

import { StaticImage } from "gatsby-plugin-image";
import Footer from "../components/Footer";
import SEO from "../components/SEO/SEO";

export const Head = ({ pageContext }) => (
  <SEO
    title={pageContext?.content?.seo?.seoTitle}
    description={pageContext?.content?.seo?.seoMetaDescription}
    keywords={pageContext?.content?.seo?.focusKeywords}
  />
);

const ArrowSvg = ({ ...props }) => {
  return (
    <svg
      width="69"
      height="39"
      viewBox="0 0 69 39"
      fill="inherit"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M54.0607 21.0607C54.6464 20.4749 54.6464 19.5251 54.0607 18.9393L44.5147 9.3934C43.9289 8.80761 42.9792 8.80761 42.3934 9.3934C41.8076 9.97918 41.8076 10.9289 42.3934 11.5147L50.8787 20L42.3934 28.4853C41.8076 29.0711 41.8076 30.0208 42.3934 30.6066C42.9792 31.1924 43.9289 31.1924 44.5147 30.6066L54.0607 21.0607ZM2 19.5H3.5C3.5 10.6634 10.6634 3.5 19.5 3.5V2V0.5C9.00659 0.5 0.5 9.00659 0.5 19.5H2ZM19.5 2V3.5H49.5V2V0.5H19.5V2ZM49.5 2V3.5C58.3366 3.5 65.5 10.6634 65.5 19.5H67H68.5C68.5 9.00659 59.9934 0.5 49.5 0.5V2ZM67 19.5H65.5C65.5 28.3366 58.3366 35.5 49.5 35.5V37V38.5C59.9934 38.5 68.5 29.9934 68.5 19.5H67ZM49.5 37V35.5H19.5V37V38.5H49.5V37ZM19.5 37V35.5C10.6634 35.5 3.5 28.3366 3.5 19.5H2H0.5C0.5 29.9934 9.00659 38.5 19.5 38.5V37ZM17 20V21.5H53V20V18.5H17V20Z" />
    </svg>
  );
};

let content_id_index = 1;

const Content = ({ children, className, style }) => (
  <>
    <section
      // h-[calc(100vh_-82px)px] min-h-[calc(100dvh_-80px)] xl:w-[calc(100vw_-300px)] xl:min-h-screen
      data-section={"section-" + content_id_index++}
      className={`
        section-content scrollable-width-0
        w-full relative place-content-start 4xl:place-content-center overflow-hidden
        py-5 md:py-10
        xl:py-20 
        ${className}
      `.replace(/\r|\n|[\s]{2,}/g, " ")}
      style={style}
    >
      {/* <div className="h-full w-full">
        {children}
      </div> */}
      {children}
    </section>
  </>
);

const ClientCard = ({ className, link, logo, details, name, description }) => {
  return (
    <div
      className={`
      relative w-[320px] h-[450px] p-2 py-[28px] mb-5 rounded-[20px] 1024:mb-20 max-w-[530px] fill-seekblack bg-[#6F7B8A]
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
          {details && (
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

/**
 * @param {object} pageContext
 * @returns {JSXInternal.Element}
 * @constructor
 */
export default function IndustriesInner({ pageContext }) {
  const innerData = pageContext?.content?.industriesInner;
  const section1Image = innerData?.section1Image?.node;

  console.log(innerData);

  const refScroller = useRef(null);
  const swiperCsRef = useRef(null);

  useEffect(() => {
    console.log("mount");
    const target = document.querySelector("body");
    target.classList.add("industry-inner-page");
  }, []);

  useEffect(() => {
    return () => {
      console.log("unmount");
      const target = document.querySelector("body");
      target.classList.remove("industry-inner-page");
    };
  }, []);

  return (
    <div className="flex flex-col lg:flex-row">
      <Slice alias="header" />
      <div
        ref={refScroller}
        id="industry-inner-container"
        className="
          w-screen h-full flex flex-col justify-between bg-transparent
        "
      >
        <div className="scrollable-width-0 grid grid-cols-1 items-center justify-center grid-flow-row min-h-screen overflow-y-visible w-full snap-y snap-mandatory">
          {/* scrollable-width-0 w-full bg-transparent scroll-smooth block relative overflow-y-auto overflow-x-hidden
            snap-y snap-mandatory h-full */}

          {/* < Content className="bg-black !overflow-hidden">
            <div className="block h-full w-full place-content-center">
              <img
                src={page_icon}
                className="place-self-center w-[144px] h-[144px] mb-[100px] 1024:mb-0 md:w-[253px] md:h-[253px]" 
              />
            </div>
          </Content> */}

          <Content className="!py-0 1024:flex 1024:flex-col h-full">
            <div className="flex flex-col justify-start 1024:justify-evenly 1440:flex-row flex-nowrap h-full bg-white">
              <div
                className="
                  space-y-5 
                  1024:space-y-0 1024:py-[70px] 1024:text-center 1024:px-[91px] 
                  1440:flex-1 1440:py-0 1440:text-left 1440:px-[53px] 
                  3xl:px-[70px]
                  xl:place-content-center
                "
              >
                <div
                  className="
                    px-5 pb-4 place-content-end h-[241px] sm:h-[341px]
                    1024:pb-0 1024:place-content-center 1024:h-auto 1024:px-0 1024:!bg-[url('')] 1024:mb-[70px]
                    1440:mb-[61px] 1440:w-[569px] 1440:pt-[107px]
                    3xl:w-full 3xl:mb-[81px]
                    flex flex-col"
                  style={{
                    backgroundImage: `linear-gradient(rgba(19,51,63,0.86), rgba(19,51,63,0.86)), url('${innerData.section1Image.node.sourceUrl}')`,
                    backgroundSize: "cover",
                    backgroundPositionY: `${
                      (section1Image?.height / 844) * 16
                    }%`,
                  }}
                >
                  <h1
                    className="text-_4050 tracking-tighter text-white 1024:text-_5565 1024:tracking-tight 1024:text-black font-farnham-text"
                    dangerouslySetInnerHTML={{
                      __html: innerData.section1Title,
                    }}
                  />
                </div>
                <div
                  className="text-_1826 1024:text-_2131 leading-normal font-poppins 
                    pb-3 px-5 1024:px-0
                    sm:text-_2030
                    1024:inline-block 1024:pb-[75px] xl:w-full
                    1440:w-[546px] 3xl:w-full"
                  dangerouslySetInnerHTML={{ __html: innerData.section1Desc }}
                />
                <div className="w-full text-center 1440:text-left pb-20">
                  <Link
                    to="/contact"
                    className="4xl:block 4xl:w-fit text-[20px] 1024:text-[23px] leading-snug tracking-wide font-farnham-text font-normal 
                    px-[30px] py-[18px] rounded-[20px] text-white border-[3.5px]
                    bg-[#13333F] hover:bg-seekred hover:border-seekred border-[#13333F]
                    mx-[34px] 1024:mx-0
                    shadow-[6px_10px_4px_0_rgba(0,_0,_0,_0.45)] text-center inline-block !no-underline
                    "
                  >
                    Get Your Digital Marketing Consultation Today
                  </Link>
                </div>
              </div>
              <div
                className={`
                  flex flex-col justify-end content-end relative 
                  bg-no-repeat bg-cover h-full bg-[position:center_17.5%]
                  hidden 1024:block
                  1024:py-10 1024:w-full 1024:min-h-[500px]
                  xl:bg-[position:center_-300px] xl:min-h-[350px]
                  1366:bg-[position:center_-350px] 1366:min-h-[600px]
                  1440:h-full 1440:w-[435px] 1440:bg-[position:center_16%] 1440:min-h-[1024px] 
                  3xl:w-[685px] 3xl:min-h-[900px]
                  4xl:bg-cover
                  overflow-hidden
                `}
                style={{
                  backgroundImage: `url(${section1Image.sourceUrl})`,
                  // backgroundPosition: `center ${(section1Image?.height / 1024) * 16}%`
                }}
              >
                {/* bg-black bg-opacity-15 */}
                <img
                  src={smp_logo_white}
                  className="
                    1024:!absolute 1024:bottom-28 xl:relative place-self-center grayscale w-[77px] h-[96px] aspect-[77/96]
                     p-[30px] px-[40px] box-content rounded-full overflow-visible
                  "
                  alt=""
                />
              </div>
            </div>
          </Content>

          <Content className="bg-black relative 3xl:min-h-[1024px]">
            <video
              loop={true}
              playsInline={true}
              muted={true}
              // className="hidden 1024:block 1024:left-4 1024:top-44 1024:scale-150 1440:top-28 1440:scale-125 3xl:left-0 3xl:right-0 3xl:top-0 3xl:scale-[unset] 3xl:object-fill z-0 block !absolute"
              className="hidden 1024:block !absolute top-0 h-full object-cover place-self-center"
              autoPlay={true}
              controls={false}
            >
              <source src={page_vid_accountants} type="video/mp4" />
            </video>
            <video
              loop={true}
              playsInline={true}
              muted={true}
              className="block 1024:hidden top-[340px] w-full -translate-y-1/2 !absolute"
              autoPlay={true}
              controls={false}
            >
              <source src={page_vid_accountants_mob} type="video/mp4" />
            </video>
            <img
              src={smp_logo_white}
              className="
                hidden 
                1024:block 1024:w-[50px] 1024:h-[60px] 1024:aspect-[63/74] 1024:top-[12%] 1024:-ml-[35px] 
                xl:top-[120px] xl:-ml-[28px] xl:w-[50px] xl:h-[60px] 1366:top-[100px]
                1440:w-[43px] 1440:h-[54px] 1440:aspect-[43/54] 1440:top-[125px] 1440:-ml-[30px]
                3xl:top-[125px] 3xl:-ml-[25px]
                place-self-center !absolute
              "
              alt="SMP Logo White"
            />
            <div className="min-h-[100lvh] place-content-center place-items-center text-white z-10 relative 1024:space-y-8 px-5 1024:px-20">
              <h2
                className="tracking-tight font-farnham-text
                mt-[40px] mb-[330px] 1024:mb-0
                text-_3040 1024:text-_5056 
                text-left 1024:text-center
                1024:drop-shadow-[0_4px_4px_#787878] 1024:pb-3
                xl:mt-[200px]
                1440:w-[981px] 3xl:w-[1180px]
                "
                dangerouslySetInnerHTML={{ __html: innerData.section2Title }}
              />
              <div className="mt-20 h-auto mb-20 overflow-visible sm:mt-36 xl:overflow-visible xl:mt-0">
                <div
                  className="
                    font-poppins 
                    text-_1826 justify-end
                    1024:text-_2125 leading-normal 1024:text-center 1024:w-[788px] 1024:pb-20 
                    1440:w-[873px]
                    3xl:w-[1144px]
                  "
                  dangerouslySetInnerHTML={{ __html: innerData.section2Desc }}
                />
              </div>
            </div>
          </Content>

          <Content className="">
            <img
              className="hidden 1024:block !absolute -right-[430px] top-3 bottom-0 opacity-10 3xl:h-[1059px] -z-10"
              src={smp_logo_black}
              alt=""
            />
            <div className="flex flex-col text-black z-10 relative place-self-center place-items-center">
              <div className="px-5 space-y-0 pb-10 1024:pb-20 1024:px-0 1024:space-y-7 1440:space-y-0 1440:pb-2 3xl:space-y-8 place-items-center">
                <h2
                  className="font-farnham-text block
                  w-full text-_3040 pt-[40px] 
                  1024:pt-[64px] 1024:text-_4050 1024:text-center 1024:w-[800px] 
                  1440:pt-0 1440:text-_5056 1440:w-[981px] 1440:tracking-tight 
                  3xl:tracking-normal 3xl:pt-10 3xl:w-[1180px]"
                  dangerouslySetInnerHTML={{ __html: innerData.section3Title }}
                />
                <div
                  className="text-_1826 pt-[40px] 1024:text-_2125 leading-normal font-poppins w-full 1024:pt-0 1024:text-center 1024:w-[861px] 1440:pt-7 1440:w-[935px] 3xl:!m-0 3xl:pt-[31px] 3xl:w-[1101px]"
                  dangerouslySetInnerHTML={{ __html: innerData.section3Desc }}
                />
                <div
                  className="
                  grid grid-cols-1 390:grid-cols-2 gap-x-[8px] gap-y-5 pt-[48px]
                  sm:grid-cols-3 1024:grid-cols-3 1024:grid-rows-2 1024:gap-x-[62px]
                  1440:gap-x-[28px] 1440:gap-y-[19px] 
                  3xl:flex 3xl:flex-row 3xl:gap-x-[36px]
                "
                >
                  {innerData.section3Icons.map((card, i) => (
                    <div
                      key={i}
                      className={`
                        place-content-center
                        1024:p-5 block w-full 390:w-[171px] 1024:w-[271px] h-[335px] bg-black shadow-[6px_5px_4px_0px_rgba(0,0,0,0.25)] 
                        ${
                          Math.abs(i % 2) === 1
                            ? " 1440:mt-0 3xl:mt-[111px]"
                            : ""
                        }
                        ${[1, 4].includes(i) ? "1024:mt-[80px] 1440:mt-0" : ""}
                      `}
                    >
                      <div className="w-full text-center flex justify-center">
                        <img
                          src={card.icon?.node?.sourceUrl}
                          className="size-[230px] 390:max-h-[80px] 390:max-w-[80px] 1024:max-w-[115px] 1024:max-h-[115px] my-[25px] mx-[43px] 1024:m-0 1024:mb-5 place-self-center"
                        />
                        {/* <GatsbyImage
                          alt="Strategic Icon"
                          image={getImage(card?.icon?.node)}
                          objectPosition="top"
                          className="size-[230px] 390:max-h-[80px] 390:max-w-[80px] 1024:max-w-[115px] 1024:max-h-[115px] my-[25px] mx-[43px] 1024:m-0 1024:mb-5 place-self-center"
                        /> */}
                      </div>
                      <div
                        className="text-_1630 leading-tight w-full px-2.5 place-self-center 1024:w-auto 1024:text-_1921 1024:leading-tight xl:text-_1826 3xl:leading-snug font-poppins text-center text-white"
                        dangerouslySetInnerHTML={{ __html: card.description }}
                      />
                    </div>
                  ))}
                  <div
                    className={`3xl:hidden overflow-visible 
                      ${
                        Math.abs(innerData.section3Icons.length % 2) === 0
                          ? " 1024:mt-[80px] 1440:mt-0"
                          : ""
                      }
                      `}
                  >
                    <a
                      href="/contact"
                      className="1024:text-_2434 font-medium font-farnham-text 1024:px-[30px] py-[18px] 1440:rounded-[20px] 
                      text-white bg-seekred hover:bg-seekred/90 text-_2125 w-full 390:w-[167px] h-[335px] 1024:w-[271px] 1024:h-[335px]
                      shadow-[6px_10px_4px_0_rgba(0,_0,_0,_0.45)] relative overflow-hidden text-center flex flex-col justify-center !no-underline"
                    >
                      Request a Discovery Call
                      <img
                        src={hand_pointer_white}
                        className="size-[79px] mt-32 -mr-1 1024:mt-0 1024:size-[122px] !absolute 1024:bottom-5 right-2 1024:right-4 1440:right-4 rotate-[-12.591deg] aspect-[122/122]"
                        alt="Hand Point"
                      />
                    </a>
                  </div>
                </div>
                <div
                  className="text-_1826 pt-[40px] 1024:text-_2125 leading-normal font-poppins w-full 1024:py-20 1440:pb-0 text-center 1024:w-[861px] 1440:w-[935px] 3xl:py-20 3xl:!m-0 3xl:w-[1101px]"
                  dangerouslySetInnerHTML={{
                    __html: innerData.section3Subtext,
                  }}
                />
              </div>
              <div className="hidden pb-10 3xl:block pt-[93px] 3xl:pt-0 1440:pb-20">
                <Link
                  to="/contact"
                  className="text-_2434 font-medium font-farnham-text px-[30px] py-[18px] rounded-[20px] w-[546px]
                  text-white bg-seekred hover:bg-seekred/90
                  shadow-[6px_10px_4px_0_rgba(0,_0,_0,_0.45)] text-center
                  3xl:w-[546px] inline-block !no-underline"
                >
                  Request a Discovery Call
                </Link>
              </div>
            </div>
          </Content>

          <Content className="bg-black place-items-start">
            <video
              loop={true}
              playsInline={true}
              muted={true}
              className="w-full opacity-80 object-cover h-[230px] top-0 1024:top-[unset] 1024:h-auto 1024:bottom-0 1024:left-0 right-0 z-0 block !absolute"
              autoPlay={true}
              controls={false}
            >
              <source src={page_vid_dataled} type="video/mp4" />
            </video>
            <div className="px-5 1024:px-0 flex flex-col 3xl:flex-row text-white z-10 w-full h-full relative items-start 1440:px-[70px] 3xl:px-[89px] 3xl:pl-[108px] gap-x-[101px]">
              <div className="1024:w-full 1024:px-[53px] 1440:px-0 1440:text-center 3xl:text-left 3xl:w-[418px] space-y-14">
                <h2
                  className="text-_3040 py-[13px] 1024:text-_4050 1440:text-_5056 font-farnham-text tracking-tight drop-shadow-[0_4px_4px_#787878]"
                  dangerouslySetInnerHTML={{ __html: innerData.section4Title }}
                />
                <Link
                  to="/contact"
                  className="text-center hidden text-_2434 font-medium font-farnham-text px-[30px] py-[18px] rounded-[20px] w-full
                  text-white bg-seekred hover:bg-seekred/90
                  shadow-[6px_10px_4px_0_rgba(0,_0,_0,_0.45)]
                  3xl:block !no-underline"
                >
                  Request a Discovery Call
                </Link>
              </div>
              <div className="1024:flex-1 w-full text-center pt-[120px] sm:pt-[140px] 1024:pt-0 1024:px-[53px] 1024:mt-[38px] 1024:pb-10 1024:space-y-14 1440:px-0">
                <div
                  className="text-_1826 1024:text-_2131 text-left leading-[35px] text-white font-poppins w-full 3xl:w-[880px]"
                  dangerouslySetInnerHTML={{ __html: innerData.section4Desc }}
                />
                <Link
                  to="/contact"
                  className="text-center text-_2024 1024:text-_2434 font-medium font-farnham-text px-[30px] 
                  py-[8.5px] 1024:py-[18px] rounded-[10px] my-[22px]
                  text-white bg-seekred hover:bg-seekred/90
                  shadow-[6px_10px_4px_0_rgba(0,_0,_0,_0.45)]
                  3xl:hidden w-[282px] 1024:w-[375px] 1024:rounded-[20px]
                  inline-block !no-underline"
                >
                  Request a Discovery Call
                </Link>
              </div>
            </div>
          </Content>

          <Content className="place-items-start relative bg-gradient-to-b from-white to-gray-50">
            <div className="hidden 1024:block -z-10 !absolute top-0 left-0 right-0 bottom-0 overflow-hidden">
              <img
                className="3xl:w-[1250px] 3xl:h-[1652px] 3xl:-mt-28 opacity-10 -z-10 place-self-center"
                src={smp_logo_black}
                alt="SMP Logo Black"
              />
            </div>
            <div className="z-10 space-y-0 1024:space-y-5 h-full 4xl:h-auto w-full 1024:pt-10 1024:pb-10 1440:pt-0 3xl:pt-[30px]">
              <h2
                className="text-_3040 text-left p-5 pb-0 1024:p-0 1024:text-_4050 1024:w-[800px] 1440:text-_5056 font-farnham-text 1024:text-center 1440:w-[750px] 1024:place-self-center 3xl:w-full"
                dangerouslySetInnerHTML={{ __html: innerData.section5Title }}
              />
              <div
                className="text-_1826 1024:text-_2125 leading-normal font-poppins text-left p-5 pb-8 1024:p-0 1024:text-center 1024:mx-auto 1024:w-[922px] 1440:w-auto 1440:px-14 1440:pb-7 3xl:px-16 3xl:pb-3"
                dangerouslySetInnerHTML={{ __html: innerData.section5Desc }}
              />
              {/* Mobile */}
              <div className="block relative overflow-hidden pb-5 pl-5 1024:hidden">
                <Swiper
                  slidesPerView={1.38}
                  initialSlide={0}
                  loop={true}
                  centeredSlides={false}
                  direction="horizontal"
                  className="flex flex-row flex-nowrap w-full"
                  modules={[Pagination]}
                  pagination={{
                    el: ".approachPagination",
                    bulletClass: "approachSlidePagination",
                    bulletActiveClass: "approachSlidePaginationActive",
                    clickable: true,
                    type: "bullets",
                  }}
                  breakpoints={{
                    320: {
                      slidesPerView: 1.1,
                    },
                    360: {
                      slidesPerView: 1.26,
                    },
                    768: {
                      slidesPerView: 2.38,
                    },
                  }}
                >
                  {innerData.section5Cards.map((card, i) => (
                    <SwiperSlide key={`slider-slide-${i}`}>
                      <div className="w-[255px] h-[367px] shadow-[6px_6px_4px_0_rgba(0,0,0,0.25)] rounded-[20px] mb-2">
                        <div
                          className={`h-[64px] w-full flex flex-col justify-center px-5 rounded-t-[20px] ${
                            Math.abs(i % 2) === 1
                              ? "bg-seekred text-black"
                              : "bg-black text-seekred"
                          }`}
                        >
                          <h3 className="text-_1626 leading-normal place-content-center font-poppins font-bold text-center">
                            {card.title}
                          </h3>
                        </div>
                        <div className="flex flex-col justify-between h-[303px] relative bg-seekdirtywhite rounded-b-[20px]">
                          <div
                            className="text-_1626 leading-snug 1024:p-5 p-3 pb-1"
                            dangerouslySetInnerHTML={{
                              __html: card.description,
                            }}
                          />
                          <a
                            href={card.url}
                            className="text-seekred font-farnham-text text-center text-_1626 inline-block pb-[33px] !no-underline"
                            target="_self"
                          >
                            Learn More
                            <div className="w-full text-center -mt-[10px] pl-[8px]">
                              <img
                                src={arrow_underline}
                                className="relative place-self-center mx-auto w-[90px] select-none"
                                alt="Arrow"
                              />
                            </div>
                          </a>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className="approachPagination pagination gap-x-2 flex w-full min-h-[15px] mt-5 justify-center"></div>
              </div>

              {/* Tablet and Desktop */}
              <div
                className="
                  hidden 1024:overflow-x-hidden 1024:flex 1024:flex-row 1024:flex-wrap 1024:place-content-center 1024:py-5 
                  1024:gap-[27px] 1024:gap-x-[22px] 
                  1440:pb-14 1440:pt-0 1440:gap-x-[38px] 1440:gap-y-[37px]
                  3xl:flex 3xl:flex-row 3xl:gap-y-[27px] 3xl:pb-[40px] 3xl:px-10
                "
              >
                {innerData.section5Cards.map((card, i) => (
                  <div
                    key={`content6-card-${i}`}
                    className="
                      overflow-hidden
                      bg-white rounded-[20px] shadow-[6px_7px_14px_0_rgba(52,58,64,0.46)]
                      w-full
                      1024:w-[293px]
                      3xl:w-[360px]
                    "
                  >
                    <h3
                      className={`
                        text-_2131 w-full h-[85px] place-content-center font-poppins font-bold text-center
                        px-5 rounded-t-[20px] 3xl:h-[71px]
                        ${
                          Math.abs(i % 2) === 1
                            ? "bg-seekred text-black"
                            : "bg-black text-seekred"
                        }
                      `}
                    >
                      {card.title}
                    </h3>
                    <div
                      className="
                        flex flex-col justify-between h-full mb-5 relative text-center overflow-hidden 
                        1024:h-[450px] 1440:h-[450px] 3xl:h-[320px]
                      "
                    >
                      <div
                        className="text-_2131 text-left tracking-tight 1440:leading-normal 3xl:leading-snug 1024:px-[11px] 1440:px-5 3xl:px-[16px] pt-[20px]"
                        dangerouslySetInnerHTML={{ __html: card.description }}
                      />
                      <a
                        href={card.url}
                        className="text-seekred font-farnham-text text-_2125 inline-block pb-5 !no-underline"
                        target="_self"
                      >
                        Learn More
                        <img
                          src={arrow_underline}
                          className="place-self-center ml-5 -mt-[10px] select-none"
                          alt="Arrow"
                        />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Content>

          <Content className="place-content-start 4xl:place-content-center md:min-h-[500px]">
            <div className="flex flex-col justify-start h-full 4xl:h-auto p-5 1024:p-0 1440:pt-0">
              <div className="flex flex-col 3xl:flex-row z-10 relative items-start 1024:px-[48px] 1440:px-[70px] gap-x-[101px] place-self-start">
                <div className="flex 1440:flex-row 1440:items-center 1024:pb-9 1440:pb-0 1440:gap-x-[46px] 1440:w-full 3xl:space-y-12 3xl:flex-col 3xl:items-start 3xl:w-[418px] 3xl:gap-x-0">
                  <h2
                    className="text-_3040 1024:text-_4050 1440:text-_5056 tracking-tight font-farnham-text text-seekred xl:mt-0 1440:w-[473px] 3xl:w-full"
                    dangerouslySetInnerHTML={{
                      __html: innerData.section6Title,
                    }}
                  />
                  <Link
                    to="/contact"
                    className="text-_2434 font-medium font-farnham-text px-[30px] py-[18px] rounded-[20px] h-[76px]
                    hidden
                    1440:block
                    1440:w-[418px] 1440:ml-auto 3xl:ml-0 3xl:w-full
                    text-white bg-black hover:bg-seekred
                    shadow-[6px_10px_4px_0_rgba(0,_0,_0,_0.45)]
                    text-center !no-underline
                    "
                  >
                    Request a Discovery Call
                  </Link>
                </div>
                <div className="flex-1 1440:py-[33px] 3xl:pt-0">
                  <div
                    className="text-_1826 pt-[37px] 1024:pt-0 1024:text-_2131 3xl:leading-relaxed leading-[35px] text-black font-poppins"
                    dangerouslySetInnerHTML={{ __html: innerData.section6Desc }}
                  />
                  <div className="text-center mb-10 1024:mb-0 xl:text-left w-full">
                    <Link
                      to="/contact"
                      className="text-_2024 1024:text-_2434 font-medium font-farnham-text px-[30px] 1024:py-[18px] 1024:rounded-[20px] 1024:h-[76px]
                      w-[282px] py-[8.5px] rounded-[10px] mt-[40px]
                      1024:inline-block 1024:mt-[50px] 1024:w-[418px] 1440:hidden
                      text-white bg-black hover:bg-seekred
                      shadow-[6px_10px_4px_0_rgba(0,_0,_0,_0.45)]
                      inline-block text-center !no-underline"
                    >
                      Request a Discovery Call
                    </Link>
                  </div>
                </div>
              </div>
              <div className="w-full flex-1 hidden 1024:block 3xl:px-[65px] 4xl:pb-20">
                <h2
                  className="
                  tracking-normal font-farnham-text text-seekred 
                  1440:text-_5056 1440:text-center 
                  1024:text-_4050 1024:text-left 1024:px-[48px] 1024:pt-[100px] 1024:pb-[40px] 1440:px-0 1440:pt-5 3xl:pt-[70px]
                "
                >
                  Some of the Brands We've Worked With
                </h2>
                <div
                  className="
                  industry-inner-cs-logos
                  flex flex-row flex-wrap gap-x-[40px] justify-center
                  1024:gap-y-[35px]
                  xl:gap-y-[53px]
                  1440:px-[47px]
                  3xl:px-0
                "
                >
                  {/* 1440:px-[90px] 1440:pt-[34px] 1440:pb-[20px] 1024:pb-[61px] 1024:px-[50px] */}
                  <StaticImage
                    src="../images/logo_bw_recontainers-direct.png"
                    alt="Recontainers Direct"
                  />
                  <StaticImage
                    src="../images/logo_bw_austin-werner.png"
                    alt="Austin Werner"
                  />
                  <StaticImage
                    src="../images/logo_bw_intellichief.png"
                    alt="Intellicheif"
                  />
                  <StaticImage
                    src="../images/logo_bw_receeve.png"
                    alt="Receeve"
                  />
                  <StaticImage src="../images/logo_bw_beast.png" alt="Beast" />
                  <StaticImage
                    src="../images/logo_bw_biblica.png"
                    alt="Biblica"
                  />
                  <StaticImage
                    src="../images/logo_bw_eu-tech-recruit.png"
                    alt="EU Tech Recruit"
                  />
                  <StaticImage src="../images/logo_bw_bps.png" alt="BPS" />

                  <StaticImage
                    src="../images/logo_bw_kinsellatax.png"
                    alt="Kinsellatax"
                  />
                  <StaticImage
                    src="../images/logo_bw_multiquip.png"
                    alt="Multiquip"
                  />
                  <StaticImage src="../images/logo_bw_hr-show.png" alt="HR" />
                  <StaticImage
                    src="../images/logo_bw_howardstott.png"
                    alt="Howard Stott"
                  />
                  <StaticImage
                    src="../images/logo_bw_exphand.png"
                    alt="Exphand"
                  />
                  <StaticImage
                    src="../images/logo_bw_martin-tyres.png"
                    alt="Martin Tyres"
                  />
                  <StaticImage
                    src="../images/logo_bw_pocket-creatives.png"
                    alt="Pocket Creatives"
                  />
                  <StaticImage src="../images/logo_bw_gerda.png" alt="Gerda" />

                  <StaticImage
                    src="../images/logo_bw_boating-in-dc.png"
                    alt="Boating in DC"
                  />
                  <StaticImage
                    src="../images/logo_bw_blue-spring.png"
                    alt="Blue Spring"
                  />
                  <StaticImage
                    src="../images/logo_bw_hoover-dam.png"
                    alt="Hoover Dam"
                  />
                  <StaticImage
                    src="../images/logo_bw_big-sur-lodge.png"
                    alt="Big Sur Lodge"
                  />
                  <StaticImage
                    src="../images/logo_bw_flamingo-adv.png"
                    alt="Flamingo Adventure"
                  />
                  <StaticImage
                    src="../images/logo_bw_doho-cafe.png"
                    alt="Doho Cafe"
                  />
                  <StaticImage
                    src="../images/logo_bw_adv-unbound.png"
                    alt="Adventure Unbound"
                  />
                  <StaticImage
                    src="../images/logo_bw_bear-mountain-inn.png"
                    alt="Bear Mountain Inn"
                  />

                  <StaticImage
                    src="../images/logo_bw_wonder-juice.png"
                    alt="Wonder Juice"
                  />
                  <StaticImage
                    src="../images/logo_bw_mighty-sesame.png"
                    alt="Mighty Sesame"
                  />
                  <StaticImage
                    src="../images/logo_bw_absolutely-gluten-free.png"
                    alt="Absolutely Gluten-Free"
                  />
                  <StaticImage
                    src="../images/logo_bw_dorot-gardens.png"
                    alt="Dorot Gardens"
                  />
                  <StaticImage
                    src="../images/logo_bw_surreal.png"
                    alt="Surreal"
                  />
                  <StaticImage
                    src="../images/logo_bw_flesh-buns.png"
                    alt="Flesh Buns"
                  />
                  <StaticImage
                    src="../images/logo_bw_eu-tech-recruit.png"
                    alt="Tech Recruit"
                  />
                  <StaticImage
                    src="../images/logo_bw_urbnliving.png"
                    alt="Urbnliving"
                  />
                </div>
                <div className="1024:block 1440:hidden 1024:pt-20">
                  <img
                    src={smp_logo_black}
                    className="w-[60px] h-[75px] aspect-[4/5] place-self-center"
                    alt="SMP Logo Black"
                  />
                </div>
              </div>
            </div>
          </Content>

          {/* Mobile: Some of the Brands We've Worked With */}

          <Content className="block 1024:hidden place-content-start overflow-y-auto">
            <div className="flex flex-col flex-nowrap justify-center w-full p-5">
              <h2
                className="
                tracking-wide font-farnham-text text-_3040 text-seekred text-left
              "
              >
                Some of the Brands We've Worked With
              </h2>
              <div className="industry-inner-cs-logos w-full mt-[47px] flex flex-row flex-wrap justify-center gap-x-[28px] gap-y-[31px] pb-[100px]">
                <StaticImage
                  src="../images/logo_bw_recontainers-direct.png"
                  alt="Recontainers Direct"
                />
                <StaticImage
                  src="../images/logo_bw_austin-werner.png"
                  alt="Austin Werner"
                />
                <StaticImage
                  src="../images/logo_bw_intellichief.png"
                  alt="Intellichief"
                />
                <StaticImage
                  src="../images/logo_bw_receeve.png"
                  alt="Receeve"
                />
                <StaticImage src="../images/logo_bw_beast.png" alt="Beast" />
                <StaticImage
                  src="../images/logo_bw_biblica.png"
                  alt="Biblica"
                />
                <StaticImage
                  src="../images/logo_bw_eu-tech-recruit.png"
                  alt="EU Tech Recruit"
                />
                <StaticImage src="../images/logo_bw_bps.png" alt="BPS" />

                <StaticImage
                  src="../images/logo_bw_kinsellatax.png"
                  alt="Kinsellatax"
                />
                <StaticImage
                  src="../images/logo_bw_multiquip.png"
                  alt="Multiquip"
                />
                <StaticImage src="../images/logo_bw_hr-show.png" alt="HR" />
                <StaticImage
                  src="../images/logo_bw_howardstott.png"
                  alt="Howard Stott"
                />
                <StaticImage
                  src="../images/logo_bw_exphand.png"
                  alt="Exphand"
                />
                <StaticImage
                  src="../images/logo_bw_martin-tyres.png"
                  alt="Martin Tyres"
                />
                <StaticImage
                  src="../images/logo_bw_pocket-creatives.png"
                  alt="Pocket Creatives"
                />
                <StaticImage src="../images/logo_bw_gerda.png" alt="Gerda" />

                <StaticImage
                  src="../images/logo_bw_boating-in-dc.png"
                  alt="Boating in DC"
                />
                <StaticImage
                  src="../images/logo_bw_blue-spring.png"
                  alt="Blue Spring"
                />
                <StaticImage
                  src="../images/logo_bw_hoover-dam.png"
                  alt="Hoover Dam"
                />
                <StaticImage
                  src="../images/logo_bw_big-sur-lodge.png"
                  alt="Big Sur Lodge"
                />
                <StaticImage
                  src="../images/logo_bw_flamingo-adv.png"
                  alt="Flamingo Adventure"
                />
                <StaticImage
                  src="../images/logo_bw_doho-cafe.png"
                  alt="Doho Cafe"
                />
                <StaticImage
                  src="../images/logo_bw_adv-unbound.png"
                  alt="Adventure Unbound"
                />
                <StaticImage
                  src="../images/logo_bw_bear-mountain-inn.png"
                  alt="Bear Mountain-Inn"
                />

                <StaticImage
                  src="../images/logo_bw_wonder-juice.png"
                  alt="Wonder Juice"
                />
                <StaticImage
                  src="../images/logo_bw_mighty-sesame.png"
                  alt="Mighty Sesame"
                />
                <StaticImage
                  src="../images/logo_bw_absolutely-gluten-free.png"
                  alt="Absolutely Gluten-Free"
                />
                <StaticImage
                  src="../images/logo_bw_dorot-gardens.png"
                  alt="Dorot Gardens"
                />
                <StaticImage
                  src="../images/logo_bw_surreal.png"
                  alt="Surreal"
                />
                <StaticImage
                  src="../images/logo_bw_flesh-buns.png"
                  alt="Flesh and Buns"
                />
                <StaticImage
                  src="../images/logo_bw_eu-tech-recruit.png"
                  alt="EU Tech Recruit"
                />
                <StaticImage
                  src="../images/logo_bw_urbnliving.png"
                  alt="Urbnliving"
                />
              </div>
            </div>
          </Content>

          {/* -- END: Mobile -- */}

          <Content className="bg-black relative overflow-hidden place-content-start">
            <video
              loop={true}
              playsInline={true}
              muted={true}
              className="w-full bottom-0 left-0 right-0 z-0 object-cover block !absolute"
              autoPlay={true}
              controls={false}
            >
              <source src={page_vid_grid} type="video/mp4" />
            </video>
            <div className="p-5 z-10 relative place-items-center place-self-center 1440:w-[920px] 3xl:w-[1305px] 3xl:px-0 h-full 1024:px-[48px] 1024:py-20 1440:pt-[100px] 3xl:pt-[60px]">
              <img
                src={smp_logo_white}
                className="hidden 1024:block w-[75px] h-[94px] aspect-[75/94] mb-[53px] 1440:hidden 3xl:block"
                alt="SMP Logo White"
              />
              <h2
                className="text-_3040 1024:text-_4050 1440:text-_5056 3xl:tracking-normal 1440:tracking-tight text-left 1024:text-center font-farnham-text text-white mb-[22px] 1024:mb-[70px]"
                dangerouslySetInnerHTML={{ __html: innerData.section7Title }}
              />
              <div
                className="text-_1626 1024:text-_2131 leading-snug 1024:leading-[35px] text-white font-poppins text-left 1024:text-center mb-[44px] 1024:mb-[70px]"
                dangerouslySetInnerHTML={{ __html: innerData.section7Desc }}
              />
              <div className="w-full text-center p-2">
                <Link
                  to="/contact"
                  className="text-_2024 1024:text-_2434 font-medium px-[30px] py-[18px] rounded-[20px]
                  text-white bg-seekred hover:bg-seekred/90 mx-auto shadow-[6px_10px_4px_0_rgba(0,_0,_0,_0.45)] 1024:shadow-none
                  inline-block !no-underline"
                >
                  <span className="hidden 1024:inline-block font-farnham-text">
                    Get Your Digital Marketing Consultation Today
                  </span>
                  <span className="block 1024:hidden font-farnham-text">
                    Book a Free Consultation
                  </span>
                </Link>
              </div>
            </div>
          </Content>

          <Content className="place-content-start py-5 1024:p-0 1024:pb-0">
            <h2
              className="
                text-_3040 px-5 font-farnham-text text-black mb-[15px] tracking-normal
                1024:px-0 1024:text-_4050 1024:text-center 1024:mb-[42px] 1024:mt-[60px] xl:mt-0
                1440:text-_5056 3xl:mb-[30px]"
              dangerouslySetInnerHTML={{
                __html: innerData.section8Title || "Case Study Snapshots",
              }}
            />
            <div
              className="
                text-_1626 px-5 text-black font-poppins pb-[25px] 
                1024:px-0 1024:text-_2131 1024:leading-[35px] 1024:pb-0 1024:mb-[100px] 1024:text-center 1024:w-[917px] 1024:place-self-center
                1440:place-self-center 1440:w-[954px] 1440:mb-7 xl:mb-10
                3xl:w-[1305px] 3xl:mb-[61px]"
              dangerouslySetInnerHTML={{
                __html:
                  innerData.section8Desc ||
                  "Working closely with clients, we define goals, set KPIs, and deliver strategies that scale. These snapshots show how effective digital marketing for accountants can drive measurable results.",
              }}
            />

            {/* Slider */}
            <div className="relative w-full overflow-visible 1024:pb-0 xl:pb-0 1440:pb-0">
              <Swiper
                ref={swiperCsRef}
                effect="coverflow"
                grabCursor={true}
                modules={[EffectCoverflow, Navigation, Pagination]}
                centeredSlides={true}
                loop={false}
                watchSlidesProgress={true}
                navigation={{
                  nextEl: ".swiper-button-next-custom",
                  prevEl: ".swiper-button-prev-custom",
                }}
                pagination={{
                  el: ".case-study-pagination",
                  bulletClass: "case-study-pagination-bullet",
                  bulletActiveClass: "case-study-pagination-bulletActive",
                  clickable: true,
                  type: "bullets",
                }}
                className="w-[375px] px-[10px] sm:w-full sm:mt-20 1024:w-screen 1024:max-w-screen-1024 1024:px-5 xl:mt-5 1440:w-full 1440:max-w-full 3xl:max-w-full 3xl:px-0 overflow-visible"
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
                      stretch: 101,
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
                    slidesPerView: 0.98,
                    initialSlide: 0,
                    navigation: {
                      enabled: false,
                    },
                    coverflowEffect: false,
                  },
                }}
              >
                <SwiperSlide className="max-w-[530px] px-1">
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
                <SwiperSlide className="max-w-[530px] px-1">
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
                <SwiperSlide className="max-w-[530px] px-1">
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
                <SwiperSlide className="max-w-[530px] px-1">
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
                <SwiperSlide className="max-w-[530px] px-1">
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
              <div className="case-study-pagination pagination flex gap-x-1 mt-0 md:mt-5 justify-center 1024:hidden"></div>
              <div className="hidden 1024:block 1024:pb-[80px] xl:pb-0 w-full text-center 1440:hidden">
                <Link
                  to="/contact"
                  className="text-center text-_2434 font-medium font-farnham-text px-[30px] py-[18px] rounded-[20px]
                  text-white bg-seekred hover:bg-seekred/90 mx-auto
                  shadow-[6px_10px_4px_0_rgba(0,_0,_0,_0.45)] mb-20 !no-underline"
                >
                  Get Your Digital Marketing Consultation Today
                </Link>
              </div>
            </div>
          </Content>

          <Content className="place-content-start faq bg-gradient-to-b from-gray-50 to-white xl:!py-10 1024:pb-0 sm:my-10 xl:!pb-0 !mb-0">
            <div className="flex p-5 3xl:flex-row flex-col 1024:p-0 3xl:py-0 3xl:pb-[62px]">
              <div className="hidden 1024:block flex-none 1440:w-[568px] 3xl:ml-[53px] 3xl:mr-[53px] 1440:px-0 1440:hidden 3xl:block 1024:order-2 3xl:order-1 1024:mx-0 1024:px-[52px]">
                <img
                  src={page_img_smp}
                  className="3xl:h-[953px] w-full rounded-[20px] object-cover 1024:h-[278px] 1024:mt-[52px]"
                  alt="SMP Page"
                />
              </div>
              <div className="3xl:pr-[79px] 3xl:pl-0 1440:px-[123px] flex-1 place-content-start 1024:order-1 3xl:order-2 3xl:pt-[120px] 3xl:pb-[63px]">
                <h3
                  className="
                  text-_3545 1024:text-_3646 font-farnham-text tracking-tight mb-9 text-center 
                  1024:text-left 1024:mt-[62px] 1024:pl-[75px] xl:mt-0 1440:px-[27px] 3xl:my-0 3xl:mb-10
                "
                >
                  Frequently Asked Questions
                </h3>
                <div className="space-y-2 block 1024:px-[52px] 1440:px-0 ">
                  {Array.from(innerData.faq).map((faq, index) => (
                    <details
                      key={`faq-${index}`}
                      className="industries_accordion font-poppins w-full shadow-[5px_5px_5px_0px_rgba(128,128,128,0.4)]"
                      name="smp-industries-accordion"
                      open={index === 0}
                    >
                      <summary className="text-_1626 1024:text-_1826 leading-normal font-semibold">
                        {faq.question}
                      </summary>
                      <div
                        className="text-_1826 1024:text-_1826 leading-normal 1440:mr-14 3xl:mr-20"
                        dangerouslySetInnerHTML={{ __html: faq.answer }}
                      />
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </Content>
          <div className="mt-10 !no-underline">
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}
