import React from "react";
import CardContent from "../../CardContent";
import { Link } from "gatsby";
import { StaticImage } from "gatsby-plugin-image";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// import required modules
import { Pagination } from "swiper/modules";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const ApproachSection = ({ Header, subHeader = [], Cards = [], CTACard }) => {
  return (
    <section className="flex flex-col gap-7 bg-white py-10 px-[30px] 420:px-10 md:px-14 md:py-10 xl:px-20 2xl:px-24 2xl:py-18 3xl:py-20">
      <h2 className="text-_3646 text-seekblack text-center font-farnham-text">
        {Header}
      </h2>
      {subHeader && subHeader.map((sub) => (
        <p className="text-_1626 text-seekblack font-poppins">{sub}</p>
      ))}
      <div className="hidden 1440:grid 3xl:grid-cols-3 grid-flow-row-dense auto-rows-auto gap-x-[30px] gap-y-[35px]">
        {Cards.length > 0 && (
          <>
            {Cards.map((card) => {
              return (
                <CardContent
                  key={card?.cardNumber}
                  cardNumber={card?.cardNumber}
                  cardTitle={card?.cardTitle}
                >
                  <p className="text-_1626 text-white font-poppins [&>a]:!text-seekred [&>a]:!hover:underline" dangerouslySetInnerHTML={{ __html: card?.content }}></p>
                </CardContent>
              );
            })}
          </>
        )}

        {CTACard && (
          <CardContent cardStyle="shadow-card bg-seekred px-[50px] min-h-[248px]">
            {CTACard.header && (
              <h3 className="text-_2125 text-white font-poppins font-medium">
                {CTACard.header}
              </h3>
            )}
            {CTACard.content && (
              <p className="text-_1626 text-white font-poppins">
                {CTACard.content}
              </p>
            )}
            <div className="flex flex-row">
              <Link
                to="/contact"
                className="text-_2125 text-white font-poppins font-medium underline lg:max-w-[256px]"
              >
                {CTACard.ctaText
                  ? CTACard.ctaText
                  : "Ready to grow faster? Let’s talk"}
              </Link>
              <StaticImage
                src="../../../images/hereIcon.png"
                alt="Here Arrow"
                width={62}
                height={62}
                className="min-w-[62px]"
                objectFit="contain"
              />
            </div>
          </CardContent>
        )}
      </div>

      {/* MOBILE SLIDER */}
      <div className="flex flex-col 1440:hidden w-full">
        <Swiper
          slidesPerView={1.2}
          pagination={{
            el: ".approachPagination",
            bulletClass: "approachSlidePagination",
            bulletActiveClass: "approachSlidePaginationActive",
            clickable: true,
            type: "bullets",
          }}
          modules={[Pagination]}
          className="mySwiper w-full"
        >
          {Cards.length > 0 &&
            Cards.map((card) => {
              return (
                <SwiperSlide key={card?.cardNumber} className="pr-2.5 !h-auto">
                  <CardContent
                    cardNumber={card?.cardNumber}
                    cardTitle={card?.cardTitle}
                    cardStyle="bg-seekblack shadow-card min-h-[248px] h-full"
                  >
                    <p className="text-_1626 text-white font-poppins">
                      {card?.content}
                    </p>
                  </CardContent>
                </SwiperSlide>
              );
            })}
          {CTACard && (
            <SwiperSlide className="pr-2.5 !h-auto">
              <CardContent cardStyle="shadow-card bg-seekred px-[50px] min-h-[248px]">
                {CTACard.header && (
                  <h3 className="text-_2125 text-white font-poppins font-medium">
                    {CTACard.header}
                  </h3>
                )}
                {CTACard.content && (
                  <p className="text-_1626 text-white font-poppins">
                    {CTACard.content}
                  </p>
                )}
                <div className="flex flex-row">
                  <Link
                    to="/contact"
                    className="text-_2125 text-white font-poppins font-medium underline lg:max-w-[256px]"
                  >
                    {CTACard.ctaText
                      ? CTACard.ctaText
                      : "Ready to grow faster? Let’s talk"}
                  </Link>
                  <StaticImage
                    src="../../../images/hereIcon.png"
                    alt="Here Arrow"
                    width={62}
                    height={62}
                    className="min-w-[62px]"
                    objectFit="contain"
                  />
                </div>
              </CardContent>
            </SwiperSlide>
          )}
        </Swiper>
        <div className="approachPagination pagination gap-x-5 flex w-full min-h-[15px] mt-10 justify-center"></div>
      </div>
    </section>
  );
};

export default ApproachSection;
