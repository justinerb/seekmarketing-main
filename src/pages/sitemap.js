import React from "react";
import Layout from "../components/Layout";
import SEO from "../components/SEO/SEO";
import { graphql, Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const sitemap = ({ data }) => {
  const heroImage = getImage(data?.allFile?.nodes[0]);
  return (
    <Layout>
      <section className="h-40 w-full flex justify-center items-center relative overflow-hidden">
        <div className="absolute top-0 left-0 h-full w-full">
          <GatsbyImage
            image={heroImage}
            alt={"Sitemap background image"}
            className={"!h-full"}
            objectFit="cover"
          />
        </div>
        <h1 className="font-farnham-text text-white text-_3646 lg:text-_5565 relative">
          Sitemap
        </h1>
      </section>
      <section className="flex justify-center p-5 md:p-10 lg:p-20">
        <div className="max-w-[1440px] w-full">
          {/* ROW 1 Home */}
          <div className="py-5 border-b border-seekblue">
            <h2 className="w-fit">
              <Link
                to="/"
                className="text-_2030 text-seekred font-farnham-text font-bold"
              >
                Home
              </Link>
            </h2>
          </div>
          {/* ROW 2 About Us */}
          <div className="py-5 border-b border-seekblue">
            <h2 className="w-fit">
              <Link
                to="/about"
                className="text-_2030 text-seekred font-farnham-text font-bold"
              >
                About
              </Link>
            </h2>
          </div>
          {/* ROW 3 Services */}
          <div className="py-5 grid grid-cols-4 gap-y-5 border-b border-seekblue">
            <h2 className="w-fit">
              <Link
                to="/digital-marketing-services"
                className="text-_2030 text-seekred font-farnham-text font-bold"
              >
                Services
              </Link>
            </h2>
            <ul className="flex flex-col">
              <li>
                <Link
                  to="/services/search-engine-optimisation"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  SEO Services
                </Link>
              </li>
            </ul>
            <ul className="flex flex-col gap-1">
              <li>
                <Link
                  to="/services/search-engine-optimisation/ecommerce-seo"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Ecommerce SEO services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/search-engine-optimisation/organic-seo"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Organic SEO Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/search-engine-optimisation/national-seo"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  National SEO Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/search-engine-optimisation/global-seo"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Global SEO Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/search-engine-optimisation/local-seo"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Local SEO Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/search-engine-optimisation/enterprise-seo"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Enterprise SEO Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/search-engine-optimisation/seo-consulting"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  SEO Consulting Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/search-engine-optimisation/outsource-seo"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Outsource SEO Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/search-engine-optimisation/managed-seo"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Managed SEO Services
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Mobile SEO Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/search-engine-optimisation/on-page-seo"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  On Page SEO
                </Link>
              </li>
              <li>
                <Link
                  to="/services/search-engine-optimisation/off-page-seo"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Off Page SEO
                </Link>
              </li>
              <li>
                <Link
                  to="/services/search-engine-optimisation/technical-seo"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Technical SEO
                </Link>
              </li>
            </ul>
            <div>{/* SPACER DIV */}</div>
            <div>{/* SPACER DIV */}</div>
            <ul className="flex flex-col">
              <li>
                <Link
                  to="/services/pay-per-click"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  PPC Services
                </Link>
              </li>
            </ul>
            <ul className="flex flex-col gap-1">
              <li>
                <Link
                  to="/services/pay-per-click/google-ads-management"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Google Ads Management
                </Link>
              </li>
              <li>
                <Link
                  to="/services/pay-per-click/bing-advertising"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Bing Ads Management
                </Link>
              </li>
              {/* <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Remarketing / Retargeting Services
                </Link>
              </li> */}
              <li>
                <Link
                  to="/services/pay-per-click/facebook-advertising"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Facebook Advertising
                </Link>
              </li>
              <li>
                <Link
                  to="/services/pay-per-click/linkedin-advertising"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Linkedin Advertising
                </Link>
              </li>
              <li>
                <Link
                  to="/services/pay-per-click/tiktok-advertising"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Tiktok Advertising
                </Link>
              </li>
              <li>
                <Link
                  to="/services/pay-per-click/instagram-advertising"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Instagram Advertising
                </Link>
              </li>
              {/* <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Pinterest Advertising
                </Link>
              </li> */}
              {/* <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Snapchat Advertising
                </Link>
              </li> */}
              <li>
                <Link
                  to="/services/pay-per-click/ppc-consultancy"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  PPC Consultancy
                </Link>
              </li>
            </ul>
            <div>{/* SPACER DIV */}</div>
            <div>{/* SPACER DIV */}</div>
            <ul className="flex flex-col">
              <li>
                <Link
                  to="/services/graphic-design-services"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Graphics Design Services
                </Link>
              </li>
            </ul>
            <ul className="flex flex-col gap-1">
              <li>
                <Link
                  to="/services/graphic-design-services/branding"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Branding Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/graphic-design-services/logo-creation"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Logo Creation
                </Link>
              </li>
              <li>
                <Link
                  to="/services/graphic-design-services/ad-creatives"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Ad creatives services
                </Link>
              </li>
            </ul>
            <div>{/* SPACER DIV */}</div>
            <div>{/* SPACER DIV */}</div>
            <ul className="flex flex-col">
              <li>
                <Link
                  to="/services/web-development-services"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Web Design & Web Development
                </Link>
              </li>
            </ul>
            <ul className="flex flex-col gap-1">
              {/* <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Responsive Web Design
                </Link>
              </li> */}
              <li>
                <Link
                  to="/services/web-development-services/custom-web-design"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Custom Web Design
                </Link>
              </li>
              <li>
                <Link
                  to="/services/web-development-services/ecommerce-web-design"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Ecommerce Web Design
                </Link>
              </li>
              {/* <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Maintenance and Support
                </Link>
              </li> */}
              {/* <li>
                <Link
                  to="/ecommerce-web-development"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Ecommerce Web Development
                </Link>
              </li> */}
              <li>
                <Link
                  to="/services/web-development-services/website-speed-optimisation"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Website Speed Optimization
                </Link>
              </li>
              {/* <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  SEO/Website Migration
                </Link>
              </li> */}
              <li>
                <Link
                  to="/services/web-development-services/shopify"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Shopify Web Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/web-development-services/wordpress"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Wordpress Web Development
                </Link>
              </li>
              <li>
                <Link
                  to="/services/web-development-services/magento"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Magento Web Development
                </Link>
              </li>
              {/* <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Wix Web Development
                </Link>
              </li> */}
              {/* <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Gatsby Web Development
                </Link>
              </li> */}
              {/* <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Joomla Web Development
                </Link>
              </li> */}
            </ul>
            <div>{/* SPACER DIV */}</div>
            <div>{/* SPACER DIV */}</div>
            <ul className="flex flex-col">
              <li>
                <Link
                  to="/services/email-marketing-services"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Email Marketing Services
                </Link>
              </li>
            </ul>
            <ul>{/* SPACER UL */}</ul>
            <div>{/* SPACER DIV */}</div>
            <div>{/* SPACER DIV */}</div>
            <ul className="flex flex-col">
              <li>
                <Link
                  to="/services/social-media-marketing-services"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Social Media Marketing Services
                </Link>
              </li>
            </ul>
            <ul>{/* SPACER UL */}</ul>
            <div>{/* SPACER DIV */}</div>
            <div>{/* SPACER DIV */}</div>
            <ul className="flex flex-col">
              <li>
                <Link
                  to="/services/content-marketing-services"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Content Marketing
                </Link>
              </li>
            </ul>
            <ul className="flex flex-col gap-1">
              {/* <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Copywriting
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Content Writing
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  Video Marketing
                </Link>
              </li> */}
            </ul>
            <div>{/* SPACER DIV */}</div>
            <div>{/* SPACER DIV */}</div>
            <ul className="flex flex-col">
              <li>
                <Link
                  to="/services/data-science-marketing-agency"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Data Science & Analytics
                </Link>
              </li>
            </ul>
            <ul>{/* SPACER UL */}</ul>
            <div>{/* SPACER DIV */}</div>
            <div>{/* SPACER DIV */}</div>
            <ul className="flex flex-col">
              <li>
                <Link
                  to="/services/conversion-rate-optimisation-services"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Conversion Rate Optimisation
                </Link>
              </li>
            </ul>
            <ul>{/* SPACER UL */}</ul>
            <div>{/* SPACER DIV */}</div>
            <div>{/* SPACER DIV */}</div>
            <ul className="flex flex-col">
              <li>
                <Link
                  to="/services/digital-pr-services"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Digital PR
                </Link>
              </li>
            </ul>
            <ul>{/* SPACER UL */}</ul>
            <div>{/* SPACER DIV */}</div>
            <div>{/* SPACER DIV */}</div>
            <ul className="flex flex-col">
              <li>
                <Link
                  to="/services/white-label-digital-marketing"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  White Label Services
                </Link>
              </li>
            </ul>
            <ul className="flex flex-col gap-1">
              <li>
                <Link
                  to="/services/white-label-digital-marketing/seo"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  White Label SEO Services
                </Link>
              </li>
              <li>
                <Link
                  to="/services/white-label-digital-marketing/ppc"
                  className="text-_1626 text-seekred font-farnham-text font-bold"
                >
                  White Label PPC Services
                </Link>
              </li>
            </ul>
          </div>
          {/* ROW 4 Case Studies */}
          <div className="py-5 border-b border-seekblue">
            <h2 className="w-fit">
              <Link
                to="/digital-marketing-case-studies"
                className="text-_2030 text-seekred font-farnham-text font-bold"
              >
                Case Studies
              </Link>
            </h2>
          </div>
          {/* ROW 5 Articles */}
          <div className="py-5 grid grid-cols-4 gap-y-10 border-b border-seekblue">
            <h2 className="w-fit text-_2030 text-seekred font-farnham-text font-bold">
              Articles
            </h2>
            <ul className="flex flex-col gap-1">
              <li>
                <Link
                  to="/digital-marketing-blog"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  News Room
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Question and Answers
                </Link>
              </li>
            </ul>
          </div>
          {/* ROW 6 Industries */}
          {/* <div className="py-5 grid grid-cols-4 gap-y-10 border-b border-seekblue">
            <h2 className="w-fit">
              <Link
                to="/industries"
                className="text-_2030 text-seekred font-farnham-text font-bold"
              >
                Industries
              </Link>
            </h2>
            <ul className="flex flex-col gap-1">
              <li>
                <Link
                  to="/industries/accountants"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Accountants
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/architects"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Architects
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/charity-and-non-profit"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Charity and Non-Profit
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/education"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Education
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/fashion"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Fashion
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/hospitality"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Hospitality
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/jewellery"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Jewellery
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/manufacturers"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Manufacturers
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/real-estate"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Real Estate
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/roofing"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Roofing
                </Link>
              </li>
              <li>
                <Link
                  to="/industries/small-business"
                  className="text-_1626 text-seekblue font-farnham-text font-bold"
                >
                  Small Business
                </Link>
              </li>
            </ul>
          </div> */}
          {/* ROW 7 Contact */}
          <div className="py-5 grid grid-cols-4 gap-y-10 border-b border-seekblue">
            <h2 className="w-fit">
              <Link
                to="/contact"
                className="text-_2030 text-seekred font-farnham-text font-bold"
              >
                Contact
              </Link>
            </h2>
          </div>
          {/* ROW 8 Privacy Policy */}
          <div className="py-5 grid grid-cols-4 gap-y-10 border-b border-seekblue">
            <h2 className="w-fit">
              <Link
                to="/privacy-policy"
                className="text-_2030 text-seekred font-farnham-text font-bold"
              >
                Privacy Policy
              </Link>
            </h2>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default sitemap;

export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "sitemap" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
    allFile(filter: { relativePath: { eq: "AboutFormbg.png" } }) {
      nodes {
        childImageSharp {
          gatsbyImageData(quality: 80, formats: WEBP)
        }
      }
    }
  }
`;
