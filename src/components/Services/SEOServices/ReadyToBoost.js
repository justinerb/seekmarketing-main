import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";
import DynamicImage from "../../DynamicImage";

const ReadyToBoost = ({ Header, Content, Image, ImageBank }) => {
  return (
    //
    <section className="flex flex-col items-center py-10 px-[30px] 420:px-10 md:px-14 md:py-10 xl:px-20 2xl:px-24 2xl:py-18 3xl:py-20 3xl:pb-0 [&>a]:!text-seekred [&>a]:hover:!underline">
      {/* gap-y-5 gap-x-[70px] */}
      <div className="flex flex-col lg:flex-row 420:gap-y-5 bg-seekblue">
        <div className="max-w-full lg:max-w-[477px] w-full">
          <DynamicImage
            src={Image}
            images={ImageBank}
            alt={Header}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex items-center p-6 420:py-12 420:px-10 lg:px-16 w-full">
          <div className="flex flex-col gap-[30px] max-w-[737px] w-full">
            <h2 className="text-_3646 text-white font-farnham-text">
              {Header}
            </h2>
            {Content}
          </div>
        </div>
      </div>
      {/* <div className="my-10 2xl:my-18 3xl:my-20 3xl:mb-0 max-w-[1342px]">
        <StaticImage
          src="../../images/1_Search Engine_Optimisation_That_Drives_Real_Business_Growth.webp"
          alt="Placeholder"
          objectFit="cover"
          imgClassName="w-full h-full"
        />
      </div> */}
    </section>
  );
};

export default ReadyToBoost;
