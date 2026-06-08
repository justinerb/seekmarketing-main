import React, { useEffect } from "react";
import Layout from "../components/Layout";
import SEO from "../components/SEO/SEO";
import {
  GatsbyImage,
  getImage,
  getSrc,
  StaticImage,
} from "gatsby-plugin-image";
import { Link } from "gatsby";
import { useExtractColors } from "react-extract-colors";
import { Breadcrumb } from "../components/Breadcrumb";

export const Head = ({ pageContext }) => (
  <SEO
    title={pageContext?.content?.seo?.seoTitle}
    description={pageContext?.content?.seo?.seoMetaDescription}
    keywords={pageContext?.content?.seo?.focusKeywords}
  />
);

const CaseStudiesInner = ({ location, pageContext }) => {
  const page = pageContext?.content;

  // Images
  const logo = getImage(page?.caseStudies?.logo?.node);
  const logoColored = getImage(page?.caseStudies?.logoColored?.node);
  const featuredImage = getImage(page?.featuredImage?.node);
  const caseStudyResult = getImage(page?.caseStudies?.caseStudyResults?.node);
  const imgSrc = getSrc(featuredImage);
  const { dominantColor, darkerColor } = useExtractColors(imgSrc);
  const brandColor = page?.caseStudies?.brandColor;
  const heroVideo = page?.caseStudies?.heroVideo;
  const heroVideoMobile = page?.caseStudies?.heroVideoMobile;

  // Loops
  const industryTags = page?.industryTags?.nodes
    ?.map((tag) => tag.name)
    .join(", ");
  const serviceTags = page?.serviceTags?.nodes
    ?.map((tag) => tag.name)
    .join(", ");

  const lorem =
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.";

  const resultImgToTab = () => {
    const con = document.getElementById("case_study_result_content");
    const images = con.getElementsByTagName("img");
    console.log(images);
    Array.from(images).forEach((imgEl) => {
      imgEl.onclick = (event) => {
        window.open(event.currentTarget.src, "_blank");
      };
    });
  };

  useEffect(() => {
    resultImgToTab();
  }, []);

  //  xl:max-w-screen-3xl xl:mx-auto
  return (
    <Layout>
      <section className="bg-[#6F7B8A2E]">
        <div className="case-studies-container bg-white relative max-w-screen-3xl 3xl:mx-auto pb-10 xl:pb-28">
          <div className="flex flex-col xl:flex-row w-full h-auto bg-[#F4F6F6] xl:pb-2.5">
            <div className="xl:hidden flex flex-row items-center justify-center px-5 py-5 gap-x-5">
              {logoColored ? (
                <GatsbyImage
                  alt="Logo"
                  image={logoColored}
                  objectFit="contain"
                  objectPosition="center right"
                  className="w-[200px] h-[100px]"
                />
              ) : (
                <div
                  style={{ backgroundColor: brandColor || darkerColor }}
                  className="overflow-hidden flex flex-col justify-center rounded-2xl px-5 h-[100px] w-[250px]"
                >
                  {logo ? (
                    <GatsbyImage
                      alt="Logo"
                      image={logo}
                      objectFit="contain"
                      className="h-auto w-auto"
                    />
                  ) : (
                    <h1 className="text-white text-_3040 text-center">
                      {page?.title}
                    </h1>
                  )}
                </div>
              )}
              <div className="font-bold font-farnham-text text-_2131">X</div>
              <StaticImage
                alt="SMP Logo"
                src="../images/Logo.png"
                objectFit="contain"
                className="w-[235px]"
              />
            </div>
            {heroVideo ? (
              <>
                <div className="w-full px-0 py-2.5 hidden xl:block">
                  <div className="px-2.5 xl:p-5 1366:px-10 xl:pb-0">
                    <Breadcrumb location={location} className="!px-0" />
                  </div>
                  <video
                    autoPlay={true}
                    loop
                    muted
                    playsInline={false}
                    className="w-full object-contain"
                  >
                    <source
                      src={heroVideo}
                      type="video/mp4"
                    />
                  </video>
                </div>
                <div className="w-full px-0 py-2.5 block xl:hidden">
                  <div className="px-2.5 xl:p-5 1366:px-10 xl:pb-0">
                    <Breadcrumb location={location} className="!px-0" />
                  </div>
                  <video
                    autoPlay={true}
                    loop
                    muted
                    playsInline={false}
                    className="w-full object-contain"
                  >
                    <source
                      src={heroVideoMobile}
                      type="video/mp4"
                    />
                  </video>
                </div>
              </>
            ) : (
              <div className="w-full px-2.5 xl:p-5 1366:px-10 xl:pb-0">
                <Breadcrumb location={location} className="!px-0" />
                {caseStudyResult && (
                  <div className="w-full h-auto mt-5 mb-5">
                    <GatsbyImage
                      alt="Case Study Result"
                      image={caseStudyResult}
                      objectFit="contain"
                      className="w-full h-full"
                    />
                  </div>
                )}
                <div className="hidden xl:flex flex-col 2xl:flex-row justify-evenly py-10 pt-0 gap-x-12 case-studies">
                  {(page?.caseStudies?.aboutCaseStudy || page?.caseStudies?.caseStudyGoals) && (
                    <div className="w-full space-y-8 mb-8">
                      {page?.caseStudies?.aboutCaseStudy && (
                        <div className="flex flex-col">
                          <h2
                            style={{ backgroundColor: brandColor || dominantColor }}
                            className="px-5 py-3 pt-4 mb-5 text-white text-_2636 font-poppins"
                          >
                            About {page?.title}
                          </h2>
                          <div
                            className="text-_2434"
                            dangerouslySetInnerHTML={{
                              __html:
                                page?.caseStudies?.aboutCaseStudy ||
                                lorem.substring(0, 150),
                            }}
                          ></div>
                        </div>
                      )}
                      {page?.caseStudies?.caseStudyGoals && (
                        <div className="flex flex-col">
                          <h2
                            style={{ backgroundColor: brandColor || dominantColor }}
                            className="px-5 py-3 pt-4 mb-5 text-_2636 text-white font-poppins"
                          >
                            Their Goals
                          </h2>
                          <div
                            className="their-goals text-_2434"
                            dangerouslySetInnerHTML={{
                              __html:
                                page?.caseStudies?.caseStudyGoals ||
                                lorem.substring(0, 150),
                            }}
                          ></div>
                        </div>
                      )}
                    </div>
                  )}
                  {page?.caseStudies?.whatWeDid && (
                    <div className="w-full">
                      <h2
                        style={{ backgroundColor: brandColor || dominantColor }}
                        className="px-5 py-3 pt-4 mb-5 text-_2636 text-white font-poppins"
                      >
                        What We Did
                      </h2>
                      <div
                        className="text-_2434"
                        dangerouslySetInnerHTML={{
                          __html: page?.caseStudies?.whatWeDid,
                        }}
                      ></div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {!heroVideo && page?.caseStudies?.whatWeDid && (
              <>
                <div className="xl:hidden w-full h-[345px]">
                  <GatsbyImage
                    alt="Featured Image"
                    image={featuredImage}
                    objectFit="cover"
                    objectPosition="center"
                    className="w-full h-full"
                  />
                </div>
                <div className="hidden xl:block relative overflow-hidden xl:w-[50%] 1366:w-[400px] h-auto">
                  <GatsbyImage
                    alt="Logo"
                    image={logo}
                    objectFit="contain"
                    className="hidden xl:block !absolute w-auto left-10 top-0 right-10 h-[100px] z-10 mt-12"
                  />
                  <GatsbyImage
                    alt="Featured Image"
                    image={featuredImage}
                    // objectFit="cover"
                    objectPosition="right"
                    className="w-full h-full"
                  />
                </div>
              </>
            )}
          </div>

          <div className="bg-black w-full py-8 px-10">
            <h1 className="  text-white text-_3040 xl:text-_4656 font-farnham-text">
              {page?.title} Project Overview
            </h1>
          </div>

          <div className="flex flex-col xl:flex-row w-full relative px-8 xl:px-10 py-4 gap-x-12">
            <div className="flex-none overflow-hidden relative h-auto xl:w-auto xl:min-w-[400px] 2xl:min-w-[600px]">
              <div className="relative flex flex-col xl:p-8 py-10 text-_1826 xl:bg-opacity-90 xl:bg-fuchsia-950">
                <div
                  style={{ color: brandColor || darkerColor }}
                  className="z-10 xl:!text-white grid grid-cols-2 xl:grid-cols-1 justify-between xl:block"
                >
                  <div className="pb-5">
                    <h3 className="font-poppins"><span className="hidden sm:inline">Client </span>Name:</h3>
                    <p className="!font-bold uppercase">{page?.title}</p>
                  </div>
                  <div className="pb-5">
                    <h3 className="font-poppins"><span className="hidden sm:inline">Client </span>Industry:</h3>
                    <p className="!font-bold uppercase">{industryTags}</p>
                  </div>
                  <div className="pb-5">
                    <h3 className="font-poppins">Services<span className="hidden sm:inline"> Provided</span>:</h3>
                    <p className="!font-bold uppercase">{serviceTags}</p>
                  </div>
                  <div className="pb-5">
                    <h3 className="font-poppins"><span className="hidden sm:inline">Project </span>Duration:</h3>
                    <p className="!font-bold uppercase">
                      {page?.caseStudies?.projectDuration || "---"}
                    </p>
                  </div>
                  <div className="pb-5">
                    <h3 className="font-poppins"><span className="hidden sm:inline">Case Study </span>Trigger Date:</h3>
                    <p className="!font-bold uppercase">
                      {page?.caseStudies?.triggerDate || "---"}
                    </p>
                  </div>
                </div>
                <GatsbyImage
                  alt="Featured Image"
                  image={featuredImage}
                  objectFit="cover"
                  objectPosition="center"
                  className="hidden xl:block flex-none !absolute top-0 left-0 right-0 bottom-0 w-full h-auto -z-[1px]"
                />
              </div>
            </div>

            <div className="w-full case-studies">
              <h2 className="bg-black px-5 py-1 w-full md:w-[360px] text-_3646 !font-farnham-text text-white mb-5">
                The Challenge
              </h2>
              <div
                className="text-_1626"
                dangerouslySetInnerHTML={{
                  __html: page?.caseStudies?.challenge || lorem,
                }}
              ></div>
              <br />
              <h2 className="bg-black px-5 py-1 w-full md:w-[360px] text-_3646 !font-farnham-text text-white mb-5">
                The Strategy
              </h2>
              <div
                className="text-_1626"
                dangerouslySetInnerHTML={{
                  __html: page?.caseStudies?.strategy || lorem,
                }}
              ></div>
            </div>
          </div>

          <div className="w-full flex flex-col xl:flex-row p-8 xl:p-10 gap-x-12 case-studies">
            <div
              className={`w-full ${
                page?.caseStudies?.testimonialContent ? "xl:w-1/2 2xl:w-1/2" : ""
              } 1440:w-auto 3xl:w-auto`}
            >
              <h2 className="bg-black px-5 py-1 w-full md:w-[360px] text-_3646 !font-farnham-text text-white mb-5">
                The Execution
              </h2>
              <div
                className="text-_1626"
                dangerouslySetInnerHTML={{
                  __html: page?.caseStudies?.execution || lorem,
                }}
              ></div>
            </div>
            {page?.caseStudies?.testimonialContent && (
              <div className="pt-10 xl:pt-0 xl:px-0 xl:w-1/2 1440:min-w-[400px] 2xl:w-1/2 3xl:min-w-[537px]">
                <div
                  className="1024:justify-self-center 1024:max-w-[800px] xl:w-auto 2xl:w-auto rounded-2xl p-10 text-white bg-[url('../images/case-study-action-bg.png')]"
                  style={{ backgroundColor: brandColor || dominantColor }}
                >
                  <div
                    className="text-_3040 !font-farnham-text italic !font-normal"
                    dangerouslySetInnerHTML={{
                      __html:
                        page?.caseStudies?.testimonialContent ||
                        '"' + lorem.substring(0, 150) + '"',
                    }}
                  ></div>
                  <p className="text-_1626 text-right font-poppins text-white pt-10">
                    {page?.caseStudies?.testimonialOwner
                      ? `- ${page?.caseStudies?.testimonialOwner}`
                      : ""}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div
            className={`w-full p-8 xl:p-10 xl:pb-0 case-studies mb-14 ${
              !page?.caseStudies?.whatsNext ? "xl:mb-24" : ""
            }`}
          >
            <h2 className="bg-black px-5 py-1 w-full md:w-[360px] text-_3646 !font-farnham-text text-white mb-5">
              The Results
            </h2>
            <div
              id="case_study_result_content"
              className="text-_1626 has-table-content ul-block"
              dangerouslySetInnerHTML={{
                __html: page?.caseStudies?.results || "Nothing Yet...",
              }}
            ></div>
          </div>

          {page?.caseStudies?.whatsNext && (
            <div className="w-full p-8 xl:p-10 mb-14 xl:mb-24 case-studies">
              <h2 className="bg-black px-5 py-1 w-full md:w-[360px] text-_3646 !font-farnham-text text-white mb-5">
                What's Next
              </h2>
              <div
                id="case_study_result_content"
                className="text-_1626 has-table-content ul-block"
                dangerouslySetInnerHTML={{
                  __html: page?.caseStudies?.whatsNext || "Nothing Yet...",
                }}
              ></div>
            </div>
          )}

          <div className="w-full flex flex-col xl:flex-row items-center xl:border xl:border-black">
            <div className="hidden xl:block px-10 bg-white overflow-hidden w-[420px] h-full">
              <StaticImage
                src="../images/SMPLogoBlack.png"
                alt="Seek Logo"
                className="my-5"
                objectFit="contain"
              />
            </div>
            <div className="h-full mb-12 xl:mb-0 xl:py-16 w-full xl:bg-[url('../images/AboutFormbg.png')] xl:text-white text-center flex flex-col items-center justify-center space-y-5">
              <h3 className="py-5 xl:py-0 px-14 text-_3646 !font-farnham-text bg-[url('../images/case-study-action-bg.png')] xl:bg-none">
                Feeling stuck? Let's find your next big move.
              </h3>
              <p className="px-14 font-poppins">
                Every client we serve is unique, but our approach stays grounded
                in one belief: that marketing is a partnership.{" "}
              </p>
              <p className="px-14 font-poppins">
                That’s why we bring the best of our talents to every
                relationship—with clarity, purpose, and the drive to go further
                than expected.
              </p>
              <p className="px-14 font-poppins">
                Partner with a team who sees the big picture—and makes it real.
              </p>
              <br />
              <div className="px-14">
                <Link
                  to="/contact"
                  target="_self"
                  className="inline-block font-farnham-text text-center text-_1826 bg-seekred text-white py-3 px-10 rounded-2xl
                      transform transition-transform duration-200 ease-in-out hover:scale-95
                      shadow-[5px_5px_10px_-2px_#FFFFFFB3]"
                >
                  Let's Start The Conversation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CaseStudiesInner;
