import React from 'react';
import DynamicImage from "../../DynamicImage";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";
import { isArray } from "lodash";

const WhiteLabelMarketingSection = ({ header, subText, cards, ctaText, ctaLink, ctaContent, images }) => {
  const defaultImages = ["icon_retainclients.webp", "icon_contracts.webp", "icon_scale.webp", "icon_protect.webp", "icon_focus.webp"];

  return (
    <section className="text-_1626 px-8 py-14 1024:px-20 2xl:px-24 3xl:py-20 3xl:px-28 bg-seeklightergrey">
      <div className="xl:max-w-screen-3xl xl:mx-auto">
        <div className="pb-12 xl:text-center 3xl:max-w-[1091px] mx-auto">
          <h2 className="text-_3646 text-seekblue font-farnham-text pb-5" dangerouslySetInnerHTML={{ __html: header }}></h2>
          {subText && (
            isArray(subText) ? (
              subText.map((item, index) => (
                <p key={index} className="pb-5 [&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: item }}></p>
              ))
            ) : (
              <p className="pb-5 [&>a]:text-seekred [&>a]:hover:!underline"></p>
            )
          )}
        </div>
      </div>
      <div className="flex w-full flex-row flex-wrap items-center justify-center
                        px-2 1440:px-1.5 2xl:px-0
                        gap-10 md:gap-24 1024:gap-10 xl:gap-5 2xl:gap-12 3xl:gap-16">
        {cards && cards.map((card, index) => (
          <div key={index} className="flex flex-col xl:flex-row items-center w-[40%] xl:w-[30%] gap-x-3">
            <DynamicImage
              src={card?.image || defaultImages[index]}
              images={images}
              alt={card?.title || "Placeholder"}
              className="size-[100px] object-contain"
            />
            <div className="xl:w-[260px] space-y-1 text-center pt-5 xl:pt-0 xl:text-left">
              {card.title && (
                <p className="font-farnham-text text-_2131">{card.title}</p>
              )}
              <p className="text-center xl:text-left text-_1626 [&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: card.content }}></p>
            </div>
          </div>
        ))}
        <div className="flex flex-col items-start justify-center w-[40%] xl:w-[30%]">
          <p className="self-start text-_1626 3xl:w-[90%] [&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: ctaContent }}></p>
          {(ctaText || ctaLink) && (
            <div className="hidden xl:flex self-start flex-row items-center justify-center 3xl:w-[90%] space-x-3">
              <Link to={ctaLink || "/about"} className="underline font-farnham-text pt-1">
                {ctaText || "Learn More About Us"}
              </Link>
              <StaticImage src="../../../images/image-arrow-about.webp" alt="Link" />
            </div>
          )}
        </div>

      </div>

      {(ctaText || ctaLink) && (
        <div className="xl:hidden text-seekred text-_2125 mt-10 self-start flex flex-row items-center justify-center 3xl:w-[90%] space-x-3">
          <Link to={ctaLink || "/about"} className="underline font-farnham-text pt-1">
            {ctaText || "Learn More About Us"}
          </Link>
          <StaticImage src="../../../images/image-arrow-about-red.webp" alt="Link" />
        </div>
      )}
    </section>
  );
};

export default WhiteLabelMarketingSection;