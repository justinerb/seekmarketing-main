import React from "react";
import Accordion from "../../Accordion";

const KeyFeatures = () => {

    const faq = [
        {
          question: 'Deep Analytics Integration (GA4, Hotjar, Mixpanel)',
          answer: 'We don’t make decisions on hunches. We integrate advanced tools like Google Analytics 4, Hotjar, and Mixpanel to track real user behaviour across your site. From scroll maps to event tracking, we gather granular data that tells us exactly where users are dropping off—and why. This lets us move from assumptions to action, fast.'
        }, {
          question: 'Technical Audit + UX Testing',
          answer: 'Broken forms, slow-loading assets, and hidden mobile bugs silently kill conversions. Our technical audit uncovers the things your dev team might have missed, while our UX testing uncovers friction in the user journey. We look at every interaction through the lens of performance and usability, across browsers, devices, and connection speeds.'
        }, {
          question: 'Full Funnel Visualisation',
          answer: 'We don’t just optimise landing pages—we optimise journeys. Our funnel mapping visualises the entire user path, from first visit to final conversion. That allows us to spot weak links in multi-step processes (like form flows, checkout sequences, and onboarding) and fix the bottlenecks that cost you revenue.'
        }, {
          question: 'Mobile-First Optimisation',
          answer: 'With mobile accounting for the majority of web traffic, poor mobile UX is one of the fastest ways to lose leads. We make sure that we design and test every change with a mobile-first mindset—prioritising load speed, thumb-friendly navigation, responsive elements, and simplified layouts that help your leads stay and convert on smaller screens.'
        }, {
          question: 'High-Velocity Testing Frameworks',
          answer: 'Speed matters. Our high-velocity CRO framework allows us to prioritise, launch, and measure A/B or multivariate tests in rapid cycles. We focus on the tests that deliver the highest potential impact first—so you see meaningful improvements sooner, not six months down the line.'
        }, {
          question: 'Copywriting + Design Support',
          answer: 'Testing without quality creative content will create no meaningful results. Our in-house team creates clean, conversion-focused copy and page design elements that align with your brand while removing friction. We write with clarity and test with purpose—ensuring your message lands and leads take action.'
        }
        , {
          question: 'Custom Dashboards + Reporting',
          answer: 'You shouldn’t need to dig through raw data to see what’s working. We build custom dashboards that surface the KPIs that matter—conversion rate, bounce rate, scroll depth, form completions, revenue per visit, and more. Everything is shared clearly and consistently so you can see the value of our work at a glance.'
        }
      ];

    return(
        <section className="py-20 px-10 lg:px-24">
            <div className="flex flex-col items-center mb-[56px]">
            <span className="text-seekblack font-farnham-text text-_3646 text-center">Key Features of Our CRO Services</span>
            <span className="lg:text-center font-poppins text-_1626 mt-8 max-w-[790px]">Our conversion rate optimisation services are built to deliver clarity, speed, and measurable uplift. Here’s what you can expect when you work with us:</span>
            </div>
            <Accordion data={faq} />
        </section>
    )
}

export default KeyFeatures