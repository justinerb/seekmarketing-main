import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";
import DynamicImage from "../../DynamicImage";

const WlDigitalMarketingSection = ({
  header,
  subText,
  cards,
  images,
  cardCTA,
  finalCTA,
}) => {
  const defaultImages = [
    "wl-seo.webp",
    "wl-ppc.webp",
    "wl-graphicdesign.webp",
    "wl-webdev.webp",
    "wl-email-marketing.webp",
    "wl-social.webp",
    "wl-content-marketing.webp",
    "wl-datascience.webp",
    "wl-cro.webp",
    "wl-digital-pr.webp",
    "wl-leadgen.webp",
  ];

  return (
    <section className="text-_1626 px-8 1024:px-10 py-14 2xl:px-24 3xl:py-20 3xl:px-28">
      <div className="xl:max-w-screen-3xl xl:mx-auto">
        <div className="pb-12 xl:text-center max-w-[768px] 3xl:max-w-[1091px] mx-auto">
          {header && (
            <h2
              className="text-_3646 text-seekblue font-farnham-text pb-5"
              dangerouslySetInnerHTML={{ __html: header }}
            ></h2>
          )}
          {subText && (
            <p
              className="pb-5"
              dangerouslySetInnerHTML={{ __html: subText }}
            ></p>
          )}
        </div>

        <div className="grid grid-cols-1 1024:grid-cols-2 1366:grid-cols-3 gap-5 w-full items-start justify-center max-h-[480px] overflow-y-scroll xl:overflow-visible xl:max-h-none">
          {cards &&
            cards.map((item, index) => (
              <Link
                to={item.link || "#"}
                key={index}
                className="w-full h-full xl:h-[470px] text-white bg-seekblack flex flex-col justify-center xl:justify-start cursor-pointer relative overflow-hidden"
              >
                <div className="w-full 1366:h-[350px] 3xl:h-[340px] xl:h-[270px] h-full p-8 flex flex-col justify-center space-y-5 z-10">
                  {item.title && (
                    <p
                      className={`${
                        item.isYellow ? "text-seekyellow" : "text-seekred"
                      } text-_1921`}
                      dangerouslySetInnerHTML={{ __html: item.title }}
                    ></p>
                  )}
                  {item.content && (
                    <p
                      className="text-_1626 [&_a]:text-seekred [&_a]:hover:!underline"
                      dangerouslySetInnerHTML={{ __html: item.content }}
                    ></p>
                  )}
                </div>
                <div
                  className={`h-full overflow-hidden w-full absolute z-0 xl:relative xl:w-[100%] xl:h-[240px] ${
                    index % 2 === 0 ? "xl:order-first" : "xl:order-last"
                  }`}
                >
                  <DynamicImage
                    src={item.image || defaultImages[index]}
                    images={images}
                    alt={item.title || "Service Image"}
                    className="absolute top-0 left-0 w-full h-full object-cover z-0"
                    imgStyle={{
                      backgroundBlendMode: "darken",
                    }}
                  />
                  {/* This overlay darkens the image on screens smaller than 'xl' */}
                  <div className="absolute top-0 left-0 w-full h-full bg-seekblack bg-opacity-75 xl:hidden"></div>
                </div>
              </Link>
            ))}

          {cardCTA && (
            <div className="w-full h-full text-white bg-seekred flex flex-col">
              <div className="w-full h-full p-8 flex flex-col justify-center space-y-5">
                {cardCTA.content && (
                  <p
                    className="text-_1626 [&_a]:text-seekblack [&_a]:hover:!underline"
                    dangerouslySetInnerHTML={{ __html: cardCTA.content }}
                  ></p>
                )}
                <div className="self-start flex flex-row items-center justify-start xl:space-x-3">
                  <StaticImage
                    src="../../../images/hereIcon.png"
                    alt="Link"
                    className="h-[50px] w-[50px] order-last xl:order-first"
                  />
                  <Link
                    to={cardCTA.link || "/about"}
                    className="underline pt-1 pr-3 xl:pr-0"
                  >
                    <span className="hidden xl:block">
                      {cardCTA.text || "Learn More About Us"}
                    </span>
                    <span className="xl:hidden">
                      {cardCTA.mobileText || "Learn More"}
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {finalCTA && (
          <div className="mt-14 mb-5 flex text-center justify-center">
            <Link
              to={finalCTA.link || "/digital-marketing-services"}
              className="inline-block lg:w-auto font-farnham-text text-_1826 bg-seekred text-white px-8 py-3
            lg:px-20 rounded-2xl shadow-[5px_5px_10px_0px_rgba(0,0,0,0.5)]
            transform transition-transform duration-200 ease-in-out hover:scale-95"
            >
              {finalCTA.text || "Explore Our Digital Marketing Services"}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default WlDigitalMarketingSection;
