import React from "react";
import DynamicImage from "../../DynamicImage";
import { Link } from "gatsby";

const LetsMakeSomething = ({ header, content, ctaText1, ctaLink1, ctaText2, ctaLink2, image, images }) => {
  return (
    <section className="py-10 px-12 2xl:px-20">
      <div className="lg:grid lg:grid-cols-3">
        <DynamicImage
          src={image || "letstalk.png"}
          images={images}
          alt={"Let's Talk"}
          className="lg:col-span-1 w-full"
        />
        <div className="bg-seekred text-white p-10 1024:p-16 lg:p-12 2xl:p-16 col-span-2 space-y-4 [&_p]:font-poppins [&_p]:text-1626">
          <h2 className="font-farnham-text text-_3646 text-white">{header}</h2>
          {content && (content)}
          <div className="flex flex-col 3xl:flex-row items-center gap-6 lg:gap-4 justify-center pb-4 mt-14">
            {(ctaText1 || ctaLink1) && (
              <Link to={ctaLink1 || "#graphicDesignServices"} className="w-full" target="_self">
                <button className="w-full font-farnham-text bg-seekblack text-_1626 lg:text-_1826 text-white py-3 xblock rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  {ctaText1 || "Explore Our Graphic Design Services"}
                </button>
              </Link>
            )}
            {(ctaText2 || ctaLink2) && (
              <Link to={ctaLink2 || "/contact"} className="w-full" target="_self">
                <button className="w-full font-farnham-text bg-seekblack text-_1626 lg:text-_1826 text-white py-3 xblock rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
                  {ctaText2 || "Get a Graphic Design Consultation"}
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default LetsMakeSomething;