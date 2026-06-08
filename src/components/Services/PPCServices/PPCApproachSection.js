import React from "react";
import DynamicImage from "../../DynamicImage";
import { Link } from "gatsby";

const PPCApproachSection = ({ header, subText = [], ctaText, ctaLink, cards, images }) => {
  return (
    <section className="bg-white 3xl:bg-white">
      <div className="xl:max-w-screen-3xl xl:m-auto text-_1626">
        <div className="flex flex-col 3xl:flex-row text-white items-center justify-between py-20 px-[30px] 420:px-10 md:px-14 xl:px-20 2xl:px-28 3xl:px-[100px] gap-x-12 gap-y-5">
          {/* HEADER AND SUBTEXT */}
          <div className="pb-5 text-left w-full 3xl:w-[462px] flex flex-col gap-y-10">
            <h2 className="text-_3646 3xl:text-_4656 text-seekblack lg:text-seekred font-farnham-text">
              {header}
            </h2>
            {subText && subText.length > 0 && (
              subText.map((text, index) => (
                <p key={index} className="text-_1626 text-seekblack font-poppins [&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: text }}></p>
              ))
            )}

            {(ctaText || ctaLink) && (
              <Link to={ctaLink || "/contact"} className="hidden 3xl:block mx-auto">
                <button className="font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 mt-14 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                  {ctaText || "Get a Free Consultation"}
                </button>
              </Link>
            )}
          </div>

          <div className="2xl:w-fit pb-3 max-w-[827px] 1024:max-h-full overflow-y-auto xl:overflow-y-hidden snap-y snap-mandatory ">
            {/*grid grid-cols-2 gap-5 grid-flow-row 1024:grid-rows-[427px_427px] 1024:grid-cols-[409px_409px] 4xl:grid-cols-[409px_409px_409px]*/}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {cards && cards.map((card) => (
                <div key={card.count} className="w-full flex flex-col bg-[#EEEEEE] justify-between shadow-card gap-[25px]">
                  <div className="flex flex-col 1024:flex-row px-3 py-8 h-fit 1024:h-full items-center ">
                    <p className="font-farnham-text text-_4656 text-seekred px-6 font-bold">
                      {card.count}
                    </p>
                    <div className="pt-5 1024:py-5 1024:pr-5 flex flex-col justify-between gap-2">
                      {card.title && (
                        <h3 className="text-_2800 text-seekred font-farnham-text">
                          {card.title}
                        </h3>
                      )}
                      <p className="text-_1626 text-seekblack font-poppins" dangerouslySetInnerHTML={{ __html: card.content }}></p>
                    </div>
                  </div>
                  {card.image && (
                    <div className="h-[265px]">
                      <DynamicImage
                        src={card.image}
                        images={images}
                        alt={card.title}
                        className="h-full w-full cover"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="3xl:hidden text-center mx-auto">
            {(ctaText || ctaLink) && (
              <Link to={ctaLink || "/contact"} className="hidden 3xl:block mx-auto">
                <button className="w-full 420:w-auto font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-3 420:px-20 mt-14 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
                  {ctaText || "Get a Free Consultation"}
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PPCApproachSection;
