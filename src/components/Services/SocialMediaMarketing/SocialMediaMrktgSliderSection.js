import React, { useEffect, useRef } from "react";
import slInstagram from "../../../images/slider-instagram.webp";
import slX from "../../../images/slider-x.webp";
import slFacebook from "../../../images/slider-facebook.webp";
import slTiktok from "../../../images/slider-tiktok.webp";
import slLinkedIn from "../../../images/slider-linkedin.webp";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { Link } from "gatsby";

const SocialMediaMrktgSliderSection = () => {
  const swiperRef = useRef(null);

  const slides = [
    {
      id: 1,
      title: "LinkedIn Marketing",
      description:
        "For B2B enterprises and professional services, LinkedIn is the go-to platform.<br/><br/>" +
        "Our LinkedIn marketing approach includes<br/><br/>" +
        "&#10687;&nbsp; Optimising your company profile<br/>" +
        "&#10687;&nbsp; Crafting thought leadership content<br/>" +
        "&#10687;&nbsp; Executing precise ad campaigns that reach decision-makers and industry influencers.<br/><br/>" +
        "We specialise in keyword optimisation, video marketing, and influencer partnerships to position your " +
        "brand as a market leader.<br/><br/>Our data-driven strategies ensure your LinkedIn presence generates " +
        "meaningful connections and drives business growth.",
      image: slLinkedIn,
      imageBg: "#0A66C2",
    },
    {
      id: 2,
      title: "TikTok Marketing",
      description:
        "TikTok is the fastest-growing platform for reaching younger, highly engaged audiences through creative," +
        " short-form video content.<br/><br/>Our TikTok marketing services focus on<br/><br/>" +
        "&#10687;&nbsp; Developing unique strategies<br/>" +
        "&#10687;&nbsp; Producing authentic content that highlights your brand’s personality and values.<br/><br/>" +
        "We leverage TikTok’s trends and algorithm to maximise visibility and engagement, helping your " +
        "business connect with new audiences in a fresh, impactful way.",
      image: slTiktok,
      imageBg: "#000",
    },
    {
      id: 3,
      title: "Facebook Marketing",
      description:
        "Facebook remains a powerhouse for reaching broad and diverse audiences.<br/><br/>" +
        "Our Facebook marketing services focus on:<br/><br/>" +
        "&#10687;&nbsp; Creating engaging content<br/>" +
        "&#10687;&nbsp; Managing your page<br/>" +
        "&#10687;&nbsp; Running targeted ad campaigns that drive qualified leads and conversions.<br/><br/>" +
        "We leverage Facebook’s advanced targeting tools to connect your brand with the right demographics," +
        "interests, and behaviours.<br/><br/>" +
        "Additionally, we build vibrant online communities through active engagement and timely responses, helping" +
        " to foster loyalty and brand advocacy.",
      image: slFacebook,
      imageBg: "#1977F3",
    },
    {
      id: 4,
      title: "X (formerly Twitter Marketing)",
      description:
        "Twitter or X is ideal for real-time engagement and building brand voice.<br/><br/>" +
        "Our X/Twitter marketing services focus on<br/><br/>" +
        "&#10687;&nbsp; Creating compelling<br/>" +
        "&#10687;&nbsp; Timely content<br>" +
        "&#10687;&nbsp; Managing influencer collaborations to amplify your reach.<br/><br/>" +
        "We use targeted campaigns to engage relevant audiences, monitor" +
        " conversations, and respond quickly to trends and customer feedback.<br/><br/>This dynamic approach helps" +
        " your brand stay visible, relevant, and connected with your community.",
      image: slX,
      imageBg: "#000000",
    },
    {
      id: 5,
      title: "Instagram Marketing",
      description:
        "Instagram excels at visual storytelling and connecting with audiences on a personal level. We create" +
        " stunning, brand-aligned content that resonates with your followers and encouragesinteraction. <br/><br/>" +
        "Our Instagram marketing includes<br/><br/>" +
        "&#10687;&nbsp; Managing posts, Stories and Reels<br/>" +
        "&#10687;&nbsp; Maintaining influencer collaborations to boost engagement and brand awareness.<br/><br/>" +
        "By analysing audience insights and platform trends, we continuously refine your Instagram strategy to" +
        " maximise reach and conversion.",
      image: slInstagram,
      imageBg: "#BA06EC",
    },
  ];

  useEffect(() => {
    // Start with the second slide (index 1) in the center
    // if (swiperRef.current && swiperRef.current.swiper) {
    //   swiperRef.current.swiper.slideTo(1, 0);
    // }
  }, []);

  return (
    <section className="bg-seeklightergrey">
      <div className="mx-auto px-12 py-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 3xl:py-20 3xl:pb-10 4xl:px-0">
        {/* Header */}
        <div className="text-center lg:px-10">
          <div className="flex flex-col text-center text-_1626 gap-y-8 items-center justify-center">
            <h2 id="view-our-case-studies" className="text-_3646 font-farnham-text text-seekblue">
              Social Media Marketing Services by Platform
            </h2>
            <p className="text-_1626 font-poppins text-left xl:text-center">
              At Seek Marketing Partners, we understand that each social media
              platform serves a unique purpose and audience. That’s why we
              tailor our social media marketing services specifically for
              Facebook, LinkedIn, Twitter, Instagram, and TikTok to maximise
              your brand’s impact and business results.
            </p>
          </div>
        </div>
      </div>
      <div className="relative">
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination]}
          initialSlide={0}
          loop={true}
          centeredSlides={false}
          watchSlidesProgress={true}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: -100,
              centeredSlides: true,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: -100,
              centeredSlides: true,
            },
            1024: {
              slidesPerView: 2,
              spaceBetween: -130,
              centeredSlides: true,
            },
            1440: {
              slidesPerView: 4,
              spaceBetween: -200,
              centeredSlides: false,
            },
            1920: {
              slidesPerView: 5,
              spaceBetween: -200,
              centeredSlides: false,
            },
          }}
          className="pb-20 lg:pb-16 max-w-[1000px] xl:w-[940px] 1440:max-w-[1000px] 3xl:max-w-screen-2xl  4xl:w-[1400px] px-6"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={slide.id || idx}>
              {({ isActive }) => (
                <div
                  className={`w-full lg:w-[615px] xl:w-[540px] mx-auto overflow-hidden shadow-2xl transition-all duration-500 transform rounded-lg
                      ${
                        isActive
                          ? // Active slide gets highest z-index (z-50)
                            "scale-100 bg-gray-900 text-white"
                          : // Inactive slides get decreasing z-index based on their position
                            "scale-75 bg-white text-gray-800"
                      }
                    `}
                  style={{
                    position: "relative",
                    zIndex: isActive ? 60 : 40 - idx,
                  }}
                >
                  {/* Image Section */}
                  <div
                    className="w-full overflow-hidden h-[250px] lg:h-[300px]"
                    style={{
                      backgroundColor: slide.imageBg,
                    }}
                  >
                    <div
                      className="mx-auto w-[90%] h-full"
                      style={{
                        backgroundImage: `url(${slide.image})`,
                        backgroundSize: "contain",
                        backgroundPosition: "center center",
                        backgroundRepeat: "no-repeat",
                      }}
                    ></div>
                  </div>
                  {/* Content Section */}
                  <div className="p-6 h-[400px] 1024:h-[600px] lg:h-[560px] flex flex-col">
                    <h3 className="mb-6 leading-tight text-_3646 font-bold text-center">
                      {slide.title}
                    </h3>
                    <div
                      className="text-_1626 flex-1 overflow-y-auto"
                      dangerouslySetInnerHTML={{ __html: slide.description }}
                    ></div>
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
          <SwiperSlide key={6}>
            {({ isActive }) => (
              <Link to="#">
                <div
                  className={`w-full 1024:w-[615px] xl:w-[540px] mx-auto overflow-hidden shadow-2xl transition-all duration-500 transform rounded-lg ease-in-out hover:scale-95 cursor-pointer
                      ${
                        isActive
                          ? // Active slide gets highest z-index (z-50)
                            "scale-100 bg-seekred  text-white"
                          : // Inactive slides get decreasing z-index based on their position
                            "scale-75 bg-gray-900 text-white"
                      }
                    `}
                  style={{
                    position: "relative",
                    zIndex: isActive ? 60 : 40 - (slides.length + 1),
                  }}
                >
                  <div className="p-6 h-[650px] 1024:h-[850px] lg:h-[850px] flex flex-col justify-center items-center">
                    <h3 className="mb-6 leading-tight text-2xl lg:text-3xl font-bold text-center">
                      Explore our Social Media Marketing Service
                    </h3>
                  </div>
                </div>
              </Link>
            )}
          </SwiperSlide>
        </Swiper>
        <div className="flex flex-row items-center justify-center space-x-4 py-10">
          <button className="swiper-button-prev-custom w-12 h-12 flex items-center justify-end transition-colors duration-200 group">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 30 30"
            >
              <path
                id="Polygon_2"
                data-name="Polygon 2"
                d="M15,0,30,30H0Z"
                transform="translate(0 30) rotate(-90)"
                fill="#6f7b8a"
              />
            </svg>
          </button>

          <div className="flex-none md:px-28">
            <Link to="/digital-marketing-case-studies/">
              <button className="font-farnham-text mx-auto text-white bg-seekred py-4 px-6 lg:px-20 block rounded-2xl shadow-[5px_5px_3px_0px_rgba(0,0,0,0.3)] transition-transform duration-200 ease-in-out hover:scale-95">
                View Our Case Studies
              </button>
            </Link>
          </div>

          <button className="swiper-button-next-custom w-12 h-12 flex items-center justify-start transition-colors duration-200 group">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 30 30"
            >
              <path
                id="Polygon_1"
                data-name="Polygon 1"
                d="M15,0,30,30H0Z"
                transform="translate(30) rotate(90)"
                fill="#6f7b8a"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default SocialMediaMrktgSliderSection;
