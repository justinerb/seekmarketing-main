import React, { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import DynamicImage from "../../DynamicImage";
import { Link } from "gatsby";
import { isArray } from "lodash";

const AboutSlider = ({ header, subText, cards, ctaText, ctaLink, images }) => {
  const swiperRef = useRef(null);

  // FOR REFERENCE
  // const slidesData = [
  //   {
  //     id: 1,
  //     title: "Wordpress",
  //     description:
  //       "We maximise WordPress’s capabilities, creating everything from content-rich corporate websites to custom web applications that leverage its flexible architecture. Our WordPress solutions are scalable, secure, and optimised for performance. Using advanced techniques such as custom post types, headless configurations, and API integrations, we transform WordPress into a powerful enterprise-grade content management system.",
  //     image: "slider-wordpress.webp",
  //     imageBg: "#3958E5",
  //     isCenter: true,
  //   },
  //   {
  //     id: 2,
  //     title: "Shopify",
  //     description:
  //       "We leverage Shopify’s robust features to create customised, high-performance online stores capable of handling enterprise-level traffic and transactions. Our Shopify expertise enables us to build complex, feature-rich e-commerce solutions that meet demanding business requirements. We utilise Shopify’s extensive app ecosystem and custom development capabilities to deliver unique functionalities tailored to your specific needs",
  //     image: "slider-shopify.webp",
  //     imageBg: "#95BF47",
  //   },
  //   {
  //     id: 4,
  //     title: "Magento",
  //     description:
  //       "For businesses requiring advanced e-commerce capabilities, our Magento expertise enables us to build sophisticated online stores with complex product catalogues, multi-store setups, and advanced B2B features. We utilise Magento’s powerful architecture to create highly customised e-commerce solutions capable of managing large inventories, complex pricing structures, and intricate business logic.",
  //     image: "slider-magento.webp",
  //     imageBg: "#4D4D4D",
  //   },
  //   {
  //     id: 5,
  //     title: "Wix.",
  //     description:
  //       "For projects requiring a quick turnaround without compromising quality, our Wix expertise enables us to create polished, functional websites efficiently. We leverage Wix’s advanced features to deliver customised solutions that meet enterprise-level standards. Our team utilises Wix’s Velo platform for sophisticated customisation and enhanced functionality, bridging the gap between rapid development and tailored solutions.",
  //     image: "slider-wix.webp",
  //     imageBg: "#1C1C1C",
  //   },
  //   {
  //     id: 6,
  //     title: "Gatsby",
  //     description:
  //       "We use Gatsby to build lightning-fast, secure, and scalable web applications that deliver superior user experiences and performance. Gatsby’s static site generation capabilities enable us to create highly optimised sites that load instantly and offer excellent SEO benefits. By combining Gatsby with headless CMS solutions, we deliver content-rich sites with the speed and security of static generation.",
  //     image: "slider-gatsbyjs.webp",
  //     imageBg: "#663399",
  //   },
  //   {
  //     id: 7,
  //     title: "Instagram Marketing",
  //     description:
  //       "Instagram excels at visual storytelling and connecting with audiences on a personal level. We create", 
  //     image: "slider-instagram.webp",
  //     imageBg: "#BA06EC",
  //   },
  //   {
  //     id: 8,
  //     title: "X (formerly Twitter Marketing)",
  //     description:
  //       "Twitter or X is ideal for real-time engagement and building brand voice.<br/><br/>", 
  //     image: "slider-x.webp",
  //     imageBg: "#000000",
  //   },
  //   {
  //     id: 9,
  //     title: "Facebook Marketing",
  //     description:
  //       "Facebook remains a powerhouse for reaching broad and diverse audiences.<br/><br/>", 
  //     image: "slider-facebook.webp",
  //     imageBg: "#1977F3",
  //   },
  //   {
  //     id: 9,
  //     title: "TikTok Marketing",
  //     description: "TikTok is the fastest-growing platform for reaching younger, highly engaged audiences through creative,",
  //     image: "slider-tiktok.webp",
  //     imageBg: "#000",
  //   },
  //   {
  //     id: 10,
  //     title: "LinkedIn Marketing",
  //     description: "For B2B enterprises and professional services, LinkedIn is the go-to platform.<br/><br/>",
  //     image: "slider-linkedin.webp",
  //     imageBg: "#0A66C2",
  //   },
  // ];

  useEffect(() => {
    // Start with the second slide (index 1) in the center
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideTo(1, 0);
    }
  }, []);

  return (
    <section className="bg-white">
      <div className="max-w-screen-3xl mx-auto">
        <div className="px-[30px] 420:px-10 py-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 3xl:py-20 3xl:pb-10 4xl:px-0">
          {/* Header */}
          <div className="text-center lg:px-10">
            <div className="flex flex-col text-center text-_1626 gap-y-8 items-center justify-center">
              <h2 className="text-_3646 font-farnham-text text-seekblue">
                {header}
              </h2>
              {subText && (
                isArray(subText) ? (
                  subText.map((item, index) => (
                    <p key={index} className="[&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: item }}></p>
                  ))
                ) : (
                  <p className="[&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: subText }}></p>
                )
              )}
            </div>
          </div>
        </div>

        {/* Swiper Container */}
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination]}
          spaceBetween={-80}
          slidesPerView={3}
          centeredSlides={true}
          initialSlide={3}
          loop={true}
          watchSlidesProgress={true}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 0,
              initialSlide: 1,
            },
            640: {
              slidesPerView: 1,
              spaceBetween: 0,
              initialSlide: 1,
            },
            768: {
              slidesPerView: 1,
              spaceBetween: 0,
              initialSlide: 1,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 0,
            },
            1280: {
              slidesPerView: 3,
              spaceBetween: 60,
            },
            1536: {
              slidesPerView: 3,
              spaceBetween: -40,
            },
            1920: {
              slidesPerView: 4,
              spaceBetween: -90,
            },
          }}
          className="pb-20 lg:pb-16 custom-swiper about-slider m-0 1024:max-w-[75%] 3xl:max-w-screen-2xl 4xl:w-[calc(100vw - 550)]"
        >
          {cards.map((card, idx) => (
            <SwiperSlide key={card.id || idx}>
              {({ isActive, isPrev, isNext }) =>
                isActive || isPrev || isNext ? (
                  <div
                    className={`w-full min-w-[399px] lg:w-[450px] overflow-hidden mt-1.5 lg:mb-10 shadow-xl transition-all duration-300 transform
                        ${isActive
                        ? "absolute left-1/2 -translate-x-1/2 z-30 scale-105 pointer-events-auto" +
                        " bg-seekblack text-white"
                        : "relative z-10 scale-90 opacity-80 pointer-events-none bg-white text-seekblue"
                      }
                      `}
                  >
                    {/* Image Section */}
                    {card.image && (
                      <div
                        className={`w-full overflow-hidden`}
                        style={{
                          backgroundColor: card.imageBg,
                        }}
                      >
                        <div className="mx-auto w-[90%] h-full">
                          <DynamicImage
                            src={card.image || "slider-wordpress.webp"}
                            images={images}
                            alt={card?.title}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>
                    )}
                    {/* Content Section */}
                    <div className={`p-6 h-[470px] flex flex-col justify-center text-left`}>
                      <h3 className="mb-8 leading-tight text-_3646 font-farnham-text font-light px-10 text-center">
                        {card?.title}
                      </h3>
                      <p
                        className="text-_1424 px-10 mb-8 overflow-y-auto scrollbar-hidden [&_a]:text-seekred [&_a]:hover:!underline"
                        dangerouslySetInnerHTML={{ __html: card.description }}
                      ></p>
                    </div>
                  </div>
                ) : null
              }
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Arrows */}
        <div className="flex justify-around items-center 1024:mt-14 mt-10 space-x-4 420:mb-20 2xl:mb-18 3xl:mb-20 gap-8 420:gap-0">
          <button className="flex-grow swiper-button-prev-custom w-12 h-12 flex items-center justify-end transition-colors duration-200 group">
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

          {(ctaText || ctaLink) && (
            <div className="hidden 420:flex 420:flex-none md:px-20">
              <Link to={ctaLink || "/digital-marketing-services"}>
                <button className="font-farnham-text mx-auto text-white bg-seekred py-4 px-6 lg:px-20 block rounded-2xl shadow-[5px_5px_3px_0px_rgba(0,0,0,0.3)] transition-transform duration-200 ease-in-out hover:scale-95">
                  {ctaText || "Explore Platforms We Service"}
                </button>
              </Link>
            </div>
          )}

          <button className="flex-grow swiper-button-next-custom w-12 h-12 flex items-center justify-start transition-colors duration-200 group">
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

        {/* Below 420 screen button */}
        {(ctaText || ctaLink) && (
          <div className="w-full flex justify-center 420:hidden mt-4 mb-20">
            <Link to={ctaLink || "/digital-marketing-services"}>
              <button className="font-farnham-text mx-auto text-white bg-seekred py-4 px-6 lg:px-20 block rounded-2xl shadow-[5px_5px_3px_0px_rgba(0,0,0,0.3)] transition-transform duration-200 ease-in-out hover:scale-95">
                {ctaText || "Explore Platforms We Service"}
              </button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutSlider;
