import React from "react";
import { Link } from "gatsby";

const CommonDigitalSection = () => {
  let prevEl = null;
  const onTitleClickHandler = (e) => {
    if (typeof window !== "undefined") {
      let el = e.target.parentNode.parentNode;
      if (prevEl !== null) {
        prevEl.classList.remove("active");
      }
      if (prevEl === el) {
        el.classList.remove("active");
      } else {
        el.classList.add("active");
      }
      prevEl = el;
      console.log(prevEl, e);
    }
  };
  return (
    <section
      className="flex flex-col items-center justify-center w-full py-12 text-_1626
          md:px-10 lg:py-16 xl:max-w-screen-3xl xl:m-auto 1440:px-20"
    >
      <div className="flex-grow px-10 space-y-5 text-center">
        <h6 className="font-farnham-text text-seekblack text-_3646">
          Common Digital Marketing <br className="lg:hidden" />
          Problems We Solve
        </h6>
        <p className="font-poppins text-_1626">
          We know the issues holding businesses
          <span className="hidden lg:inline"> back, and we fix them</span>
        </p>
      </div>

      <div className="services_solutions">
        <div className="solution" onClick={onTitleClickHandler}>
          <div className="space-y-3">
            <h2>SEO Challenges</h2>
            <h6>
              Low visibility in search?
              <br />
              Thin content?
              <br />
              Technical SEO errors stalling your growth?
            </h6>
            <p>
              Our SEO services are built to reverse-engineer what your audience
              is searching for, then optimise your site to match.
            </p>
            <p>
              Whether you’re targeting local clients or international markets,
              we help you climb the rankings and stay there.
            </p>
          </div>
          <Link to="/services/search-engine-optimisation">
            Get Search Engine Optimisation (SEO) Services
          </Link>
        </div>

        <div className="solution" onClick={onTitleClickHandler}>
          <div className="space-x-3">
            <h2>PPC Waste</h2>
            <h6>Sky-high CPCs with nothing to show for it?</h6>
            <p>
              Sky-high CPCs with nothing to show for it? We refine your PPC
              strategy, cutting waste and driving qualified clicks that actually
              convert.
            </p>
            <p>
              Our paid media team builds online marketing campaigns across
              Google, Bing, and other social media sites, optimised to give you
              better returns, not just more impressions.
            </p>
          </div>
          <Link to="/services/pay-per-click">
            Let Us Audit Your Ad Campaigns
          </Link>
        </div>

        <div className="solution" onClick={onTitleClickHandler}>
          <div className="space-x-3">
            <h2>Outdated or Underperforming Websites</h2>
            <h6></h6>
            <p>A beautiful site is useless if it doesn’t convert.</p>
            <p>
              We rebuild underperforming websites and landing pages with one
              goal: turning visitors into buyers.
            </p>
            <p>
              From UX and mobile-friendliness to load speed and CRO, our web and
              analytics teams fix what’s broken and amplify what works.
            </p>
          </div>
          <Link to="/services/web-development-services">
            Get Web Design and Development Services
          </Link>
        </div>

        <div className="solution" onClick={onTitleClickHandler}>
          <div className="space-x-3">
            <h2>Lack of Visibility or Low Brand Trust</h2>
            <h6></h6>
            <p>
              If people don’t know you exist, they can’t buy from you. We solve
              this issue with integrated digital marketing solutions that
              include content marketing, digital PR, and social media strategy.
            </p>
            <p>
              By building authority, trust, and visibility, your audience will
              know you as the go-to choice in your industry.
            </p>
          </div>
          <Link to="/services/digital-pr-services">
            Explore Our Digital Marketing Service Packages
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CommonDigitalSection;
