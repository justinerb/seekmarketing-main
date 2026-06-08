import React from 'react';
import { StaticImage } from "gatsby-plugin-image";
import DynamicImage from "../../DynamicImage";
import { Link } from "gatsby";

const ClientsExpectSection = ({ header, content, ctaText, ctaLink, image, images }) => {
  return (
    <section className="text-_1626 px-0 py-0 mb-24 xl:p-10 2xl:px-24 2xl:py-24 2xl:mb-0 3xl:py-20 3xl:px-28">
      <div className="xl:max-w-screen-3xl xl:mx-auto">
        <div className="flex flex-row flex-nowrap items-center justify-center overflow-hidden">
          <div className="overflow-hidden flex-shrink-0 hidden xl:block">
            <DynamicImage
              src={image || "letstalk.png"}
              images={images}
              alt={header}
              className="1440:w-[480px] 1440:h-[435px] xl:w-[480px] xl:h-[578px]"
            />
          </div>
          <div className="flex flex-col justify-center bg-seekgrey px-8 1024:px-10 py-16 xl:h-[578px] 1440:py-10 1440:h-[435px] 3xl:p-16 text-white text-left text-center xl:text-left 3xl:text-center space-y-5 3xl:h-[435px] [&>p]:text-_1626 [&_a]:text-seekred [&_a]:hover:!underline">
            <h2 className="text-_3646 font-farnham-text">
              {header}
            </h2>
            {content && (content)}
            {(ctaText || ctaLink) && (
              <div className="pt-8 mb-5">
                <Link to={ctaLink || "/contact"}
                  className="font-farnham-text bg-seekblack !text-white text-center mx-auto w-fit
                    py-4 px-20 block rounded-2xl shadow-[6px_6px_5px_0px_rgba(255,255,255,0.5)]
                    hover:bg-seekred hover:scale-95 transition-all duration-200 ease-in-out">
                  {ctaText || "Schedule a Call Today"}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsExpectSection;