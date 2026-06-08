import React from 'react';
import Accordion from "../../Accordion";

const DataFaqSection = () => {
  const faq = [
    {
      question: 'What exactly does a data science marketing agency do?',
      answer: 'We turn marketing data into business intelligence. As a data science marketing agency, we go beyond basic reporting using advanced analytics, machine learning, and modelling to uncover actionable insights. Our goal? Smarter decisions, sharper targeting, and measurable growth.'
    }, {
      question: 'How is this different from traditional marketing analytics?',
      answer: 'Traditional analytics shows you what happened. But data science shows you what to do next. Through predictive modelling and prescriptive analytics, we help you forecast trends, personalise campaigns, and make confident, data-driven moves.'
    }, {
      question: 'Do I need a huge dataset to get started?',
      answer: 'Not at all. Whether you’re starting from scratch or sitting on years of untapped data, we meet you where you are. Our digital marketing analytics services include setting up proper tracking, integrating platforms, and building the infrastructure you need, one step at a time.'
    }, {
      question: 'When can I expect to see results?',
      answer: 'Some wins, like better tracking and clearer reporting, happen fast. More advanced strategies like AI-driven personalisation or predictive analytics typically show ROI within 3–6 months. We deliver value early and build momentum from there.'
    }, {
      question: 'How do you measure success in data-driven marketing?',
      answer: 'We tie everything to your business goals, not vanity metrics. Think: lower acquisition costs, higher conversion rates, improved customer lifetime value, and stronger ROI. With our data-driven marketing analytics, every insight has a purpose.'
    }, {
      question: 'Which industries do you work with?',
      answer: 'We partner with ambitious brands across e-commerce, B2B tech, finance, healthcare, retail, and beyond. If you have customers and data, our marketing data science consulting can help you unlock growth, no matter the industry.'
    }
  ];
  return (

    <section className="py-20 px-10 lg:px-24">
      <div className="flex flex-col items-center mb-[56px]">
        <span className="text-seekblack font-farnham-text text-_3646 text-center">Frequently Asked Questions</span>
      </div>
      <Accordion data={faq} />
    </section>
  );
};

export default DataFaqSection;