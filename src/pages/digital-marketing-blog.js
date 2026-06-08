import React from "react";
import Layout from "../components/Layout";
import HeroBG from "../images/RectangleBG.png";
import FeaturedArticles from "../components/Articles/FeaturedArticles";
import ArticleListings from "../components/Articles/ArticleListings";
import { graphql } from "gatsby";
import { map } from "lodash";
import SEO from "../components/SEO/SEO";
import {Breadcrumb} from "../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const Articles = ({ location, data }) => {
  const lists = map(data.allWpPost.edges, ({ node }) => ({
    featuredimage: node?.featuredImage?.node || "",
    content: node?.content.substring(0, 200),
    title: node?.title,
    slug: node?.slug,
    date: node?.date,
    category: node?.categories?.nodes[0]?.name || "",
    categoryslug: node?.categories?.nodes[0]?.slug || "",
    seo: node?.seo,
  }));
  const categoryList = map(data.allWpCategory.edges, ({ node }) => ({
    name: node?.name || "",
    id: node?.id || "",
    slug: node?.slug || "",
  }));

  return (
    <Layout>
      <section
        className="lg:flex hidden items-center justify-center w-full h-[152px] px-10 bg-cover"
        style={{ backgroundImage: `url(${HeroBG})` }}
      >
        <h1 className="text-_5546 text-white text-center font-farnham-text">
          Learn From Seek Digital Marketing Blog
        </h1>
      </section>
      <Breadcrumb location={location} crumbLabel="Articles" />
      <section className="">
        <div className="flex lg:flex-row flex-col-reverse items-center lg:justify-between lg:px-[50px] py-[35px]">
          <div className="md:px-0 sm:px-10 px-5 w-full lg:flex-1 lg:self-stretch pt-5 md:py-0 lg:w-1/2">
            <FeaturedArticles data={lists[0]}></FeaturedArticles>
          </div>

          <div
            className="py-10 lg:hidden flex justify-center w-full"
            style={{ backgroundImage: `url(${HeroBG})` }}
          >
            <h2 className="text-_2741 text-white text-center font-farnham-text px-5">
              Learn From Seek Digital Marketing Blog
            </h2>
          </div>

          <div className="flex flex-1 self-stretch flex-col gap-5 px-12 lg:w-1/2">
            <h2 className="text-_3646 text-seekblue font-farnham-text">
              If you're looking for a digital marketing blog that delivers
              clarity, strategy, and actionable insights—you're in the right
              place.
            </h2>
            <p className="text-_1626">
              At Seek Marketing Partners, we built this digital marketing blog
              to serve as your on-demand resource hub. Whether you're scaling
              in-house marketing efforts or seeking fresh inspiration for your
              next campaign, our content is built for real-world
              application—just like our work.
            </p>
            <p className="text-_1626">
              Here, we don’t just share tips. We share perspective. From
              campaign breakdowns to platform updates, our digital marketing
              blog is designed to help you understand the “why” behind what
              works—and what doesn’t.
            </p>
            <p className="text-_1626">What You'll Find</p>
            <ul className="text-_1626 list-disc pl-16">
              <li>
                Digital Marketing Guides: Deep dives into strategy, targeting,
                measurement, and platforms—all tailored to medium to large
                businesses looking to cut through the noise.
              </li>
              <li>
                Digital Marketing Article: Fresh takes on trends, tools, and
                real challenges faced by in-house teams and agency partners
                alike. Our goal? To make complexity digestible and next steps
                obvious.
              </li>
              <li>
                Proven Frameworks & Thought Starters: From high-impact planning
                checklists to creative inspiration—everything here is made for
                marketers who want more than cookie-cutter advice.
              </li>
            </ul>
            <p className="text-_1626">
              Whether you're troubleshooting campaign fatigue, aligning teams on
              strategy, or exploring bold growth moves, the Seek digital
              marketing blog is your compass. No jargon. No empty promises. Just
              real insights from people who've done the work—and still do.
            </p>
          </div>
        </div>
      </section>

      <section className="">
        <ArticleListings
          data={lists.slice(1)}
          categories={categoryList}
        ></ArticleListings>
      </section>
    </Layout>
  );
};

export default Articles;

export const data = graphql`
  query {
    allWpPost(sort: { date: DESC }) {
      edges {
        node {
          author {
            node {
              name
              slug
            }
          }
          slug
          title
          excerpt
          content
          date
          featuredImage {
            node {
              gatsbyImage(width: 462, height: 349, layout: FIXED)
            }
          }
          categories {
            nodes {
              name
              slug
            }
          }
        }
      }
    }
    allWpCategory {
      edges {
        node {
          name
          id
          slug
        }
      }
    }
    seo: wpPage(slug: { eq: "digital-marketing-blog" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;
