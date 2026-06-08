import React, { useState, useRef, useEffect } from "react";
import { map } from "lodash";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

SwiperCore.use([Navigation]);

const ServicesSlider = ({ services }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);
  let seekServices = map(services, ({ node }) => ({
    mainimage: node?.services?.serviceImage?.node?.gatsbyImage || null,
    secondaryimage: node?.services?.service?.node?.gatsbyImage || null,
    description: node?.services?.description,
    title: node?.services?.title,
    slug: node?.slug,
  }));
  const initialSlides = seekServices;
  seekServices = seekServices.concat(seekServices);

  useEffect(() => {
    // Ensures refs are set before Swiper renders
    console.log(services);
  }, []);

  return (
    <section className="px-6 lg:px-12 py-6 3xl:px-0">
      <div className="flex flex-col items-center gap-6 justify-center py-6">
        <h3 className="text-_3646 font-farnham-text text-seekblue">
          Our Digital Marketing Services
        </h3>
        <span className="text-_1626 font-poppins text-seekblack">
          We offer a strategic marketing infrastructure built to convert. Here’s
          what we bring to the table:
        </span>
      </div>
      <Swiper
        ref={swiperRef}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        onSwiper={(swiper) => setActiveIndex(swiper.activeIndex)}
        slidesOffsetAfter={540}
        slidesPerView={2.5}
        spaceBetween={10}
        className="max-w-[1000px] xl:max-w-[853px] 1366:max-w-[939px] 2xl:max-w-[1050px] 4xl:w-[1400px] px-6"
        breakpoints={{
          // Dont change this values below.
          320: {
            slidesPerView: 1,
            spaceBetween: 0,
          },
          640: {
            slidesPerView: 1,
            spaceBetween: 0,
          },
          768: {
            slidesPerView: 1,
            spaceBetween: 0,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          1280: {
            slidesPerView: 2,
            spaceBetween: 30,
          },
          1536: {
            slidesPerView: 2.5,
            spaceBetween: 10,
          },
          1920: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
      >
        {seekServices.map((service, idx) => (
          <SwiperSlide
            key={idx}
            className={
              activeIndex === idx
                ? "service-slide-active"
                : "service-slide-inactive"
            }
          >
            {activeIndex === idx ? (
              <div className="service-slide-content bg-white shadow-lg flex flex-col gap-6 items-center min-h-[790px] justify-between">
                <GatsbyImage
                  image={getImage(service.secondaryimage)}
                  alt={service.title}
                  className="w-full h-[466px] object-cover"
                  style={{ width: "100%", height: "auto" }}
                />
                <div className="flex flex-col items-center justify-between flex-1 p-4 pb-6">
                  <div className="flex flex-col items-center gap-4">
                    <h3 className="text-seekblue text-2xl text-center font-semibold">
                      {service.title}
                    </h3>
                    <p className="text-gray-700">{service.description}</p>
                  </div>
                  <Link
                    to={`/services/${service.slug}`}
                    replace={true}
                    className="w-full px-8 py-3 border-2 border-seekred text-center text-seekred rounded-lg font-semibold transition hover:bg-seekred hover:text-white"
                  >
                    Find Out How We're Different
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full min-h-[500px]">
                <GatsbyImage
                  image={getImage(service.mainimage)}
                  alt={service.title}
                  className="w-[416px] h-[698px] object-contain"
                />
              </div>
            )}
          </SwiperSlide>
        ))}
        {/*<SwiperSlide key={99} className="hidden 1024:block"></SwiperSlide>
        <SwiperSlide key={100} className="hidden 1024:block"></SwiperSlide>*/}
        <div className="flex justify-around items-left mx-auto lg:mx-0 gap-16 py-6 w-[300px] sm:w-full md:w-full xl:w-[390px] 1366:w-[445px] 2xl:w-[428px] 3xl:w-[340px]">
          <button
            className="swiper-custom-nav font-bold text-lg  transition"
            onClick={() => swiperRef.current?.swiper.slidePrev()}
          >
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
          <button
            className="swiper-custom-nav transition"
            onClick={() => swiperRef.current?.swiper.slideNext()}
          >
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
      </Swiper>
    </section>
  );
};

export default ServicesSlider;
