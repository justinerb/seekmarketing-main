import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

const OurApproach = () => {
  return (
    <section className="bg-seekblack flex flex-col 2xl:flex-row px-10 py-14 lg:px-24 lg:gap-[90px]">
      <div className="lg:basis-1/3 2xl:pt-28 flex flex-col items-center gap-6 2xl:gap-10">
        <h4 className="font-farnham-text text-_4656 text-center lg:text-left text-seekred">
          Our Approach: <br className="hidden 2xl:block" />Data Before Decisions
        </h4>
        <span className="w-full text-white text-center inline-block lg:text-left font-poppins text-_1626 ">
          There’s no one-size-fits-all in CRO. That’s why our conversion
          optimisation services start with insight, not assumption.
        </span>
        <Link to="/contact" target="_self">
          <button className="w-full font-farnham-text text-_1826 bg-seekred text-white py-3 px-20 hidden lg:block rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Get a CRO Consultation Today
          </button>
        </Link>
      </div>
      <div className="1024:basis-2/3 2xl:my-20">
        <div className="grid grid-cols-1 1024:grid-cols-2 lg:grid-rows-2 gap-8">
          {/* Card 1 */}
          <div className="flex flex-col h-full bg-white overflow-hidden shadow-[4px_4px_5px_1px_rgba(255,_255,_255,_0.3)]">
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-start gap-6 mb-6">
                <div className="text-5xl font-bold text-seekred flex-shrink-0">1</div>
                <div className="flex-1">
                  <h2 className="text-_2125 font-bold text-seekred leading-tight mb-6">
                    Full-Site Audit & Behaviour Mapping
                  </h2>
                  <p className="text-gray-800 text-_1626 leading-relaxed mb-6">
                    We analyse how users interact with your site using tools
                    like heatmaps, scroll tracking, funnel visualisation and
                    session recordings. We look for:
                  </p>
                  <ul className="space-y mb-4 list-disc pl-5">
                    <li className="items-start text-_1626">Drop-off points in key funnels</li>
                    <li className="items-start text-_1626">Distractions that interrupt conversion paths</li>
                    <li className="items-start text-_1626">Confusing CTAs or unclear value props</li>
                    <li className="items-start text-_1626">Performance issues across devices</li>
                  </ul>
                  <p className="text-gray-800 leading-relaxed text-_1626">
                    Our team also benchmarks your current performance against
                    industry norms to identify what's underperforming and where
                    opportunity exists.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-auto bg-black">
              <StaticImage src="../../../images/Approach1.png" alt="Full-Site Audit" objectFit="contain" className="w-full" />
            </div>
          </div>
          {/* Card 2 */}
          <div className="flex flex-col h-full bg-white overflow-hidden shadow-[4px_4px_5px_1px_rgba(255,_255,_255,_0.3)]">
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-start gap-6 mb-6">
                <div className="text-5xl font-bold text-seekred flex-shrink-0">2</div>
                <div className="flex-1">
                  <h2 className="text-_2125 font-bold text-seekred leading-tight mb-6">
                    User Intent & Messaging Alignment
                  </h2>
                  <p className="text-gray-800 text-_1626 leading-relaxed mb-6">
                    CRO isn't just technical—it's strategic. We make sure to
                    evaluate your existing messaging and structure to see if it
                    aligns with what your users are looking for. This means
                    assessing everything from headline clarity to offer
                    positioning.
                  </p>
                  <p className="text-gray-800 text-_1626 leading-relaxed mb-6">
                    For example, is your free demo actually easy to access?
                  </p>
                  <p className="text-gray-800 text-_1626 leading-relaxed mb-6">
                    Is your product page answering the top objections?
                  </p>
                  <p className="text-gray-800 text-_1626 leading-relaxed mb-6">
                    These are the gaps we help you close.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-auto bg-black">
              <StaticImage src="../../../images/Approach2.png" alt="User Intent" objectFit="contain" className="w-full" />
            </div>
          </div>
          {/* Card 3 */}
          <div className="flex flex-col h-full bg-white overflow-hidden shadow-[4px_4px_5px_1px_rgba(255,_255,_255,_0.3)]">
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-start gap-6 mb-6">
                <div className="text-5xl font-bold text-seekred flex-shrink-0">3</div>
                <div className="flex-1">
                  <h2 className="text-_2125 font-bold text-seekred leading-tight mb-6">
                    CRO Hypothesis & Testing Plan
                  </h2>
                  <p className="text-gray-800 text-_1626 leading-relaxed mb-6">
                    Once we’ve gathered insights, we build a testing roadmap.
                    Our CRO marketing services include:
                  </p>
                  <ul className="space-y mb-4 list-disc pl-5">
                    <li className="items-start text-_1626">A/B Testing (split testing headlines, CTAs, layouts)</li>
                    <li className="items-start text-_1626">Multivariate Testing (combinations of elements)</li>
                    <li className="items-start text-_1626">Personalised content experiments (based on location, behaviour, or referral source)</li>
                    <li className="items-start text-_1626">Form simplification strategies</li>
                    <li className="items-start text-_1626">UX changes to reduce drop-offs</li>
                  </ul>
                  <p className="text-gray-800 leading-relaxed text-_1626">
                    We test what matters most first, often with quick wins,
                    while planning deeper experiments in parallel, to deliver
                    real and lasting results.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-auto bg-black">
              <StaticImage src="../../../images/Approach3.png" alt="CRO Hypothesis" objectFit="contain" className="w-full" />
            </div>
          </div>
          {/* Card 4 */}
          <div className="flex flex-col h-full bg-white overflow-hidden shadow-[4px_4px_5px_1px_rgba(255,_255,_255,_0.3)]">
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-start gap-6 mb-6">
                <div className="text-5xl font-bold text-seekred flex-shrink-0">4</div>
                <div className="flex-1">
                  <h2 className="text-_2125 font-bold text-seekred leading-tight mb-6">
                    Implementation & Ongoing Optimisation
                  </h2>
                  <p className="text-gray-800 text-_1626 leading-relaxed mb-6">
                    We’re not just consultants. We’re your partners. And we
                    deliver.
                  </p>
                  <p className="text-gray-800 leading-relaxed text-_1626 mb-6">
                    You’ll get clearly defined test plans, implementation
                    support from our dev team (if needed), and rolling monthly
                    insights to show what’s working. After each test, we measure
                    results, refine the experience, and move forward—always
                    focused on continuous improvement.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-auto bg-black">
              <StaticImage src="../../../images/Approach4.png" alt="Implementation" className="w-full" />
            </div>
          </div>
        </div>
      </div>
      {/* CTA Button for mobile */}
      <div className="w-full flex items-center mt-10 justify-center lg:hidden">
        <Link to="/contact" target="_self">
          <button className="font-farnham-text text-_1826 bg-seekred text-white py-3 px-20 mt-6 rounded-2xl shadow-lg shadow-[#6F7B8A] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Get a CRO Consultation Today
          </button>
        </Link>
      </div>
    </section>
  );
};

export default OurApproach;
