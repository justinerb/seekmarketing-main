import React, { useState } from "react";
import Layout from "../components/Layout";
import { graphql, Link } from "gatsby";
import { LiaAngleDownSolid } from "react-icons/lia";
import SEO from "../components/SEO/SEO";
import { Breadcrumb } from "../components/Breadcrumb";
import InfinityList from "../components/InfinityList";
import ServicesHeroTemplate from "../components/Services/ServicesHeroTemplate";

export const Head = ({ data }) => (
  <SEO
    title={data?.seo?.seo?.seoTitle}
    description={data?.seo?.seo?.seoMetaDescription}
    keywords={data?.seo?.seo?.focusKeywords}
  />
);

const buildQuestionGroups = (questions = []) => {
  const groups = new Map();

  questions.forEach(({ node }) => {
    const assignedCategories = node?.questionCategories?.nodes || [];

    if (!assignedCategories.length) {
      const fallbackKey = "general";
      const fallbackGroup = groups.get(fallbackKey) || {
        key: fallbackKey,
        title: "General",
        questions: [],
      };

      fallbackGroup.questions.push({
        categorySlug: "",
        slug: node?.slug || "",
        title: node?.title || "",
      });

      groups.set(fallbackKey, fallbackGroup);
      return;
    }

    assignedCategories.forEach((category) => {
      const groupKey = category?.slug || category?.name || "general";
      const group = groups.get(groupKey) || {
        key: groupKey,
        title: category?.name || "General",
        questions: [],
      };

      group.questions.push({
        categorySlug: category?.slug || "",
        slug: node?.slug || "",
        title: node?.title || "",
      });

      groups.set(groupKey, group);
    });
  });

  return Array.from(groups.values())
    .map((group) => ({
      ...group,
      questions: group.questions
        .filter((question, index, list) => {
          return (
            question.slug &&
            list.findIndex((item) => item.slug === question.slug) === index
          );
        })
        .sort((a, b) => a.title.localeCompare(b.title)),
    }))
    .sort((a, b) => a.title.localeCompare(b.title));
};

const getQuestionPath = (slug, category = '', base_path = 'q-and-a') => {
  return (category !== '') ? `/${base_path}/${category}/${slug}` : `/${base_path}/${slug}`;
}

const QnA = ({ location, data }) => {
  const questionGroups = buildQuestionGroups(data?.questions?.edges);
  const latestQuestions = data?.questions?.edges?.slice(0, 4) || [];
  const [openGroup, setOpenGroup] = useState(questionGroups[0]?.key || null);

  return (
    <Layout>
      <ServicesHeroTemplate
        data={{
          title: "Your Go-To Digital Marketing FAQ Centre",
        }}
      />

      <Breadcrumb location={location} crumbLabel="Q&A's" />

      <section className="bg-seeklightgrey px-5 py-12 sm:px-10 lg:px-[50px] lg:py-16">
        <div className="mx-auto">
          <div className="grid gap-6 lg:grid-cols-10">
            <div className="rounded-[24px] bg-seekblue p-6 sm:p-8 lg:col-span-4">
              <p className="text-_1212 font-semibold uppercase tracking-[0.2em] text-seekred">
                Newest Featured FAQs
              </p>
              {latestQuestions.length ? (
                <ul className="mt-5 space-y-3">
                  {latestQuestions.map(({ node }, index) => (
                    <li
                      key={node?.slug || index}
                      className="border-b border-white/10 py-6 last:border-b-0 last:pb-0"
                    >
                      <p className="text-_1212 uppercase tracking-[0.16em] text-seekyellow">
                        {node?.questionCategories?.nodes?.[0]?.name || "Latest FAQ"}
                      </p>
                      <Link
                        to={getQuestionPath(
                          node.slug,
                          (node?.questionCategories?.nodes && node?.questionCategories?.nodes?.length !== 0 ? node?.questionCategories?.nodes[0]?.slug : '')
                        )}
                        className="mt-2 block font-farnham-text text-_2434 text-white transition-colors hover:text-seekred"
                      >
                        {node?.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 font-farnham-text text-_2434 text-white">
                  Fresh answers are added as new support topics go live.
                </p>
              )}
            </div>

            <div className="rounded-[24px] flex flex-col gap-4 p-6 sm:p-8 lg:col-span-6">
              <h2 className="text-_3646">
                Welcome to the place where your digital marketing FAQs meet straight answers.
              </h2>
              <p className="text-_1626">
                This digital marketing FAQ hub was built for individuals who need clarity, not clichés – whether you're navigating campaigns in-house or managing multiple brands across complex markets.
              </p>
              <p className="text-_1626">
                Here, we gather the frequently asked questions about digital marketing and break them down into simple, strategic explanations you can actually use. No fluff. No filler. Just insight backed by real experience.
              </p>
              <h3 className="text-_2131">
                What You Can Expect
              </h3>
              <InfinityList
                list={[
                  {
                    title: "Clear and Actionable Answers",
                    content: "From SEO basics to advanced PPC, social strategy, analytics, and technical fixes. Each FAQ is designed to give you direction without wasting time."
                  },
                  {
                    title: "Platform & Channel Breakdown",
                    content: "Google Ads, Meta, TikTok, LinkedIn, and more. If it impacts performance, we cover it."
                  },
                  {
                    title: "Practical Guidance for Growing Teams",
                    content: "Whether you’re diagnosing a drop in conversions, refining campaign structure, or upskilling your marketing team, this hub helps you move with confidence."
                  },
                ]}
                theme="dark"
              />
              <p className="text-_1626">
                Think of it as your reference library for digital marketing – easy to scan, easy to understand, and always rooted in what works in the real world.
              </p>
            </div>
          </div>

          <div className="mt-8">
            {!questionGroups.length && (
              <div className="rounded-[24px] bg-white p-8 shadow-card">
                <p className="font-farnham-text text-_2434 text-seekblue">
                  No questions available yet
                </p>
              </div>
            )}

            {!!questionGroups.length && (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {questionGroups.map((group) => {
                  const isOpen = openGroup === group.key;

                  return (
                    <div
                      key={group.key}
                      className="h-fit overflow-hidden bg-[#EEEEEE] shadow-card"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenGroup((currentGroup) =>
                            currentGroup === group.key ? null : group.key
                          )
                        }
                        className="flex w-full items-center justify-between gap-4 bg-seekblack px-5 py-6 text-left sm:px-6"
                      >
                        <div className="flex flex-col gap-2">
                          <p className="font-farnham-text text-_2741 text-seekred">
                            {group.title}
                          </p>
                          <p className="text-_1424 text-white/70">
                            {group.questions.length} question
                            {group.questions.length === 1 ? "" : "s"}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 text-seekred transition-transform duration-300 ease-in-out ${isOpen ? "rotate-180" : "rotate-0"
                            }`}
                        >
                          <LiaAngleDownSolid size="1.8em" />
                        </span>
                      </button>

                      <div
                        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out ${isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                          }`}
                      >
                        <div className="overflow-hidden">
                          <div
                            className={`border-t border-white px-5 py-3 transition-transform duration-300 ease-in-out sm:px-6 ${isOpen ? "translate-y-0" : "-translate-y-2"
                              }`}
                          >
                            <ul className="divide-y divide-seekoffwhite">
                              {group.questions.map((question) => (
                                <li key={question.slug}>
                                  <Link
                                    to={getQuestionPath(
                                      question.slug,
                                      question.categorySlug
                                    )}
                                    className="flex items-center justify-between gap-4 py-4 text-_1626 text-seekblack transition-colors hover:text-seekred"
                                  >
                                    <span>{question.title}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default QnA;

export const data = graphql`
  query {
    seo: wpPage(slug: { eq: "q-and-a" }) {
      seo {
        seoTitle
        seoMetaDescription
        focusKeywords
      }
    }
    questions: allWpQna(sort: { date: DESC }) {
      edges {
        node {
          slug
          title
          date
          questionCategories {
            nodes {
              name
              slug
            }
          }
        }
      }
    }
  }
`;
