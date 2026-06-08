import { Link } from 'gatsby';
import React from 'react';

const DigitalApproachSection = () => {
  return (
    <section className="max-w-screen-3xl mx-auto">
      <div className="text-_1626 py-8 px-10 lg:px-24">
        <div className="flex flex-col items-center justify-center">
          <h2 className="text-_3646 text-center text-seekblue font-farnham-text max-w-[70%] pb-8">
            Our Strategic Approach to Online PR
          </h2>
          <p className="pb-14 text-center text-_1626 font-poppins lg:max-w-[50%] mx-auto">
            At Seek Marketing Partners, we've created a smart, data-driven way to deliver online PR services that
            truly work. Here's what we do:
          </p>
          <Link to='/contact' target='_self'>
            <button className="hidden font-farnham-text text-_1826 bg-seekred text-white py-4 px-20 mb-20 lg:block rounded-2xl mx-auto shadow-[5px_5px_10px_0px_rgba(0,0,0,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95">
              Get a Digital PR Consultation Today
            </button>
          </Link>
        </div>

        <div className="overflow-x-auto snap-x snap-mandatory border border-black mb-20
        shadow-[10px_10px_0px_0px_rgba(0,_0,_0,_0.3)] xl:shadow-none xl:border-0 xl:overflow-x-[inherit]">
          <table className="w-[400%] md:w-[200%] xl:w-full border-0 table table-fixed xl:border border-collapse">
            <tbody>
              <tr className="bg-seekblack text-_2131 text-center text-white">
                <td className="font-farnham-text py-5 px-5 border border-seekred">Content Creation and Storytelling</td>
                <td className="font-farnham-text py-5 px-5 border border-seekred">Strategic Media Outreach</td>
                <td className="font-farnham-text py-5 px-5 border border-seekred">Digital Channel Optimisation</td>
                <td className="font-farnham-text py-5 px-5 border border-seekred">Multi-Site Enterprise Brands</td>
              </tr>
              <tr className="text-_1626 align-top">
                <td className="p-5 border-r border-seekblack">
                  <p>
                    We create high-impact content rooted in insight, strategy, and measurable outcomes. Our content
                    isn’t just well-written—it’s engineered to move prospects through the funnel and position your
                    brand as a category leader.
                  </p>
                </td>
                <td className="p-5 border-r border-seekblack">
                  <p>
                    We don’t spray and pray. We run targeted media outreach that puts your brand in front of the right
                    people, at the right time, for the right reasons. Our team leverages a strong network of journalists,
                    editors, and industry voices to secure high-value coverage that actually moves the needle.
                  </p>
                </td>
                <td className="p-5 border-r border-seekblack">
                  <p>
                    Your brand presence should be strategic, visible, and consistent across every digital touchpoint.
                    We optimise key channels to amplify reach, build authority, and drive measurable outcomes.
                  </p>
                </td>
                <td className="p-5 border-r border-seekblack">
                  <p>
                    Your reputation doesn’t take days off, and neither do we. Our team tracks, manages, and protects how
                    your brand is perceived online in real-time.
                  </p>
                </td>
              </tr>
              <tr className="align-top">
                <td className="p-5 border-r border-seekblack">
                  <p>
                    Our team delivers:<br /><br />
                    • Thought leadership articles and blog content backed by research and relevance<br />
                    • Data-driven infographics and visuals that clarify complexity and enhance shareability<br />
                    • Long-form assets like whitepapers and eBooks that establish authority and drive lead capture<br />
                    • Short-form video content optimised for engagement, brand recall, and conversion
                  </p>
                </td>
                <td className="p-5 border-r border-seekblack">
                  <p>
                    Here`s how we do it:<br /><br />
                    • Pitching to relevant publications with tailored angles that match their editorial focus<br />
                    • Building strategic relationships with journalists and key industry influencers<br />
                    • Crafting press releases that get picked up, not passed over<br />
                    • Tapping into news cycles and trending topics to insert your brand into timely, high-visibility narratives
                  </p>
                </td>
                <td className="p-5 border-r border-seekblack">
                  <p>
                    What we deliver:<br /><br />
                    • Social media management that goes beyond posting—we engage audiences, fuel conversations, and drive
                    targeted performance through paid and organic content<br />
                    • Technical and on-page SEO improvements to ensure your site ranks and converts<br />
                    • Guest contributions and content placements on authoritative industry sites to expand reach and build powerful backlinks<br />
                    • Strategic podcast and webinar placements that position your team as experts and connect you with new audiences
                  </p>
                </td>
                <td className="p-5 border-r border-seekblack">
                  <p>
                    What we cover:<br /><br />
                    • Real-time brand monitoring across social platforms, news outlets, and industry forums<br />
                    • Sentiment analysis to understand how your audience feels about your brand—and why<br />
                    • Proactive crisis comms strategy to manage reputational risks before they escalate<br />
                    • Competitive insight tracking, so you’re not just keeping up, you’re staying ahead
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default DigitalApproachSection;