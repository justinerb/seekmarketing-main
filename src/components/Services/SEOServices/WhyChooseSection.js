import React from "react";
import SectionBG from "../../../images/SectionBG.png";
import { Link } from "gatsby";

const WhyChooseSection = ({ Header, Content }) => {
  return (
    <section
      className="flex flex-col lg:flex-row items-center gap-5 [&_p]:text-_1626 [&_p]:text-white [&_p]:font-poppins [&_a]:text-seekred [&_a]:hover:underline bg-seekblack py-20 px-[30px] 420:px-10 md:px-14 md:py-10 xl:px-20 2xl:px-24 2xl:py-18 3xl:py-20"
      style={{
        backgroundImage: `url(${SectionBG})`,
        backgroundSize: "cover",
      }}
    >
      <h2 className="text-_3646 lg:text-_4656 text-seekred font-farnham-text font-semibold">
        {Header}
      </h2>
      {Content}
    </section>
  );
};

export default WhyChooseSection;
