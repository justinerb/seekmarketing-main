import React, { useEffect, useState } from "react";
import seo from "../../../images/seo.svg";
import ppc from "../../../images/ppc.svg";
import ppc2 from "../../../images/ppc2.svg";
import socialmarketing from "../../../images/socialmarketing.svg";
import socialmarketing2 from "../../../images/socialmarketing2.svg";
import webdev from "../../../images/webdev.svg";
import border from "../../../images/border.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from "gatsby";

const ServicesSection = ({ header, content, contentList }) => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const services = contentList
    ? contentList
    : [
      {
        img: seo,
        slug: "/services/search-engine-optimisation",
        title: "Search Engine Optimisation (SEO)",
        desc: "We provide SEO services that help your website rank higher on search engine results pages. We use the latest methods to bring more people to your site and make your brand stand out online.",
      },
      {
        img: ppc,
        slug: "/services/pay-per-click",
        title: "Pay-Per-Click Advertising (PPC)",
        desc: "We create and enact cost-effective PPC campaigns, by crafting ads that reach the right customers at the right time, bringing more people to your website and turning them into customers.",
      },
      {
        img: ppc2,
        slug: "/services/graphic-design-services",
        title: "Design",
        desc: "We deliver eye-catching visual elements that mesh seamlessly with your brand and your message. Visuals have always mattered in marketing, and it's no different when you're marketing online - so we make sure you stand out from the crowd.",
      },
      {
        img: webdev,
        slug: "/services/web-development-services",
        title: "Web Design & Development",
        desc: "Your top-quality online marketing content needs a top-quality online home. Our team of expert developers are the people that can provide that home - as well as some extra features that your customers might find useful.",
      },
      {
        img: socialmarketing2,
        slug: "/services/social-media-marketing-services",
        title: "Social Media Marketing",
        desc: "Our team knows how to make best use of social media for marketing - to talk to your customers, to get them to engage with your brand, and to convert more of your social media audience into customers. In addition, our social media plans are always tailor-made to fit your brand's unique voice and goals.",
      },
      {
        img: socialmarketing,
        slug: "/services/email-marketing-services",
        title: "Email Marketing",
        desc: "One of the oldest digital marketing tools, but still effective as ever. Our experts can provide the knowledge and support you need to send the right emails, to the right people, at the right time, with the right tools.",
      },
    ];

  return (
    <section className="bg-seeklightgrey py-20 lg:py-[110px] px-12">
      <div className="grid text-center justify-center">
        <h2 className="text-_3646 text-seekblue text-center font-farnham-text">
          {header ? header : "Our Core Digital Marketing Services"}
        </h2>
        {content && content}
        <img
          src={border}
          alt=""
          className="h-[2px] w-[60px] mx-auto lg:ml-[47%] my-4"
        ></img>
      </div>
      <div className="pt-20">
        {isDesktop ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[60px]">
            {services.map((service, idx) => (
              <div className={`flex flex-col ${service?.img ? "h-[400px]" : "min-h-[200px] h-auto px-6 py-4 items-center bg-seekblue justify-center rounded-lg"}`} key={idx}>
                <div className={`flex items-center ${!service?.img && "justify-center"} gap-4 ${service?.img && "min-h-[100px]"}`}>
                  {service?.img && (
                    <img
                      src={service.img}
                      alt=""
                      className="h-[100px] w-[100px] flex-shrink-0"
                    />
                  )}
                  <Link
                    to={
                      service.slug
                        ? `${service.slug}`
                        : "/digital-marketing-services"
                    }
                    target="_self"
                  >
                    <span className={`font-poppins ${service?.img ? "text-seekdarkerblue" : "text-white text-center font-bold block"} text-_2434 whitespace-normal`}>
                      {service.title}
                    </span>
                  </Link>
                </div>
                <div className={`text-poppins text-_1626 ${service?.img ? "text-black pt-8" : "text-white pt-4"}`}>
                  {service.desc}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <Swiper
              modules={[Navigation]}
              spaceBetween={30}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2 },
                768: { slidesPerView: 2 },
              }}
              loop={true}
              navigation={{
                nextEl: ".services-swiper-next",
                prevEl: ".services-swiper-prev",
              }}
              className="lg:!pb-16 pb-5 [&_.swiper-wrapper]:items-stretch [&_.swiper-slide]:h-auto [&_.swiper-slide]:flex"
            >
              {services.map((service, idx) => (
                <SwiperSlide key={idx}>
                  <div className={`grid h-full ${!service?.img && "bg-seekblue p-4 rounded-lg items-center justify-center"}`}>
                    <div className={`flex items-start ${!service?.img && "justify-center"} gap-4 ${service?.img && "min-h-[100px]"}`}>
                      {service?.img && (
                        <img
                          src={service.img}
                          alt=""
                          className="h-[100px] w-[100px] flex-shrink-0"
                        />
                      )}
                      <Link
                        to={
                          service.slug
                            ? `${service.slug}`
                            : "/digital-marketing-services"
                        }
                        target="_self"
                      >
                        <span className={`font-poppins ${service?.img ? "text-seekdarkerblue" : "text-white font-bold text-center block"} text-_2434 whitespace-normal`}>
                          {service.title}
                        </span>
                      </Link>
                    </div>
                    <div className={`text-poppins text-_1626 ${service?.img ? "text-black pt-8" : "text-white"}`}>
                      {service.desc}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="flex justify-between mt-4">
              <button
                className="services-swiper-prev w-[30px] h-[30px] lg:w-10 lg:h-10 flex items-center justify-center text-seekblue transition-colors"
                aria-label="Previous"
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
                className="services-swiper-next w-[30px] h-[30px] lg:w-10 lg:h-10 flex items-center justify-center text-seekblue transition-colors"
                aria-label="Next"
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
          </>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;
