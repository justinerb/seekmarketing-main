import React, { useEffect, useState } from "react";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

import Layout from "../components/Layout";
import SEO from "../components/SEO/SEO";
import { Breadcrumb } from "../components/Breadcrumb";
import CallToAction from "../components/CallToAction";
import NewsletterSection from "../components/ContactUs/NewsletterSection";

import SmpLightBg from "../images/smp-bg.webp";

export const Head = ({ pageContext }) => (
  <SEO
    title={pageContext?.article?.seo?.seoTitle}
    description={pageContext?.article?.seo?.seoMetaDescription}
    keywords={pageContext?.article?.seo?.focusKeywords}
  />
);

const Article = ({ location, pageContext }) => {
  const page = pageContext?.article;
  const image = getImage(page?.featuredImage?.node);
  const [h2list, setH2List] = useState([]);

  const date_options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    //hour: '', //'2-digit',
    //minute: '', //'2-digit',
    //second: '', //'2-digit',
    //timeZoneName: '', //'short',
  };

  const readingTime = (content) => {
    const text = content;
    const wpm = 225;
    const words = text.trim().split(/\s+/).length;

    return Math.ceil(words / wpm);
  };

  const Meta = {
    author: page?.author?.node?.name,
    date: new Intl.DateTimeFormat("en-US", date_options).format(
      new Date(page?.date)
    ),
    content: page?.content,
    getReadingTime: () => {
      const t = readingTime(Meta.content);

      if (t < 60) {
        return `${t} minute${t > 1 ? "s" : ""}`;
      }

      return `${t} hour${t > 1 ? "s" : ""}`;
    },
  };

  const fetchAllH2 = () => {
    const article = document.getElementById("article-content");
    const h2s = Array.from(article.querySelectorAll("h2")).map((h2) => {
      let text = h2.textContent.replace(/\d[.:)] /g, "").trim();
      let id = text.replace(/[^\w*]/g, "_").toLowerCase();

      const meta = {
        fullText: text,
        text: text.length > 40 ? text.slice(0, 40) + "..." : text,
        id: id.length > 40 ? id.slice(0, 40) : id,
        scrollClickHandler: (event) => {
          event.preventDefault();

          let scroller = document.getElementsByClassName("toc-scroller")[0];
          if (scroller) {
            scroller.scrollTo({
              left: event.target.offsetLeft - 150,
              behavior: "smooth",
            });
          }

          window.scrollTo({
            top: h2.offsetTop - 50,
            behavior: "smooth",
          });
        },
      };

      // Assign h2 ID
      h2.setAttribute("id", meta.id);

      return meta;
    });

    setH2List(h2s);
  };

  useEffect(() => {
    fetchAllH2();
  }, []);

  console.log(location);

  return (
    <Layout
      toc={
        h2list?.length > 0 && (
          <div className="toc-container px-8 xl:px-12 absolute left-0 right-0 pb-0 pt-0">
            <div className="toc-scroller flex flex-row gap-x-2.5 py-3 overflow-x-hidden hover:overflow-x-auto">
              <span className="py-2 pr-5 font-bold">CONTENTS</span>
              {h2list.map((h2) => (
                <a
                  href={`#${h2.id}`}
                  title={h2.fullText}
                  className="px-5 py-2 text-nowrap flex-none rounded-3xl bg-gray-100
                    hover:bg-seekblack hover:text-white mr-2 last:mr-0 select-none"
                  onClick={h2.scrollClickHandler}
                >
                  {h2.text}
                </a>
              ))}
            </div>
          </div>
        )
      }
    >
      <section className="relative">
        <div className="flex flex-col justify-center xl:p-[50px] xl:pt-10 p-5">
          <div className="md:mx-[-20px]">
            <Breadcrumb
              location={location}
              crumbLabel={page?.title}
              className="!px-0 md:!px-5"
            />
          </div>
          <div className="px-0 py-2.5 md:py-5 md:px-[0] flex flex-col md:flex-row justify-evenly">
            <p className="items-start text-_1626 flex-1">
              Written by {Meta.author}
              <p className="font-normal text-sm hidden md:block">
                Reading Time: {Meta.getReadingTime()}
              </p>
            </p>
            <p className="items-end">{Meta.date}</p>
            <p className="font-normal text-sm md:hidden mt-2.5">
              Reading Time: {Meta.getReadingTime()}
            </p>
          </div>
          {/* HERO SECTION */}
          <div className="relative overflow-hidden">
            {/* FEATURED IMAGE HERE */}
            {image ? (
              <GatsbyImage
                alt={page?.title}
                image={image}
                objectPosition="top"
                className="w-full h-full max-w-full max-h-[753px]"
              />
            ) : (
              <div className="w-full h-[753px] bg-seekblack" />
            )}

            <div className="w-full px-[5%] md:py-16 py-5 lg:bg-white lg:opacity-90 lg:absolute relative lg:bottom-[50px]">
              <h1 className="md:text-_5565 text-_3646 text-seekblack text-center font-bold article-head-title">
                {page?.title}
              </h1>
            </div>
          </div>

          {/* ************ */}

          <div
            id="article-content"
            className="md:px-[35px] px-2.5 md:py-[60px] py-5 flex flex-col gap-5"
            dangerouslySetInnerHTML={{ __html: Meta.content }}
          >
            {/* CONTENT HERE */}

            {/* CONTENT END */}
          </div>
        </div>

        <div
          className="text-_1626 p-8 1024:pb-14 1024:px-10 py-14 2xl:px-24 3xl:py-20 3xl:px-28"
          style={{
            backgroundImage: `url(${SmpLightBg})`,
            backgroundSize: "cover",
          }}
        >
          <div className="text-center max-w-[768px] 3xl:max-w-[980px] mx-auto">
            <h2 className="text-_2426 md:text-_3646 text-seekblue font-farnham-text">
              SEO isn't a one-off task - it's an ongoing investment in your
              brand's visibility.
            </h2>
          </div>
        </div>

        <CallToAction to="/contact" />
        <NewsletterSection />

      </section>
    </Layout>
  );
};

export default Article;
