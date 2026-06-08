import React from "react";
import { Link } from "gatsby";
import DynamicImage from "../../DynamicImage";
import { isArray } from "lodash";

const WhatWeOffer = ({ header, subText, cards, ctaContent, ctaText, ctaLink, images }) => {
  return (
    <section id="graphicDesignServices" className="p-10 md:px-14 md:py-10 xl:px-20 2xl:px-32">
      <h2 className="text-_3646 text-center font-farnham-text mb-8">
        {header}
      </h2>
      {subText && (
        isArray(subText) ? (
          subText.map((item, index) => (
            <p key={index} className={`text-1626 font-poppins [&>a]:text-seekred [&>a]:hover:!underline ${index !== subText.length && "pb-4"}`} dangerouslySetInnerHTML={{ __html: item }}></p>
          ))
        ) : (
          <p className="text-1626 font-poppins [&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: subText }}></p>
        )
      )}
      {cards && (
        <div
          className="py-8 grid
          md:grid-cols-2
          gap-8 2xl:gap-12
        "
        >
          {cards.map((card, index) => (
            <div key={index} className="bg-seeklightergrey p-6 shadow-md">
              <div className="flex justify-center items-center space-x-4 mb-4">
                <div className="text-black text-3xl">
                  <DynamicImage
                    src={card.image || "whatweoffer1.png"}
                    images={images}
                    alt={card.title}
                    className="w-full h-full"
                  />
                </div>
                <h2 className="text-_2131 font-farnham-text text-black">
                  {card.title}
                </h2>
              </div>
              <p 
                className="text-gray-700 text-_1626 font-poppins leading-relaxed [&_a]:text-seekred [&_a]:hover:!underline"
                dangerouslySetInnerHTML={{ __html: card.content }}
              ></p>
            </div>
          ))}
          <div className="bg-seekred text-center p-6  shadow-md">
            <p 
              className="text-white text-_1626 font-poppins leading-relaxed my-10 [&_a]:text-seekdarkerblue [&_a]:hover:!underline"
              dangerouslySetInnerHTML={{ __html: ctaContent }}
            ></p>
            <Link to={ctaLink || "#"} className="text-white font-poppins text-_1626 underline">{ctaText || "Get a Design Consultation Today"}</Link>
          </div>
        </div>
      )}
    </section>
  );
};

export default WhatWeOffer;
