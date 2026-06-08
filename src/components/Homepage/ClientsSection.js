import React from "react";
import border from "../../images/border.svg";
import one from "../../images/BMMUk.png";
import two from "../../images/BNI.png";
import three from "../../images/DM+.png";
import four from "../../images/Dorot Gardens.png";
import five from "../../images/Homebuilding.png";
import six from "../../images/MQ.png";

const ClientsSection = () => {
  return (
    <section className="lg:py-[110px] px-12 py-20">
      <div className="grid text-center">
        <h2 className="text-_3646 text-seekblue text-center font-farnham-text">
          Our Credentials
        </h2>
        <img
          src={border}
          alt=""
          className="h-[2px] w-[60px] mx-auto lg:ml-[47%] my-4"
        ></img>
      </div>
      <div className="grid grid-cols-3 gap-10 lg:flex lg:justify-between mt-8">
        <img src={one} alt="Black Minds Matter UK logo." className="lg:h-[80px]"></img>
        <img src={two} alt="BNi logo" className="lg:h-[80px]"></img>
        <img src={three} alt="Davies Maguire logo." className="lg:h-[80px]"></img>
        <img src={four} alt="Dorot Gardens logo." className="lg:h-[80px]"></img>
        <img src={five} alt="Homebuilding & Renovating logo." className="lg:h-[80px]"></img>
        <img src={six} alt="Multiquip logo." className="lg:h-[80px]"></img>
      </div>
    </section>
  );
};

export default ClientsSection;
