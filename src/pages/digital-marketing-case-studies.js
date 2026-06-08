import React from "react";
import Layout from "../components/Layout";
import { graphql } from "gatsby";
import { map } from "lodash";

import SEO from "../components/SEO/SEO";
import CaseStudyFeatured from "../components/CaseStudies/CaseStudyFeatured";
import CaseStudyListings from "../components/CaseStudies/CaseStudyListings";
import CaseStudyEndBanner from "../components/CaseStudies/CaseStudyEndBanner";
import {getContrastTextColor, getRandomColor} from "../../util";
import {Breadcrumb} from "../components/Breadcrumb";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const CaseStudiesOuter = ({ location, data }) => {
  const industries = map(data.allWpIndustryTag.edges, ({ node }) => ({
    id: node?.id || null,
    title: node?.name || null,
    slug: node?.slug || null,
    color: getRandomColor(),
  }));

  const services = map(data.allWpServiceTag.edges, ({ node }) => ({
    id: node?.id || null,
    title: node?.name || null,
    slug: node?.slug || null
  }));

  const caseStudies = map(data.allWpCaseStudy.edges, ({ node }) => {
    const d = {
      name: node?.title || null,
      subText: node?.caseStudies?.subText || null,
      logo: node?.caseStudies?.logo?.node || null,
      isFeatured: node?.caseStudies?.isFeatured || false,
      caseStudy: node?.caseStudies?.caseStudy || null,
      objectives: node?.caseStudies?.objectives || null,
      solutions: node?.caseStudies?.solutions || null,
      results: node?.caseStudies?.results || null,
      featuredImage: node?.featuredImage?.node || null,
      industries: node?.industryTags?.nodes || null,
      services: node?.serviceTags?.nodes || null,
      slug: node?.slug || null
    };

    d.industries = d.industries.map(ind => {
      const industry = Array.from(industries).find(i => i.id === ind.id);

      if (industry) {
        ind.color = industry?.color;
        ind.textColor = getContrastTextColor(ind?.color);
      }

      return ind;
    });

    return d;
  });

  const featuredCaseStudies = caseStudies.filter(
    (caseStudy) => caseStudy?.isFeatured === true
  );

  console.log(caseStudies);

  return (
    <Layout>
      <section>
        <CaseStudyFeatured data={featuredCaseStudies} />
      </section>
      <Breadcrumb location={location} />
      <section className="bg-white w-full flex flex-col items-center justify-center py-14 px-[35px] lg:px-24">
        <div className="xl:max-w-screen-3xl xl:mx-auto text-seekblack space-y-8 lg:space-y-14">
          <h1 className="font-farnham-text text-center md:max-w-[80%] md:mx-auto text-_4656 lg:text-_5565 font-semibold">
            Seek Marketing Partners’ Digital Marketing Case Studies
          </h1>
          <p className="font-poppins text-_1626">
            A curated library of digital marketing case studies and success stories where
            Seek Marketing Partners’ strategic marketing partnerships have delivered measurable
            growth across industries. Each case study follows the same structure: objectives,
            solutions, results — no fluff, just proof.
          </p>
          <p className="font-poppins text-_1626">
            Our portfolio highlights a range of successful digital marketing campaigns that
            demonstrate how data-driven strategies and creative execution can unlock growth.
            From scaling startups to optimising established brands, these stories show what’s
            possible when businesses partner with a results-first agency.
          </p>
        </div>
      </section>
      <section>
        <CaseStudyListings
          data={caseStudies}
          services={services}
          industries={industries}
        />
      </section>
      <section>
        <CaseStudyEndBanner />
      </section>
    </Layout>
  )
}

export default CaseStudiesOuter;

export const data = graphql`
  query {
    allWpCaseStudy(sort: {title: ASC}) {
      edges {
        node {
          caseStudies {
            caseStudy
            logo {
              node {
                gatsbyImage(height: 100, layout: FULL_WIDTH, quality: 100)
              }
            }
            objectives
            results
            solutions
            subtext
            isFeatured
          }
          featuredImage {
            node {
              gatsbyImage(height: 900, layout: FULL_WIDTH)
            }
          }
          industryTags {
            nodes {
              id
              name
              slug
            }
          }
          serviceTags {
            nodes {
              id
              name
              slug
            }
          }
          title
          slug
        }
      }
    }
    allWpIndustryTag {
      edges {
        node {
          id
          name
          slug
        }
      }
    }
    allWpServiceTag {
      edges {
        node {
          id
          name
          slug
        }
      }
    }
    seo: wpPage(slug: { eq: "digital-marketing-case-studies" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
  }
`;