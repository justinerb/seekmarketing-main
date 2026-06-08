import React, { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import one from "../../images/bg photo.png";
import two from "../../images/bg photo 2.png";
import three from "../../images/bg photo 3.png";

const AboutSlider = () => {
  const swiperRef = useRef(null);

  const slidesData = [
    {
      id: 1,
      title: "Transparent by design.",
      description:
        "You'll always have access to your data and know exactly how your campaigns are performing.",
      image: one,
      isCenter: true,
    },
    {
      id: 2,
      title: "Scalable strategy.",
      description:
        "We look at today's performance through the lens of tomorrow's growth.",
      image: two,
    },
    {
      id: 3,
      title: "Flexible partnerships",
      description:
        "We adjust to your cadence where we can, to move with you—not against you.",
      image: three,
    },
    {
      id: 4,
      title: "Data-driven decisions.",
      description:
        "Every strategy is backed by comprehensive analytics and market insights.",
      image: one, // Replace with your actual image path
    },
    {
      id: 5,
      title: "Expert guidance.",
      description:
        "Our team brings years of experience across diverse industries and markets.",
      image: two, // Replace with your actual image path
    },
  ];

  useEffect(() => {
    // Start with the second slide (index 1) in the center
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideTo(1, 0);
    }
  }, []);

  return (
    <div className="bg-seeklightgrey">
      <div className="relative w-full mx-auto py-20 lg:px-0 px-5">
        {/* Header */}
        <div className="text-center lg:px-10">
          <div className="flex items-center justify-center">
            <h2 className="text-_3646 font-farnham-text text-center text-seekblue">
              Why Companies Trust Seek Marketing Partners
              <span className=" mt-2 mb-10 h-[2px] w-[60px] m-auto block bg-seekblue"></span>
            </h2>
          </div>
        </div>

        {/* Swiper Container */}
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination]}
          spaceBetween={-80}
          slidesPerView={3}
          centeredSlides={true}
          initialSlide={2}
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
          className="pb-16 custom-swiper about-slider m-0 max-w-screen-3xl 4xl:w-[calc(100vw - 550)]"
        >
          {slidesData.map((slide, idx) => (
            <SwiperSlide key={slide.id || idx}>
              {({ isActive, isPrev, isNext }) =>
                isActive || isPrev || isNext ? (
                  <div
                    className={`w-full min-w-[399px] lg:w-[450px] overflow-hidden mt-1.5 lg:mb-20 shadow-xl transition-all duration-300 transform
                        ${
                          isActive
                            ? "absolute left-1/2 -translate-x-1/2 z-30 scale-105 pointer-events-auto" +
                              " bg-seekblack text-white"
                            : "relative z-10 scale-90 opacity-80 pointer-events-none bg-white text-seekblue"
                        }
                      `}
                  >
                    {/* Image Section */}
                    <div className="w-full overflow-hidden">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full lg:w-[499px] object-cover"
                      />
                    </div>
                    {/* Content Section */}
                    <div className="p-6 h-[300px] flex flex-col justify-center text-center">
                      <h3 className="mb-4 leading-tight text-_3646 font-farnham-text font-light px-10">
                        {slide.title}
                      </h3>
                      <p className="text-base">{slide.description}</p>
                    </div>
                  </div>
                ) : null
              }
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Arrows */}
        <div className="flex justify-around items-center lg:mt-8 mt-3 space-x-4">
          <button className="swiper-button-prev-custom w-12 h-12 flex items-center justify-center transition-colors duration-200 group">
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

          <button className="swiper-button-next-custom w-12 h-12 flex items-center justify-center transition-colors duration-200 group">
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
    </div>
  );
};

export default AboutSlider;
