const isProduction = process.env.GATSBY_PRODUCTION === "true";
const path = require("path");
exports.createPages = async ({ graphql, actions }) => {
  const path = require("path");
  const redirectTemplate = path.resolve(`./src/templates/redirect.js`);
  const normalizeRedirectPath = (value = "/") => {
    if (value === "/") return value;
    return value.endsWith("/") ? value : `${value}/`;
  };
  actions.createSlice({
    id: `header`,
    component: require.resolve(`./src/components/Header.js`),
  });

  actions.createSlice({
    id: `footer`,
    component: require.resolve(`./src/components/Footer.js`),
  });

  const { createPage, createRedirect } = actions;

  const redirects = require("./redirects.json");
  const redirectMap = new Map(
    redirects.map((redirect) => [
      normalizeRedirectPath(redirect.fromPath),
      redirect.toPath,
    ]),
  );

  redirects.forEach((redirect) => {
    return createPage({
      path: normalizeRedirectPath(redirect.fromPath),
      component: redirectTemplate,
      context: {
        toPath: redirect.toPath,
      },
    });
  });

  //start template

  const case_studies_inner = await graphql(`
    {
      allWpCaseStudy {
        edges {
          node {
            id
            title
            slug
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
            seo {
              seoTitle
              seoMetaDescription
              focusKeywords
            }
            caseStudies {
              brandColor
              subtext
              strategy
              solutions
              results
              aboutCaseStudy
              projectDuration
              testimonialContent
              testimonialOwner
              triggerDate
              whatWeDid
              objectives
              challenge
              caseStudyGoals
              caseStudy
              aboutCaseStudy
              isFeatured
              execution
              whatsNext
              heroVideo
              heroVideoMobile
              caseStudyResults {
                node {
                  gatsbyImage(layout: FULL_WIDTH, height: 1200)
                }
              }
              logo {
                node {
                  gatsbyImage(layout: FULL_WIDTH, height: 1200)
                }
              }
              logoColored {
                node {
                  gatsbyImage(layout: FULL_WIDTH, height: 168)
                }
              }
            }
            featuredImage {
              node {
                gatsbyImage(layout: FULL_WIDTH, height: 900)
              }
            }
          }
        }
      }
    }
  `).then((result) => {
    result.data.allWpCaseStudy.edges.forEach(({ node }) => {
      createPage({
        path: `/digital-marketing-case-studies/${node.slug}`,
        component: path.resolve(`./src/templates/case-studies-inner.js`),
        context: {
          id: node.id,
          content: node,
        },
      });
    });
  });

  const articles = await graphql(`
    {
      allWpPost {
        edges {
          node {
            author {
              node {
                name
              }
            }
            tags {
              nodes {
                name
                slug
              }
            }
            id
            date
            slug
            status
            title
            content
            featuredImage {
              node {
                gatsbyImage(layout: FULL_WIDTH, height: 1200)
              }
            }
            seo {
              focusKeywords
              seoMetaDescription
              seoTitle
            }
          }
        }
      }
    }
  `).then((result) => {
    result.data.allWpPost.edges.forEach(({ node }) => {
      createPage({
        path: `/digital-marketing-blog/${node.slug}`,
        component: path.resolve(`./src/templates/article.js`),
        context: {
          id: node.id,
          article: node,
        },
      });
    });
  });

  const industries = await graphql(`
    {
      allWpIndustry {
        edges {
          node {
            id
            title
            slug
            industriesInner {
              section1Image {
                node {
                  sourceUrl
                  height
                }
              }
              section1Title
              section1Desc
              section2Title
              section2Desc
              section3Title
              section3Desc
              section3Subtext
              section3Icons {
                icon {
                  node {
                    sourceUrl
                  }
                }
                description
              }
              section4Title
              section4Desc
              section5Title
              section5Desc
              section5Cards {
                url
                title
                description
              }
              section6Title
              section6Desc
              section7Title
              section7Desc
              section8Title
              section8Desc
              faq {
                question
                answer
              }
            }
            seo {
              seoTitle
              seoMetaDescription
              focusKeywords
            }
          }
        }
      }
    }
  `).then((result) => {
    result.data.allWpIndustry.edges.forEach(({ node }) => {
      createPage({
        path: `/industries/${node.slug}`,
        component: path.resolve(`./src/templates/industries-inner.js`),
        context: {
          id: node.id,
          content: node,
        },
      });
    });
  });

  const qnas = await graphql(`
    {
      allWpQna {
        edges {
          node {
            id
            title
            slug
            modified(formatString: "MMM d, yyyy")
            questionCategories {
              nodes {
                slug
              }
            }
            content
            seo {
              seoTitle
              seoMetaDescription
              focusKeywords
            }
          }
        }
      }
    }
  `).then((result) => {
    // check if this has a questionCategories {
    let redirections = [];

    result.data.allWpQna.edges.forEach(({ node }) => {
      let base_path = "q-and-a";
      let category =
        node?.questionCategories?.nodes &&
        node?.questionCategories?.nodes?.length !== 0
          ? `${node?.questionCategories?.nodes[0]?.slug}`
          : "";

      let uri = category !== "" ? `${category}/${node.slug}` : `${node.slug}`;

      if (category !== "") {
        if (!redirections.includes(`/${base_path}/${category}`)) {
          createRedirect({
            fromPath: `/${base_path}/${category}`,
            toPath: `/${base_path}`,
            statusCode: 200,
          });
          redirections.push(`/${base_path}/${uri}`);
          console.log(`Redirect: /${base_path}/${category}`);
        }
      }

      createPage({
        path: `/${base_path}/${uri}`,
        component: path.resolve("./src/templates/qna-inner.js"),
        context: {
          id: node.id,
          content: node,
        },
      });
    });
  });

  const createLocationsPage = async (page_slug, base_path = "locations") => {
    // Redirect locations, e.g. UK to Locations Hub instead
    //createRedirect({ fromPath: `/${base_path}/${page_slug}`, toPath: `/${base_path}`, statusCode: 200 });
    // Query
    const location = await graphql(`
    {
      allWpLocation(filter: {terms: {nodes: {elemMatch: {slug: {eq: "${page_slug}"}}}}}) {
        edges {
          node {
            id
            title
            slug
            ancestors {
              nodes {
                ... on WpLocation {
                  slug
                }
              }
            }
            locationsInner {
              title
              description
              buttonText
              buttonLink
              section2Title
              section2Desc
              section2Cards {
                title
                description
              }
              section2Subtext
              section3Title
              section3Desc
              section3Cards {
                icon {
                  node {
                    sourceUrl
                  }
                }
                title
                description
                url
              }
              section4Title
              section4Desc
              section5Title
              section6Title
              section6Desc
              section7Title
              section7Desc
            }
            featuredImage {
              node {
                gatsbyImage(layout: FULL_WIDTH, height: 1200)
              }
            }
            seo {
              seoTitle
              seoMetaDescription
              focusKeywords
            }
          }
        }
      }
    }
    `).then((result) => {
      let redirections = [];

      result.data.allWpLocation.edges.forEach(({ node }) => {
        let uri = "";
        if (node.ancestors === null) {
          uri = `${page_slug}/${node.slug}`;

          // if ancestor is eg. /usa/ and node slug is /usa/ we dont need to do a /usa/usa,
          // instead use /usa instead
          if (page_slug === node.slug) {
            uri = `${page_slug}`;
          }
        } else {
          let ancestors = Array.from(node.ancestors?.nodes)
            .map((node) => node.slug)
            .reverse();
          uri = `${page_slug}/${ancestors.join("/")}/${node.slug}`;
        }

        console.log("URI: ", uri);
        const fromPath = normalizeRedirectPath(`/${base_path}/${uri}`);
        const hasExplicitRedirect = redirectMap.has(fromPath);
        const isEmptyLocationPage =
          !node?.locationsInner?.title || !node?.seo?.seoTitle;

        // if page is empty, put it on redirection route
        if (hasExplicitRedirect || isEmptyLocationPage) {
          if (!redirections.includes(fromPath)) {
            const toPath = redirectMap.get(fromPath) || `/${base_path}`;

            createPage({
              path: fromPath,
              component: redirectTemplate,
              context: {
                toPath,
              },
            });
            redirections.push(fromPath);
            console.log(`Redirect page: ${fromPath} -> ${toPath}`);
          }
        } else {
          createPage({
            path: fromPath,
            component: path.resolve(`./src/templates/locations-inner.js`),
            context: {
              id: node.id,
              content: node,
            },
          });
        }
      });
    });
  };

  await createLocationsPage("uk");
  await createLocationsPage("usa");
  await createLocationsPage("canada");
};
