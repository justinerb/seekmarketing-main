import React from "react";
import DigitalImage from "../../../images/web-dev-banner.webp";
import { Link } from "gatsby";
import DynamicImage from "../../DynamicImage";

const WebDevBannerSection = ({ header, content, ctaText, ctaLink, image, images }) => {
  return (
    <section className="max-w-screen-3xl mx-auto">
      <div className="flex flex-col 1024:flex-row text-seekblack text-_1626">
        <div className="w-full 1024:w-1/2 min-h-[400px] xl:min-h-full order-first">
          <DynamicImage
            src={image || "web-dev-banner.webp"}
            images={images}
            alt={header}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="bg-seeklightergrey text-left w-full py-12 px-[30px] 420:px-10 1024:w-1/2 md:py-16 2xl:px-20 3xl:py-20 4xl:p-28 space-y-8 [&_a]:text-seekred [&_a]:hover:!underline">
          <h2 className="text-_3646 text-seekblue font-farnham-text">
            {header}
          </h2>
          {content && (content)}
          {(ctaText || ctaLink) && (
            <div className="flex justify-center text-center pt-5">
              <Link to={ctaLink || "/contact"}>
                <button className="font-farnham-text text-white bg-seekred py-3 px-3 420:px-20 rounded-2xl shadow-[5px_5px_3px_0px_rgba(0,0,0,0.3)] text-center transition-transform duration-200 ease-in-out hover:scale-95">
                  {ctaText || "Get a Web Development Consultation"}
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default WebDevBannerSection;
