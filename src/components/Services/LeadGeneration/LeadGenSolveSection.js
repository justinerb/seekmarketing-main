import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

const LeadCard = ({ number, title, text, children }) => {
  return (
    <div className="mb-1 w-full h-[780px] xl:w-[385px] xl:h-[740px] flex flex-col bg-white items-end justify-between shadow-[5px_5px_3px_0px_rgba(255,_255,_255,_0.3)]">
      <div className="flex flex-row h-full items-start text-seekred">
        {number && (
          <p className="font-farnham-text text-_4656 px-6 py-5 font-bold">
            {number}
          </p>
        )}
        {title && text && (
          <div className="py-5 pr-5 h-[250px] 1024:h-[330px]">
            <p className="text-_2125 py-5">{title}</p>
            <p className=" text-seekblack font-poppins text-_1626">{text}</p>
          </div>
        )}
      </div>
      <div className="h-full min-h-[200px] max-h-[350px] overflow-hidden">
        {children}
      </div>
    </div>
  );
};

const LeadGenSolveSection = () => {
  return (
    <section className="bg-seekblack mb-10">
      <div className="xl:max-w-screen-3xl xl:m-auto text-_1626">
        <div className="flex flex-col 3xl:flex-row text-white items-center 3xl:items-start justify-center py-20 px-10 md:px-14 xl:px-20 1440:px-14 2xl:px-28 3xl:px-0 gap-x-12 gap-y-5">
          <div className="pb-5 text-center xl:text-left w-full 3xl:w-[30%] flex flex-col gap-y-10">
            <h2 className="text-_3646 3xl:text-_4656 font-farnham-text 3xl:mt-20">
              The Problems Our Lead Gen Services Solve
            </h2>
            <p className="font-poppins text-_1626">
              At Seek Marketing Partners, our lead generation services are built
              to eliminate these roadblocks, so you can stop chasing dead ends
              and start building predictable, revenue-driving momentum.
            </p>
            <Link to="/contact/">
              <button className="hidden 3xl:block w-full font-farnham-text text-_1826 bg-seekred py-3 px-16 rounded-2xl mx-auto shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                Get a LeadGen Consultation Today
              </button>
            </Link>
          </div>
          <div className="2xl:w-fit pr-3 pb-3 1024:max-h-full overflow-y-hidden snap-y snap-mandatory ">
            {/*1024:grid-rows-[324px_324px] 1024:grid-cols-[409px_409px_409px]*/}
            <div
              className="grid grid-cols-1 pb-3 gap-5 grid-flow-row
                  1024:grid-cols-[409px_409px]
                  xl:grid-cols-[385px_385px]
                  4xl:grid-cols-2"
            >
              <LeadCard
                key={1}
                number="1"
                title="Ineffective Lead Quality"
                text="Many businesses waste time on leads that don't turn into customers. We focus on finding people
                      who are really interested in what you're selling. We use smart targeting and scoring to identify
                      the best leads, so your sales team doesn't waste time on people who aren't likely to buy."
              >
                <StaticImage
                  src="../../../images/ineff-lead-quality-image.webp"
                  alt="#"
                  objectFit="cover"
                  objectPosition="center"
                  className="w-full h-full"
                />
              </LeadCard>

              <LeadCard
                key={2}
                number="2"
                title="Lack of Scalability"
                text="As your business grows, you’ll need more leads. Our services can grow with you. We use flexible
                      strategies that can be quickly adjusted as your business grows or your market changes. This way,
                      you always have an effective way to get new leads, no matter how big your business becomes."
              >
                <StaticImage
                  src="../../../images/unscalability-image.webp"
                  alt="#"
                  objectFit="contain"
                  objectPosition="center"
                  className="w-full h-full bg-[#e8e8e6]"
                />
              </LeadCard>

              <LeadCard
                key={3}
                number="3"
                title="Inconsistent Lead Flow"
                text="It's hard when you sometimes have too many leads and suddenly, you just get not a lot of leads,
                      at all. To avoid this, we create strategies to give you a steady stream of leads. We use different
                      methods to find leads so you're not relying on just one source. This helps keep your sales team
                      busy with good leads all the time."
              >
                <StaticImage
                  src="../../../images/lead-flow-image.webp"
                  alt="#"
                  objectFit="cover"
                  objectPosition="center"
                  className="w-full h-full"
                />
              </LeadCard>

              <div className="hidden w-full h-[780px] mb-1 xl:w-[385px] xl:h-[740px] 1024:flex flex-col bg-white items-center justify-center p-10 shadow-[5px_5px_3px_0px_rgba(255,_255,_255,_0.3)]">
                <p className="text-_2125 py-5 text-seekred">
                  We don't just promise results—we deliver them.
                </p>
                <p className="py-5 text-seekblack font-poppins text-_1626">
                  Our data-driven strategies and continuous optimisation ensure
                  that your lead generation efforts yield the highest return on
                  investment. Explore our case studies to see how Seek Marketing
                  Partners has transformed businesses like yours through
                  effective lead generation strategies.
                </p>
                <Link
                  to="/digital-marketing-case-studies/"
                  className="font-farnham-text bg-seekdarkerblue mt-10 py-3 px-10 rounded-2xl mx-auto shadow-[5px_5px_3px_0px_rgba(0,_0,_0,_0.3)] transform transition-transform duration-200 ease-in-out hover:scale-95"
                >
                  Check Out Our Case Studies
                </Link>
              </div>
            </div>
          </div>

          <div className="1024:hidden w-full sm:w-[75%]">
            <Link to="/contact" target="_self">
              <button className="w-full font-farnham-text text-_1826 bg-seekred py-3 px-5 rounded-2xl mx-auto shadow-2xl transform transition-transform duration-200 ease-in-out hover:scale-95">
                Get a LeadGen Consultation Today
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadGenSolveSection;
