import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

const AboutSmpSection = () => {
  return (
    <section className="xl:max-w-screen-3xl xl:m-auto">
      <div className="bg-gray-100 xl:bg-white">
        <div className="px-12 py-16 xl:pb-0 xl:px-20 text-seekblue">
          <h1 className="text-_3646 xl:text-_4656 2xl:text-_5565 font-farnham-text text-center mb-10">
            A digital agency in the UK that grows with you—
            <br className="hidden md:block" />
            because we’ve grown the same way.
          </h1>
          <p className="text-_2636 text-center mb-5">
            We’re an award-winning digital agency in the UK, trusted by in-house
            teams and chosen by decision-makers. Seek is where expertise meets
            execution.
          </p>
        </div>
      </div>
      <div className="px-12 py-16 xl:px-20 4xl:px-0">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 justify-center items-center">
          <div className="hidden xl:flex xl:items-center place-content-center">
            <StaticImage
              src="../../images/AboutImage1.png"
              alt="Placeholder"
              className="lg:w-fit"
            />
          </div>
          <div className="flex-grow flex flex-col justify-center h-full w-full gap-y-8 xl:text-_1626 3xl:text-_1826">
            <h2 className="text-_3545 text-center lg:text-left font-farnham-text text-seekblue">
              About Seek Marketing Partners
              <span className="mt-2 h-[2px] w-[60px] m-auto lg:mx-0 block bg-seekblue"></span>
            </h2>
            <p>
              Seek Marketing Partners began with a solo freelancer’s journey,
              which grew into a team of 28 working across four continents.
              Collaboration shaped us from day one, as we partnered with trusted
              specialists and delivered results that drew interest from larger
              firms and ambitious brands.
            </p>
            <p>That step changed our path for good.</p>
            <p>
              Today, we are a digital agency in the UK that acts as a true
              digital marketing agency partner. We are problem solvers,
              navigators, and builders of clear plans that turn strategy into
              measurable outcomes.
            </p>
            <p>
              When a company is stuck or the vision does not match the numbers,
              they call us. We bring clarity to confusion, structure to chaos,
              and momentum to stalled pipelines.
            </p>
            <p>
              As a B2B digital marketing agency in the UK, we combine analytics
              and specialised content to move real business metrics.
            </p>

            {/* <div className="mt-14 mb-5">
              <Link
                to={"#"}
                className="font-farnham-text bg-seekblack text-white text-center mx-auto w-fit py-4 px-28 block
          rounded-2xl shadow-[6px_6px_5px_0px_rgba(0,0,0,0.5)] hover:bg-seekred"
              >
                Meet the Team
              </Link>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSmpSection;
