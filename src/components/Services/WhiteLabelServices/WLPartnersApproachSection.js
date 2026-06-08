import React from 'react';
import SmpLightBg from '../../../images/smp-bg.webp';
import { StaticImage } from "gatsby-plugin-image";
import DynamicImage from "../../DynamicImage";
import { Link } from "gatsby";
import { isArray } from "lodash";

const WlPartnersApproachSection = ({ header, subText, cards, ctaText, ctaLink, ctaContent, images }) => {
  const defaultImages = [
    "wl-image_welisten.webp",
    "wl-image_weplan.webp",
    "wl-image_wedeliver.webp",
    "wl-image_wereport.webp",
    "wl-image_weoptimize.webp",
  ];

  return (
    <section className="text-_1626 pb-28 px-8 1024:pb-14 1024:px-10 py-14 2xl:px-24 3xl:py-20 3xl:px-28" style={{
      backgroundImage: `url(${SmpLightBg})`,
      backgroundSize: 'cover',
    }}>
      <div className="xl:max-w-screen-3xl xl:mx-auto">

        <div className="pb-5 xl:text-center max-w-[768px] 3xl:max-w-[1091px] mx-auto">
          <h2 className="text-_3646 text-seekblue font-farnham-text pb-5">
            {header}
          </h2>
          {subText && (
            isArray(subText) ? (
              subText.map((item, index) => (
                <p key={index} className="pb-5 [&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: item }}></p>
              ))
            ) : (
              <p className="pb-5 [&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: subText }}></p>
            )
          )}
        </div>

        <div className="grid grid-cols-1 1024:grid-cols-2 3xl:grid-cols-3 gap-5">
          {cards && cards.map((card, index) => (
            <div className="w-full 3xl:w-[450px] xl:w-full text-white bg-seekblack text-_1626">
              <DynamicImage
                src={card?.image || defaultImages[index]}
                images={images}
                alt={card?.title || "Placeholder"}
                className="h-[137px] w-full object-cover"
              />
              <div className="h-[230px] w-full flex flex-col p-8 space-y-3 justify-center">
                <h3 className="font-farnham-text text-seekred text-_2131">{card.title}</h3>
                {isArray(card.content) ? (
                  card.content.map((item, index) => (
                    <p key={index} className="[&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: item }}></p>
                  ))
                ) : (
                  <p className="[&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: card.content }}></p>
                )}
              </div>
            </div>
          ))}

          <div className="w-full 3xl:w-[450px] xl:w-full text-white bg-seekred text-_2024 px-10">
            <div className="h-[137px] text-right flex flex-col items-end justify-center">
              <StaticImage src="../../../images/SMPIconWhite.png" alt="SMP Logo" objectFit="cover" className="h-[55px] w-[45px]" />
            </div>
            <div className="h-[230px] w-full flex flex-col py-5 space-y-3 justify-start text-right">
              <p className="[&>a]:text-seekblack [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: ctaContent }}></p>
              {(ctaText || ctaLink) && (
                <Link to={ctaLink || "/about"} className="underline pt-2">
                  {ctaText || "Meet Our Team"}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WlPartnersApproachSection;