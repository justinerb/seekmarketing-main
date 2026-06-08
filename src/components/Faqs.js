import React from "react";
import Accordion from "../components/Accordion";
import { isArray } from "lodash";

const Faqs = ({
  faqData,
  faqTitle = "Frequently Asked Questions",
  subText,
}) => {
  return (
    <section className="xl:max-w-screen-3xl xl:mx-auto py-12 px-8 md:py-20 md:px-28 2xl:px-32 flex flex-col items-center">
      <h2 className="w-full font-farnham-text text-_3646 pb-8 text-left lg:text-center">
        {faqTitle}
      </h2>
      {subText && (
        isArray(subText) ? (
          subText.map((item, index) => (
            <p className="text-_1626 text-seekblack font-poppins text-left lg:text-center max-w-[875px] [&>a]:!text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: item }}></p>
          ))
        ) : (
          <p className="text-_1626 text-seekblack font-poppins text-left lg:text-center max-w-[875px] [&>a]:!text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{ __html: subText }}></p>
        )
      )}
      <Accordion data={faqData} />
    </section>
  );
};

export default Faqs;
