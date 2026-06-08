/**
 * Environment NODE_ENV: development / production
 */
const path = require("node:path");
if (process.env.NODE_ENV !== "development") {
  require("dotenv").config();
} else {
  require("dotenv").config({
    path: path.resolve(__dirname, ".env"),
  });
}
const isProduction = process.env.GATSBY_PRODUCTION === "true";

/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    title: process.env.GATSBY_SITE_TITLE,
    siteUrl: process.env.GATSBY_SITE_URL,
  },
  plugins: [
    "gatsby-plugin-postcss",
    {
      resolve: `gatsby-source-wordpress`,
      options: {
        url: process.env.GATSBY_WP_URL || "https://seeksocial.uk/graphql",
        schema: {
          timeout: 90000,
          queryDepth: process.env.GATSBY_WP_SCHEMA_QUERYDEPTH,
          perPage: process.env.GATSBY_WP_SCHEMA_PERPAGE,
          requestConcurrency: process.env.GATSBY_WP_SCHEMA_REQ_CONCURRENCY,
          previewRequestConcurrency:
            process.env.GATSBY_WP_SCHEMA_PRE_CONCURRENCY,
        },
        html: {
          useGatsbyImage: false,
        },
        debug: {
          timeBuildSteps: true,
        },
        type: {
          // Limit the number of posts and case studies fetched during development.
          // This makes `gatsby develop` much faster and more stable.
          Post: {
            limit: process.env.NODE_ENV === `development` ? 5 : null,
          },
          CaseStudy: {
            limit: process.env.NODE_ENV === `development` ? 5 : null,
          },
          Comment: {
            limit: process.env.NODE_ENV === `development` ? 5 : null,
          },
          MediaItem: {
            createFileNodes: false,
          },
        },
      },
    },
    // "gatsby-plugin-google-gtag",
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    {
      resolve: "gatsby-plugin-manifest",
      options: {
        icon: `src/images/SMPLogoBlack.png`,
        name: `Seek Marketing Partners`,
        start_url: `/`,
      },
    },
    "gatsby-transformer-sharp",
    "gatsby-plugin-sitemap",
    {
      resolve: "gatsby-plugin-robots-txt",
      options: {
        host: "https://seekmarketingpartners.com",
        sitemap: "https://seekmarketingpartners.com/sitemap-index.xml",
        policy: [{ userAgent: "*", allow: "/" }],
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images/`,
        fastHash: true,
      },
    },
    {
      resolve: `gatsby-plugin-feed`,
      options: {
        feeds: [
          {
            query: `
              {
                site {
                  siteMetadata {
                    title
                    siteUrl
                    site_url: siteUrl
                  }
                }
              }
            `,
            setup: ({
              query: {
                site: { siteMetadata },
              },
              ...rest
            }) => {
              return {
                ...siteMetadata,
                ...rest,
                title: `SMP – RSS`,
                custom_namespaces: {
                  content: "http://purl.org/rss/1.0/modules/content/",
                },
              };
            },
            serialize: ({ query: { site, allWpPost, allWpCaseStudy } }) => {
              const posts = allWpPost.nodes.map((node) => ({
                title: node.title,
                description: node.excerpt,
                date: node.date,
                url: `${site.siteMetadata.siteUrl}/digital-marketing-blog/${node.slug}`,
                guid: `${site.siteMetadata.siteUrl}/digital-marketing-blog/${node.slug}`,
                custom_elements: [{ "content:encoded": node.content }],
              }));

              const caseStudies = allWpCaseStudy.nodes.map((node) => ({
                title: node.title,
                description: node.caseStudies.aboutCaseStudy, // Using aboutCaseStudy for description
                date: node.date,
                url: `${site.siteMetadata.siteUrl}/digital-marketing-case-studies/${node.slug}`,
                guid: `${site.siteMetadata.siteUrl}/digital-marketing-case-studies/${node.slug}`,
                custom_elements: [
                  { "content:encoded": node.caseStudies.aboutCaseStudy },
                ],
              }));

              // Combine and sort posts and case studies by date
              return [...posts, ...caseStudies].sort(
                (a, b) => new Date(b.date) - new Date(a.date),
              );
            },
            query: `
              {
                allWpPost(sort: {date: DESC}) {
                  nodes {
                    excerpt
                    content
                    slug
                    title
                    date
                    content
                  }
                }
                allWpCaseStudy(sort: {date: DESC}) {
                  nodes {
                    title
                    slug
                    date
                    caseStudies {
                      aboutCaseStudy
                    }
                  }
                }
              }
            `,
            output: `/rss.xml`,
            title: `SMP – RSS`,
          },
        ],
      },
    },
    isProduction && {
      resolve: "gatsby-plugin-google-tagmanager",
      options: {
        id: "GTM-NBFKLCG8",

        // Include GTM in development.
        //
        // Defaults to false meaning GTM will only be loaded in production.
        includeInDevelopment: true,

        // datalayer to be set before GTM is loaded
        // should be an object or a function that is executed in the browser
        //
        // Defaults to null
        defaultDataLayer: { platform: "gatsby" },

        // Specify optional GTM environment details.
        // gtmAuth: "YOUR_GOOGLE_TAGMANAGER_ENVIRONMENT_AUTH_STRING",
        // gtmPreview: "YOUR_GOOGLE_TAGMANAGER_ENVIRONMENT_PREVIEW_NAME",
        /// dataLayerName: "YOUR_DATA_LAYER_NAME",

        // Name of the event that is triggered
        // on every Gatsby route change.
        //
        // Defaults to gatsby-route-change
        //routeChangeEventName: "YOUR_ROUTE_CHANGE_EVENT_NAME",
        // Defaults to false
        enableWebVitalsTracking: true,
        // Defaults to https://www.googletagmanager.com
        //selfHostedOrigin: "YOUR_SELF_HOSTED_ORIGIN",
        // Defaults to gtm.js
        // selfHostedPath: "YOUR_SELF_HOSTED_PATH",
      },
    },
    {
      resolve: `gatsby-plugin-recaptcha`,
      options: {
        async: false,
        defer: true,
        args: `?onload=&render=explicit`,
      },
    },
    `gatsby-plugin-meta-redirect`,
    `gatsby-plugin-preact`,
    `gatsby-plugin-offline`,
    {
      resolve: "gatsby-omni-font-loader",
      options: {
        mode: "async", // Loads fonts asynchronously (default)
        enableListener: true, // Adds classes to HTML for FOUT handling
        preconnect: "https://use.typekit.net/bur4esj.css",
        web: [
          {
            // The URL to your Adobe Fonts CSS file
            file: "https://use.typekit.net/bur4esj.css",
            // Exact name of the font as defined in the @font-face CSS rule
            name: ["farnham-text", "poppins"],
          },
        ],
      },
    },
    {
      resolve: `gatsby-plugin-canonical-urls`,
      options: {
        siteUrl: `https://seekmarketingpartners.com`,
        stripQueryString: true,
      },
    },
    // {
    //   resolve: "gatsby-plugin-webpack-bundle-analyser-v2",
    //   options: {
    //     devMode: true,
    //   },
    // },
    // {
    //   resolve: `gatsby-plugin-purgecss`,
    //   options: {
    //     printRejected: true, // Print removed selectors and processed file names
    //     develop: true, // Enable while using `gatsby develop`
    //     tailwind: true, // Enable tailwindcss support
    //     // ignore: ['/ignored.css', 'prismjs/', 'docsearch.js/'], // Ignore files/folders
    //     // purgeOnly : ['components/', '/main.css', 'bootstrap/'], // Purge only these files/folders
    //     purgeCSSOptions: {
    //       // https://purgecss.com/configuration.html#options
    //       // safelist: ["/swiper/", "/styles/"], // Don't remove this selector
    //     },
    //     // More options defined here https://purgecss.com/configuration.html#options
    //   },
    // },
  ].filter(Boolean),
};
