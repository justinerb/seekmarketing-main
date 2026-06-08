import React from "react";
import DynamicImage from "../../DynamicImage";
import { Link } from "gatsby";
import { isArray } from "lodash";

const DesignThatWorks = ({ header, subText, cards, ctaText, ctaLink, images }) => {
  return (
    <section className="p-10 md:px-14 md:py-10 xl:px-20 2xl:px-32">
      <h2 className="text-center text-_3646 font-farnham-text mb-8">{header}</h2>
      {subText && (
        isArray(subText) ? (
          subText.map((item, index) => (
            <p key={index} className={`text-1626 font-poppins text-center max-w-[1362px] [&>a]:text-seekred [&>a]:hover:!underline ${index !== subText.length && "pb-4"}`} dangerouslySetInnerHTML={{ __html: item }}></p>
          ))
        ) : (
          <p className="text-1626 font-poppins text-center max-w-[1362px] [&>a]:text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: subText }}></p>
        )
      )}
      {cards && (
        <div
          className="mt-8 2xl:-mx-12 grid
            md:grid-cols-2
            lg:grid-cols-s3
            2xl:grid-cols-5 gap-4
      ">
          {cards.map((card, index) => {
            if (index % 2 === 0) {
              return (
                <div className="flex flex-col h-full">
                  <div className="bg-seekblue p-6 h-[390px]">
                    <p className="text-_2426 font-poppins font-medium text-white text-center">{card?.title}</p>
                    <p
                      className="text-_1626 font-poppins text-white mt-4 [&>a]:text-seekred [&>a]:hover:!underline"
                      dangerouslySetInnerHTML={{ __html: card?.content }}
                    ></p>
                  </div>
                  <DynamicImage
                    src={card.image || "design1.png"}
                    images={images}
                    alt={card.title}
                    className="w-full h-[273px]"
                  />
                </div>
              )
            } else {
              return (
                <div className="flex flex-col h-full">
                  <DynamicImage
                    src={card.image || "design2.png"}
                    images={images}
                    alt={card.title}
                    className="w-full h-[273px]"
                  />
                  <div className="bg-seekblue p-6 h-[390px]">
                    <p className="text-_2426 font-poppins font-medium text-white text-center">{card?.title}</p>
                    <p
                      className="text-_1626 font-poppins text-white mt-4 [&>a]:text-seekred [&>a]:hover:!underline"
                      dangerouslySetInnerHTML={{ __html: card?.content }}
                    ></p>
                  </div>
                </div>
              )
            }
          })}
        </div>
      )}
      {(ctaText || ctaLink) && (
        <div className="flex justify-center py-8">
          <Link to={ctaLink || "/contact"} target="_self">
            <button className="font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-20 mt-14 block rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
              {ctaText || "Get a Design Consultation Today"}
            </button>
          </Link>
        </div>
      )}
    </section>
  )
}

export default DesignThatWorks