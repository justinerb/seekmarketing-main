import React from 'react';
import { Link } from "gatsby";
import DynamicImage from "../../DynamicImage";
import { isArray } from "lodash";

const SmpAdvantageSection = ({ header, subText, cards, ctaTitle, ctaContent, ctaText, ctaLink, images }) => {
  return (
    <section className="bg-seekgrey">
      <div className="max-w-screen-3xl mx-auto">
        <div className="px-[30px] 420:px-10 py-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 3xl:py-20 4xl:px-0">

          <div className="flex flex-col gap-8 text-center text-white mb-7">
            <h2 className="text-_4656 font-farnham-text">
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
          {cards && (
            <div className="2xl:w-fit pr-3 pb-3 overflow-y-auto xl:overflow-y-hidden snap-y snap-mandatory">
              <div className="grid grid-cols-1 1024:grid-cols-2 2xl:grid-cols-3 gap-16 2xl:gap-10 grid-flow-row justify-center">
                {cards.map((card, index) => (
                  <div className="w-full 3xl:min-h-[700px] flex flex-col gap-y-2 bg-white justify-between
                    shadow-[5px_5px_3px_0px_rgba(255,_255,_255,_0.3)]">
                    <div className="3xl:h-[450px] p-8">
                      <h3 className="text-_2125 text-seekred text-left pb-2">
                        {card?.title}
                      </h3>
                      <p className="3xl:h-[103px] text-seekblack [&_a]:text-seekred [&_a]:hover:!underline" dangerouslySetInnerHTML={{ __html: card?.content }}></p>
                    </div>
                    <div className="order-first 1024:order-last h-[319px] bg-seekgrey">
                      <DynamicImage
                        src={card?.image || "web-dev-datadriven.webp"}
                        images={images}
                        alt={card?.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                ))}
                {(ctaTitle || ctaContent || (ctaText || ctaLink)) && (
                  <div className="w-full 3xl:min-h-[700px] flex flex-col justify-center gap-y-6 text-_1424 bg-seekred text-white
                    shadow-[5px_5px_3px_0px_rgba(255,_255,_255,_0.3)]">
                    <div className="p-8 space-y-6 [&_a]:text-seekdarkerblue [&_a]:hover:!underline [&_p]:text-white">
                      {ctaTitle && (
                        <h3 className="text-_2125 text-white text-left pb-2">
                          {ctaTitle}
                        </h3>
                      )}
                      {ctaContent && (ctaContent)}
                      {(ctaText || ctaLink) && (
                        <Link
                          to={ctaLink || "/digital-marketing-case-studies"}
                          className="w-full 420:w-auto bg-white flex justify-center text-seekred py-3 px-3 420:px-20 mt-14 rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95"
                        >
                          <span className="font-farnham-text w-full text-center">{ctaText || "Case Studies"}</span>
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SmpAdvantageSection;