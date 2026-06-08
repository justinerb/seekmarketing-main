import React from "react";
import { Link } from "gatsby";
import Bg1 from "./../../../images/services-data-bg1.webp";

const MarketingCard = ({ title, text }) => {
  return (
    <div className="w-full 1024:h-[280px] flex flex-col gap-y-2 p-8 bg-white shadow-[5px_5px_3px_0px_rgba(255,_255,_255,_0.3)]">
      <p className="text-_2125 text-seekred text-left">{title}</p>
      <p className="h-[103px] text-seekblack">{text}</p>
    </div>
  );
};

const ApproachSection = () => {
  return (
    <section className="bg-seekblue 3xl:bg-seekblack mb-10 1024:px-6">
      <div className="xl:max-w-screen-3xl xl:m-auto text-_1626">
        <div className="flex flex-col gap-x-12 gap-y-5 3xl:flex-row text-white items-center 3xl:items-start justify-center py-20 px-10 md:px-14 xl:px-14 1440:px-14 2xl:px-16 3xl:px-0">
          <div className="pb-5 text-center xl:text-left w-full 3xl:w-[30%] flex flex-col gap-y-10">
            <h2 className="text-_3646 3xl:text-_4656 3xl:text-seekred font-farnham-text 3xl:mt-20">
              What's Holding Your Content Back?
            </h2>
            <p className="font-poppins text-_1626">
              Even the biggest businesses can struggle to make content marketing
              work, and it usually comes down to a few familiar issues:
            </p>
            <Link to="/contact/">
              <button className="hidden 3xl:block w-full font-farnham-text text-_1826 bg-seekred py-3 px-16 rounded-2xl mx-auto shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
                Get a Content Marketing Consultation
              </button>
            </Link>
          </div>

          <div className="2xl:w-fit pr-3 pb-3 max-h-[480px] 1024:max-h-full overflow-y-auto xl:overflow-y-hidden snap-y snap-mandatory">
            <div
              className="grid grid-cols-1 gap-5 grid-flow-row
              1024:grid-rows-[280px_280px]
              1024:grid-cols-[380px_380px]
              4xl:grid-cols-[409px_409px_409px]"
            >
              <MarketingCard
                title="Strategy isn't Driven by Data"
                text="Without solid analytics, content decisions become guesswork.
                  Many teams rely on outdated assumptions instead of actionable
                  insights, resulting in content that doesn't connect or
                  convert."
              />

              <MarketingCard
                title="Messaging is Inconsistent Across Markets or Brands"
                text="When multiple teams, regions, or agencies are involved, it’s
                  easy for brand voice and messaging to drift. Inconsistent
                  narratives weaken your authority and confuse your audience."
              />

              <MarketingCard
                title="Scaling Quality Content Takes Time and Resources"
                text="Large organisations often have the budget but not the
                  bandwidth. Producing high-quality, on-brand content at volume
                  across multiple platforms and teams quickly becomes a
                  bottleneck."
              />

              <MarketingCard
                title="No Clear View of Performance"
                text="If you can’t track what’s working, you can’t scale it. Many
                  enterprise teams lack the right frameworks and reporting tools
                  to link content to ROI or even engagement."
              />

              <MarketingCard
                title="Content Doesn’t Align with the Full Buyer Journey"
                text="A lot of effort goes into awareness content, but what about
                  decision-stage buyers or post-sale engagement? Without content
                  mapped to each stage, valuable leads fall through the cracks."
              />

              <MarketingCard
                title="Teams Work in Silos"
                text="Marketing, sales, and product teams often have different goals
                  and tools, which leads to duplicated efforts and missed
                  opportunities for collaboration and repurposing."
              />

              <MarketingCard
                title="Distribution is an Afterthought"
                text="Great content won’t perform if it doesn’t reach the right
                  people. Too often, brands invest in creation but neglect
                  strategy when it comes to amplification and delivery."
              />

              <div
                className="hidden w-full h-[280px] 1024:flex flex-col justify-center items-center shadow-[5px_5px_3px_0px_rgba(246,_64,_104,_0.3)]"
                style={{
                  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgb(0, 0, 0, 0.7)), url(${Bg1})`,
                  backgroundSize: "cover",
                }}
              >
                <p className="text-_1626 p-10 text-white">
                  If any of this sounds familiar, you're not alone, and you're
                  not stuck. Our content marketing services are built to solve
                  these exact challenges, combining strategy, production, and
                  performance tracking under one unified plan.
                </p>
              </div>
            </div>
          </div>

          <div className="1024:hidden w-full sm:w-[75%]">
            <button className="w-full font-farnham-text text-_1826 bg-seekred py-3 px-5 rounded-2xl mx-auto shadow-2xl">
              Get a Content Marketing Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
