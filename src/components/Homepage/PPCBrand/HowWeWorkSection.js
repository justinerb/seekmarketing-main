import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import CallToAction from "../../CallToAction";

import OurApproachVideo from "../../../videos/Home-OurApproach2X.mp4";

const HowWeWorkSection = ({ Header, Content, CTATitle, CTAContent, type = "default", formID, formContent, uniqueFormClass }) => {
  return (
    <>
      <section className="xl:max-w-screen-3xl xl:m-auto">
        <div className="lg:pb-0">
          <div className="px-8 py-20 md:px-10 1024:px-8 lg:px-10 lg:py-10 2xl:my-5 2xl:px-20 flex flex-row gap-10 justify-center items-center">
            <div className="hidden xl:block xl:w-3/6 text-center">
              {/* <StaticImage
                src="../../images/Placeholder.png"
                alt="Placeholder"
                className="xl:min-w-[350px] 1440:min-w-[480px] xl:w-fit"
              /> */}
              <div className="relative mx-auto xl:min-w-[350px] 1440:min-w-[480px] xl:w-fit xl:min-h-[350px] 1440:min-h-[480px] xl:h-fit">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute top-0 left-0 w-full h-full object-contain"
                >
                  <source src={OurApproachVideo} type="video/mp4" />
                </video>
              </div>
            </div>
            <div className="flex-grow flex flex-col h-full w-full px-5 lg:px-0">
              <h2 className="text-_3646 font-farnham-text text-seekblue text-center xl:text-left">
                {Header
                  ? Header
                  : "Our Approach: Data-Driven Digital Marketing That Gets Results"}
                <span className="mt-2 mb-10 h-[2px] w-[60px] block bg-seekblue mx-auto xl:mx-0"></span>
              </h2>
              {Content ? (
                Content
              ) : (
                <>
                  <p className="font-poppins text-_1626 mb-6">
                    At Seek Marketing Partners, we don't use the same plan for
                    every business. We make a special plan just for you.
                  </p>
                  <h3 className="text-_2434 mb-6 font-farnham-text text-seekblue text-left">
                    How We Work, Step by Step:
                  </h3>
                  <div className="mb-6">
                    <p className="text-_2125 pb-3">
                      Step 1: Initial Consultation
                    </p>
                    <p className="font-poppins text-_1626">
                      Here we learn about your business, what you want to
                      achieve, and what problems you're facing.
                    </p>
                  </div>
                  <div className="mb-6">
                    <p className="text-_2125 pb-3">
                      Step 2: Bespoke Plan Development
                    </p>
                    <p className="font-poppins text-_1626">
                      Next, we create a unique digital marketing plan just for
                      you, based on what we learned at the consultation.
                    </p>
                  </div>
                  <div className="mb-6">
                    <p className="text-_2125 pb-3">Step 3: Plan Enactment</p>
                    <p className="font-poppins text-_1626">
                      This is where we ‘do the work’, with our team using the
                      best tools and methods to put your plan into action.
                    </p>
                  </div>
                  <div className="mb-6">
                    <p className="text-_2125 pb-3">
                      Step 4: Iterative, incremental improvement
                    </p>
                    <p className="font-poppins text-_1626">
                      We closely monitor how things are performing, proposing
                      changes to the approach as we see opportunities to improve
                      your results.
                    </p>
                  </div>
                  <div className="mb-6">
                    <p className="text-_2125 pb-3">Step 5: Regular Updates</p>
                    <p className="font-poppins text-_1626">
                      We give you detailed reports so you always know how your
                      digital marketing is doing.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      {CTATitle ? (
        <>
          {(type === "FORM" && formID && formContent) ? (
            <CallToAction
              to={"FORM"}
              formID={formID}
              formContent={formContent}
              uniqueFormClass={uniqueFormClass}
            >
              <div className="text-_1626 self-center">
                <p className="text-_2434 lg:text-_3545 font-farnham-text pb-1">
                  {CTATitle}
                </p>
                <p>{CTAContent}</p>
              </div>
            </CallToAction>
          ) : (
            <CallToAction to={"/contact"}>
              <div className="text-_1626">
                <p className="text-_2434 lg:text-_3545 font-farnham-text pb-1">
                  {CTATitle}
                </p>
                <p>{CTAContent}</p>
              </div>
            </CallToAction>
          )}
        </>
      ) : (
        <CallToAction to="/contact" />
      )}
    </>
  );
};

export default HowWeWorkSection;
