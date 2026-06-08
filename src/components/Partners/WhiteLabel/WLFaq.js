import React from 'react';
import Accordion from "../../Accordion";

const WlFaq = () => {
  const faq = [
    {
      question: 'Will my clients know you’re involved?',
      answer: 'No. We operate fully under your brand, from emails to reports — so your clients experience seamless communication without ever knowing we’re involved.'
    }, {
      question: 'Can you handle high volumes of work?',
      answer: 'Yes. As a full-service white label digital marketing agency, we’re built to scale alongside your agency, handling anything from one-off campaigns to dozens of ongoing accounts.'
    }, {
      question: 'Do I have to commit long-term?',
      answer: 'No - we do require contracts, but not long-term ones. You work with us because we deliver results, not because you’re locked in.'
    }, {
      question: 'How do you keep quality high?',
      answer: 'Our team includes specialists across every channel. Campaigns are data-led, peer-reviewed, and optimised continually to keep your clients seeing strong results'
    }
  ];
  return (
    <section className="xl:max-w-screen-3xl xl:mx-auto py-12 pt-0 px-8 md:py-20 md:pt-0 md:mb-20 md:px-20 2xl:px-32">
      <p className="font-farnham-text text-_3646 pb-8 text-left 3xl:text-center">
        Frequently Asked Questions
      </p>
      <Accordion data={faq} />
    </section>
  );
};

export default WlFaq;