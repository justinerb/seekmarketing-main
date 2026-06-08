import React from "react";
import Accordion from "../../Accordion";

const HowToMeasureSuccessFaqSection = () => {
  const faq = [
    {
      question: "Engagement Rate",
      answer:
        "Measures the level of interaction your content receives, indicating how well your audience connects with your brand.",
    },
    {
      question: "Lead Generation",
      answer:
        "Tracks the number of qualified prospects social media drives to your sales funnel.",
    },
    {
      question: "Conversion Rate",
      answer:
        "Calculates how many social media visitors complete desired actions, such as purchases or sign-ups, directly impacting your revenue.",
    },
    {
      question: "Reach and Impressions",
      answer:
        "Reach shows how many unique users have seen your content, while impressions count the total number of times your posts appear in feeds. Together, they reveal the breadth and frequency of your brand’s visibility.",
    },
    {
      question: "Click-Through Rate (CTR)",
      answer:
        "The percentage of users who click on links or calls to action within your posts, signalling how effectively your content drives traffic to your website or landing pages.",
    },
    {
      question: "Customer Sentiment and Brand Mentions",
      answer:
        "We analyse how your brand is perceived by tracking mentions, comments, and overall sentiment on social platforms, helping you manage reputation and identify opportunities for engagement.",
    },
  ];

  return (
    <section className="py-20 px-10 lg:px-24">
      <div className="flex flex-col space-y-5">
        <h2 className="text-seekblack font-farnham-text text-_3646 text-center pb-2">
          How We Measure Success in Social Media Marketing
        </h2>
        <p className="font-poppins text-_1626">
          At Seek Marketing Partners, data and measurable results are at the
          heart of every campaign we deliver. Our strategies focus on clear,
          quantifiable metrics that demonstrate real business impact and support
          your growth objectives.
        </p>
        <p className="font-poppins text-_1626">
          We track key performance indicators, including:
        </p>
      </div>
      <div className="my-5 mb-16">
        <Accordion data={faq} questionColor="text-seekred" />
      </div>
      <div className="space-y-5">
        <p className="font-poppins text-_1626">
          Beyond these metrics, we also analyse reach, video views, and customer
          feedback to gain a comprehensive view of campaign effectiveness. Using
          advanced analytics tools, we provide transparent, regular reporting so
          you can see exactly how social media marketing contributes to your
          business success.
        </p>
        <p className="font-poppins text-_1626">
          We continuously monitor and optimise these metrics to ensure your
          social media marketing delivers measurable growth and maximises return
          on investment.
        </p>
      </div>
    </section>
  );
};

export default HowToMeasureSuccessFaqSection;
