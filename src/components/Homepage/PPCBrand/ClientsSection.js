import React from "react";
import border from "../../../images/border.svg";
import one from "../../../images/BMMUk.png";
import two from "../../../images/BNI.png";
import three from "../../../images/DM+.png";
import four from "../../../images/Dorot Gardens.png";
import five from "../../../images/Homebuilding.png";
import six from "../../../images/MQ.png";

const ClientsSection = ({ header, images }) => {
  return (
    <section className="lg:py-[110px] px-12 py-20">
      <div className="grid text-center">
        <h2 className="text-_3646 text-seekblue text-center font-farnham-text">
          {header ? header : "Our Credentials"}
        </h2>
        <img
          src={border}
          alt=""
          className="h-[2px] w-[60px] mx-auto xl:ml-[47%] my-4"
        ></img>
      </div>
      <div className="grid grid-cols-3 gap-10 xl:flex xl:items-center xl:flex-wrap xl:justify-center mt-8">
        <img src={images ? images[0] : one} alt="" className="lg:h-[100px] 4xl:h-[150px]"></img>
        <img src={images ? images[1] : two} alt="" className="lg:h-[100px] 4xl:h-[150px]"></img>
        <img src={images ? images[2] : three} alt="" className="lg:h-[100px] 4xl:h-[150px]"></img>
        <img src={images ? images[3] : four} alt="" className="lg:h-[100px] 4xl:h-[150px]"></img>
        <img src={images ? images[4] : five} alt="" className="lg:h-[100px] 4xl:h-[150px]"></img>
        <img src={images ? images[5] : six} alt="" className="lg:h-[100px] 4xl:h-[150px]"></img>
      </div>
    </section>
  );
};

export default ClientsSection;
