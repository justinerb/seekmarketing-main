import React from "react";
import ServicesHeroBG from "../../../images/hero_bg.webp";
import { Link } from "gatsby";
import { isArray } from "lodash";

const HeroSection = ({ Header, Content, CTA }) => {
  return (
    <section
      className="bg-seekblack md:h-[640px] lg:h-[700px] text-center text-white text-_1626 lg:text-_2131 w-full flex flex-col
                          items-center justify-center py-14 px-[30px] 420:px-10 lg:px-24"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgb(0, 0, 0, 0.2)), url(${ServicesHeroBG})`,
        backgroundSize: "cover",
      }}
    >
      <div className="xl:max-w-screen-3xl xl:mx-auto flex flex-col items-center">
        <h1 className="font-farnham-text text-_3646 lg:text-_5565 pb-14">
          {Header}
          <span className="mt-5 h-[2px] w-[60px] mx-auto lg:mx-0 block lg:hidden bg-seekgrey"></span>
        </h1>
        {isArray(Content) ? (
          Content.map((item, index) => (
            <p key={index} className={`${index !== Content.length && "pb-6"}`}>{item}</p>
          ))
        ) : (
          <p>{Content}</p>
        )}
        <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-6 mt-14">
          {CTA?.Text && CTA?.Link && (
            <Link to={CTA.Link} target="_self" className="w-full 420:w-fit">
              <button className="w-full font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-3 420:px-20 block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                {CTA.Text}
              </button>
            </Link>
          )}
          {CTA?.Text2 && CTA?.Link2 && (
            <Link to={CTA.Link2} target="_self" className="w-full 420:w-fit">
              <button className="w-full font-farnham-text text-_1626 lg:text-_1826 bg-seekred py-3 px-3 420:px-20 block rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                {CTA.Text2}
              </button>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
