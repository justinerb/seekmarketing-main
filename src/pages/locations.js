import React from "react";
import { graphql } from "gatsby";
import Layout from "../components/Layout";
import SEO from "../components/SEO/SEO";
import HubHeroSection from "../components/Locations/HubHeroSection";
import PrimaryLocationSection from "../components/Locations/PrimaryLocationSection";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const locations = ({ data }) => {
  const buildSortedLocations = (nodes = [], prefix = "") => {
    const slugify = (s = "") =>
      String(s)
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]/g, "");

    const map = new Map();

    nodes.forEach((node) => {
      const title = node?.title || "";
      const rawSlug =
        node?.slug ??
        node?.featuredImage?.node?.slug ??
        slugify(title) ??
        Math.random().toString(36).slice(2, 8);
      const cleanSlug = slugify(rawSlug);
      const slug = prefix ? `${prefix}/${cleanSlug}` : cleanSlug;

      const locationImage = node?.featuredImage?.node?.gatsbyImage ?? null;

      const children = (node?.wpChildren?.nodes ?? []).map((child) => ({
        locationName: child?.title || "",
        locationSlug: child?.slug ?? slugify(child?.title || ""),
        locationImage: child?.featuredImage?.node?.gatsbyImage ?? null,
      }));

      if (!map.has(slug)) {
        map.set(slug, {
          locationImage,
          locationName: title,
          locationSlug: slug,
          subLocations: children,
        });
      } else {
        const existing = map.get(slug);
        children.forEach((c) => {
          if (
            !existing.subLocations.some(
              (s) => s.locationSlug === c.locationSlug,
            )
          ) {
            existing.subLocations.push(c);
          }
        });
      }
    });

    const result = Array.from(map.values());
    result.forEach((r) =>
      r.subLocations.sort((a, b) =>
        a.locationName.localeCompare(b.locationName),
      ),
    );
    result.sort((a, b) => a.locationName.localeCompare(b.locationName));
    return result;
  };
  const sortedUkList = buildSortedLocations(data?.uk?.nodes, "uk");
  const sortedUsaList = buildSortedLocations(data?.usa?.nodes, "usa");
  return (
    <Layout>
      <HubHeroSection />
      <PrimaryLocationSection
        PrimaryImage={data.manchesterImage.childImageSharp.gatsbyImageData}
        Header={"Digital Marketing Service Locations in the UK"}
        Locations={sortedUkList}
      />
      <PrimaryLocationSection
        PrimaryImage={data.usaImage.childImageSharp.gatsbyImageData}
        Header={"Digital Marketing Service Locations in the USA"}
        Type={"alternative"}
        CardType={2}
        Locations={sortedUsaList}
      />
      {/* <PrimaryLocationSection
        PrimaryImage={data.canadaImage.childImageSharp.gatsbyImageData}
        Header={"Digital Marketing Service Locations in Canada"}
        Locations={tempData}
      /> */}
    </Layout>
  );
};

export default locations;
export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "locations" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
    manchesterImage: file(relativePath: { eq: "manchester.png" }) {
      childImageSharp {
        gatsbyImageData(quality: 100, formats: WEBP)
      }
    }
    usaImage: file(relativePath: { eq: "usa.png" }) {
      childImageSharp {
        gatsbyImageData(quality: 100, formats: WEBP)
      }
    }
    canadaImage: file(relativePath: { eq: "canada.png" }) {
      childImageSharp {
        gatsbyImageData(quality: 100, formats: WEBP)
      }
    }
    uk: allWpLocation(
      filter: {
        terms: { nodes: { elemMatch: { slug: { eq: "uk" } } } }
        parentId: { eq: null }
      }
    ) {
      nodes {
        title
        slug
        featuredImage {
          node {
            gatsbyImage(formats: WEBP, quality: 100, width: 1440)
            title
            slug
          }
        }
        wpChildren {
          nodes {
            ... on WpLocation {
              title
              slug
              featuredImage {
                node {
                  gatsbyImage(formats: WEBP, quality: 100, width: 1440)
                }
              }
            }
          }
        }
      }
    }
    usa: allWpLocation(
      filter: {
        terms: { nodes: { elemMatch: { slug: { eq: "usa" } } } }
        parentId: { eq: null }
        slug: { ne: "usa" }
      }
    ) {
      nodes {
        title
        slug
        featuredImage {
          node {
            gatsbyImage(formats: WEBP, quality: 100, width: 1440)
            title
            slug
          }
        }
        wpChildren {
          nodes {
            ... on WpLocation {
              title
              slug
              featuredImage {
                node {
                  gatsbyImage(formats: WEBP, quality: 100, width: 1440)
                }
              }
            }
          }
        }
      }
    }
    canada: allWpLocation(
      filter: {
        terms: { nodes: { elemMatch: { slug: { eq: "canada" } } } }
        parentId: { eq: null }
      }
    ) {
      nodes {
        title
        slug
        featuredImage {
          node {
            gatsbyImage(formats: WEBP, quality: 100, width: 1440)
            title
            slug
          }
        }
        wpChildren {
          nodes {
            ... on WpLocation {
              title
              slug
              featuredImage {
                node {
                  gatsbyImage(formats: WEBP, quality: 100, width: 1440)
                }
              }
            }
          }
        }
      }
    }
  }
`;

/* 

GraphQL

{
  locations(where: {}) {
    nodes {
      slug
      title
      locationsInner {
        title
        description
      }
      locationTags {
        edges {
          node {
            id
            name
            slug
            parentId
          }
        }
      }
    }
  }
}

*/
