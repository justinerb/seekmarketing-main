import React from "react";
import DataDigitalBG from "../../images/data-digital-bg.webp";
import { Link } from "gatsby";
import { isArray } from "lodash";

const ServicesHeroTemplate = ({ data = {} }) => {
  // SAMPLE DATA
  // const heroContent = {
  //   title: "What Is PPC? Why It Matters and How It Boosts Your ROI",
  //   subText:
  //     "What is PPC (pay-per-click) advertising? Well, it’s a strategy that drives targeted traffic by charging only for clicks, ensuring your budget goes toward real engagement. PPC is a fast, effective way to boost visibility and generate measurable results without waiting for organic growth. Advertising remains essential for brands, especially in a more competitive market nowadays.",
  //   button: {
  //     text: "Explore Our PPC Services",
  //     link: "#ppcServices",
  //   },
  // };

  return (
    <section
      className="wavy-bg w-full flex flex-col items-center justify-center py-14 px-[35px] lg:px-24"
      style={{
        backgroundImage: `url(${DataDigitalBG})`,
        backgroundSize: "cover",
      }}
    >
      <div className="xl:max-w-screen-3xl xl:mx-auto text-white text-center">
        {data.title && (
          <h1 className={`font-farnham-text md:max-w-[908px] md:mx-auto text-_4656 lg:text-_5565 ${data.subText && "pb-[30px] lg:pb-14"}`}>
            {data.title}
          </h1>
        )}
        {(data.subText && isArray(data.subText)) ? (
          data.subText.map((text, index) => (
            <p key={index} className={`text-_1626 lg:text-_2131 font-poppins ${index !== data.subText.length && "pb-6"}`}>
              {text}
            </p>
          ))
        ) : (
          <p className="text-_1626 lg:text-_2131 font-poppins">
            {data.subText}
          </p>
        )}
      </div>
      {data.button?.text && (
        <Link to={data.button.link} className="block w-full 420:w-auto">
          <button className="w-full font-farnham-text bg-seekred text-_1626 lg:text-_1826 text-white py-3 px-3 420:px-20 mt-[30px] lg:mt-14 block rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] transition-transform duration-200 ease-in-out hover:scale-95">
            {data.button.text}
          </button>
        </Link>
      )}
    </section>
  );
};

export default ServicesHeroTemplate;
