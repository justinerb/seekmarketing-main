import React from "react";
import DynamicImage from "../../DynamicImage";
import { Link } from "gatsby";
import { isArray } from "lodash";

const WebDevPhilosophySection = ({ header, subText, cards, ctaText, ctaLink, images }) => {
  return (
    <section className="4xl:max-w-screen-3xl mx-auto">
      <div className="px-[30px] 420:px-10 py-14 1024:pt-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:px-32 3xl:py-20 4xl:px-0">
        <div className="space-y-8">
          <h2 className="text-_3646 text-seekblue font-farnham-text text-center">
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
          <div className="flex flex-row flex-wrap gap-11 justify-evenly items-stretch my-16 text-_1626">
            {cards.map((card, index) => (
              <div key={index} className="w-[300px] min-h-[360px] bg-seeklightergrey shadow-[5px_5px_3px_0px_rgba(0,0,0,0.2)] text-center py-8 px-5 flex flex-col items-center">
                <DynamicImage
                  src={card?.image || "icon_path.webp"}
                  images={images}
                  alt={card?.title}
                  className="size-[100px] mb-2"
                />
                <h3 className="font-farnham-text text-_2131 pb-3">{card?.title}</h3>
                <p className="[&_a]:text-seekred [&_a]:hover:!underline" dangerouslySetInnerHTML={{ __html: card?.content }}></p>
              </div>
            ))}
          </div>
        )}
        {(ctaText || ctaLink) && (
          <div className="flex justify-center text-center">
            <div className="inline-block text-center font-farnham-text text-white bg-seekblack py-3 px-3 420:px-20 text-_2131 rounded-2xl
                  shadow-[5px_5px_5px_2px_rgba(0,0,0,0.3)] transition-transform duration-200 ease-in-out hover:scale-95 810:mx-12">
              <Link to={ctaLink || "/contact"} className="w-full">
                {ctaText || "Learn More About Us"}
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default WebDevPhilosophySection;
