import React from 'react';
import Accordion from "../Accordion";
import {map} from 'lodash';

const FaqSection = ({ faqData }) => {
  const faq = map(faqData, (item) => {
    return {
      question: item.node?.faqs?.title,
      answer: item.node?.faqs?.description
    };
  });
  return (
    <section className="md:px-14 xl:max-w-screen-3xl xl:mx-auto py-12 px-12 1024:px-14 xl:px-14 xl:py-14 1440:px-20 2xl:px-40">
      <p className="font-farnham-text text-_3646 pb-8 md:text-center lg:text-left">Frequently Asked Questions</p>
      <Accordion data={faq} />
    </section>
  );
};

export default FaqSection;