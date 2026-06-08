import React from "react";
import Accordion from "../../Accordion";

const GraphicFAQs = () => {

    const faq = [
        {
          question: 'What is graphic design, and why is it important for my business?',
          answer: 'Graphic design combines images and text to communicate your brand clearly. It’s crucial for standing out, building trust, and connecting with your audience.'
        }, {
          question: 'What types of graphic design services do you offer?',
          answer: 'We offer infographic creation, logo design, social media creatives, branding, ad creatives, presentations, and app design. Each service is designed to help your brand communicate better and drive results.'
        }, {
          question: 'How do you ensure that the designs align with my business goals?',
          answer: 'We start with research and strategy focused on your objectives. Every design choice we make supports your marketing goals and is backed by data.'
        }, {
          question: 'Can you work with businesses in different industries?',
          answer: 'Yes, we tailor our design approach to fit your specific sector and audience. Our experience spans a wide range of industries.'
        }, {
          question: 'How involved will I be in the design process?',
          answer: 'You’ll be part of the process with regular feedback opportunities. This ensures the final design reflects your vision.'
        }, {
          question: 'How do you measure the success of your graphic design work?',
          answer: 'We track engagement, conversion, and brand recognition metrics. You’ll get clear reports showing how design is driving your business forward.'
        }
      ];

    return(
        <section className="py-20 px-12 2xl:px-20">
            <div className="flex flex-col items-center mb-[56px]">
            <span className="text-seekblack font-farnham-text text-_3646 text-center">Frequently Asked Questions</span>
            </div>
            <Accordion data={faq} />
        </section>
    )
}

export default GraphicFAQs