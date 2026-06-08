import React from "react";
import DynamicImage from "../../DynamicImage";
import CardFeatures from "../../CardFeatures";
import { Link } from "gatsby";

const SeoServicesSection = ({
  header,
  subText = [],
  cards,
  ctaText,
  ctaLink,
  images,
}) => {
  return (
    <section
      id="ppcServices"
      className="flex flex-col gap-8 bg-seekgrey py-10 px-[30px] 420:px-10 md:px-14 md:py-10 xl:px-20 2xl:px-24 2xl:py-18 3xl:py-20"
    >
      <h2 className="text-_3646 lg:text-center font-farnham-text text-white mb-5">
        {header}
      </h2>
      {subText &&
        subText.length > 0 &&
        subText.map((text, index) => (
          <p
            key={index}
            className="text-_1626 text-white font-poppins lg:text-center mb-5 [&>a]:text-seekred [&>a]:hover:!underline"
            dangerouslySetInnerHTML={{ __html: text }}
          ></p>
        ))}
      <div className="grid grid-cols-[repeat(auto-fit,_minmax(260px,_1fr))] 420:grid-cols-[repeat(auto-fit,_minmax(320px,_1fr))] 1440:grid-cols-2 gap-x-16 gap-y-5 1024:gap-y-20 810:max-h-[1170px] 1024:max-h-full overflow-auto 1024:overflow-visible scrollbar-hidden">
        {cards &&
          cards.map((card, rowIndex) => (
            <CardFeatures
              title={card.header}
              content={card.content}
              classStyle={"sticky top-0 1024:static"}
              buttonLink={card.buttonLink}
            >
              <DynamicImage
                src={card.image}
                images={images}
                alt={card.header}
                className="size-[80px] lg:size-[80px] object-contain shrink-0"
              />
            </CardFeatures>
          ))}
      </div>
      {(ctaText || ctaLink) && (
        <Link
          to={ctaLink || "/contact"}
          className="w-full 420:w-auto relative display-[inherit] place-self-center"
        >
          <button className="w-full 420:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-3 420:px-20 mt-14 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
            {ctaText || "Get a Free Consultation"}
          </button>
        </Link>
      )}
    </section>
  );
};

export default SeoServicesSection;
