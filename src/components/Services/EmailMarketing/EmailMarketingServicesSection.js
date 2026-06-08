import React from 'react';
import ServicesAccordion from './ServicesAccordion';
import InfinityIcon from "../../InfinityIcon";
import { Link } from 'gatsby';
import { StaticImage } from 'gatsby-plugin-image';

const EmailMarketingServicesSection = () => {
  const services = [
    {
      title: 'Email Design and Templates',
      description: (
        <div className='flex flex-col gap-8 px-6 py-6 lg:px-8 lg:py-8'>
          <p className="text-_1626">
            First impressions count—especially in a crowded inbox. Our email design and templates
            service ensures your messages stand out immediately and compel recipients to engage.
          </p>
          <p className="text-_1626">
            We combine striking visuals with smart, user-friendly functionality to create emails
            that not only look great but also drive action:
          </p>
          <table className="border-0">
            <tbody className='flex flex-col space-y-6 pl-4 lg:pl-6'>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Custom-designed, responsive templates:</p>
                  <p>
                    Each email template is meticulously crafted to display perfectly across
                    all devices and email clients, from desktops to smartphones, ensuring a
                    seamless experience for every recipient.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Brand consistency:</p>
                  <p>
                    We create visuals and layouts that reflect your brand’s identity and
                    values, building trust and recognition with your audience.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>A/B testing and optimisation:</p>
                  <p>
                    We rigorously test different design elements—such as layouts, colours,
                    images, and calls to action—to identify what resonates best with your
                    audience and maximises engagement.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Accessibility and readability:</p>
                  <p>
                    Our designs comply with accessibility standards, making sure emails
                    are easy to read and navigate for everyone, including those with
                    disabilities or using assistive technologies.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Strategic visual hierarchy:</p>
                  <p>
                    Visuals and content are thoughtfully placed to guide readers’
                    attention toward key messages and calls to action, increasing
                    click-through rates and conversions.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Load speed and deliverability:</p>
                  <p>
                    We optimise images and code to ensure fast loading times and
                    high deliverability rates, preventing emails from landing in
                    spam folders.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Consistent user experience:</p>
                  <p>
                    Whether it’s a promotional offer, newsletter, or transactional email,
                    we ensure a consistent and professional look that reinforces your
                    brand’s credibility.
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ),
      icon: <StaticImage src='../../../images/ILLUSTRATION4.svg' className='lg:-translate-y-2 w-[50px] h-[50px] lg:w-[90px] lg:h-[90px]' />
    },
    {
      title: 'Email Copywriting',
      description: (
        <div className='flex flex-col gap-8 px-6 py-6 lg:px-8 lg:py-8'>
          <p className="text-_1626">
            Compelling content is the backbone of effective email marketing. Our expert
            copywriters craft messages that engage, inform, and convert, tailoring content
            to different audience segments and stages of the customer journey:
          </p>
          <table className="border-0">
            <tbody className='flex flex-col space-y-6 pl-4 lg:pl-6'>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Attention-grabbing subject lines and preview text:</p>
                  <p>
                    Crafted to boost open rates by sparking curiosity and relevance right from the inbox.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Audience-specific messaging:</p>
                  <p>
                    We tailor content to address the unique needs, pain points, and interests
                    of each segment, ensuring relevance and higher engagement.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Clear, persuasive calls to action:</p>
                  <p>
                    We write CTAs that prompt readers to take the next step—whether that’s
                    making a purchase, signing up, or contacting your team.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Storytelling that connects:</p>
                  <p>
                    Our copy builds emotional connections and brand loyalty by
                    telling authentic stories that resonate with your audience.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Concise, scannable content:</p>
                  <p>
                    Using short paragraphs, bullet points, and highlights, we make
                    sure key messages get across even to readers who skim.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Regulatory compliance:</p>
                  <p>
                    All copy adheres to GDPR and email regulations, protecting your brand’s
                    reputation and ensuring trust.
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ),
      icon: <StaticImage src='../../../images/ILLUSTRATION3.svg' className='w-[50px] h-[50px] lg:w-[90px] lg:h-[90px]' />
    },
    {
      title: 'Email Marketing Strategy Consultation',
      description: (
        <div className='flex flex-col gap-8 px-6 py-6 lg:px-8 lg:py-8'>
          <p className="text-_1626">
            A robust, data-driven strategy is essential for sustained email marketing success.
            Our consultation service delivers a comprehensive plan tailored to your business objectives:
          </p>
          <table className="border-0">
            <tbody className='flex flex-col space-y-6 pl-4 lg:pl-6'>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Audience segmentation:</p>
                  <p>
                    We divide your contacts based on demographics, behaviours, purchase history,
                    and engagement levels to deliver the right message to the right people.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Campaign planning:</p>
                  <p>
                    Develop targeted campaigns aligned with your broader marketing and
                    sales goals, ensuring email supports your overall business strategy.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Multi-channel integration:</p>
                  <p>
                    Seamlessly integrate email marketing with other channels such as social media,
                    PPC, and content marketing for a cohesive customer journey.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Performance benchmarks:</p>
                  <p>
                    Set clear KPIs and ROI goals to track campaign effectiveness and guide ongoing optimisation.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Competitor analysis:</p>
                  <p>
                    Analyse competitors’ email tactics to identify gaps and opportunities,
                    helping your campaigns stand out.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Deliverability and compliance:</p>
                  <p>
                    Advise on best practices to maintain high deliverability rates and
                    compliance with data protection laws.
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ),
      icon: <StaticImage src='../../../images/ILLUSTRATION2.svg' className='lg:-translate-y-2 w-[50px] h-[50px] lg:w-[90px] lg:h-[90px]' />
    },
    {
      title: 'Email Automation',
      description: (
        <div className='flex flex-col gap-8 px-6 py-6 lg:px-8 lg:py-8'>
          <p className="text-_1626">
            Maximise efficiency, relevance, and engagement with our advanced email automation solutions.
            We leverage the latest technology to deliver personalised, timely messages at scale:
          </p>
          <table className="border-0">
            <tbody className='flex flex-col space-y-6 pl-4 lg:pl-6'>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Triggered email sequences:</p>
                  <p>
                    Automated workflows respond to user behaviour—such as sign-ups, purchases,
                    or inactivity—ensuring your emails reach the right people at the right time.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Dynamic personalisation:</p>
                  <p>
                    Content adapts in real time based on recipient data and actions,
                    increasing relevance and conversion potential.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Workflow optimisation:</p>
                  <p>
                    Continuously refine automation processes to improve performance,
                    reduce manual effort, and boost campaign efficiency
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>AI-powered segmentation:</p>
                  <p>
                    Employ machine learning to create sophisticated audience groups
                    for hyper-targeted campaigns that maximise engagement and ROI.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>CRM and marketing tool integration:</p>
                  <p>
                    Automation seamlessly connects with your CRM and other platforms,
                    enabling a unified, data-driven approach to customer communication.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Load speed and deliverability:</p>
                  <p>
                    We optimise images and code to ensure fast loading times and
                    high deliverability rates, preventing emails from landing in
                    spam folders.
                  </p>
                </td>
              </tr>
              <tr>
                <td className="align-top">
                  <InfinityIcon className="h-[16px] w-auto inline pb-[2px] pr-2 opacity-50 !fill-black" />
                </td>
                <td>
                  <p className='font-semibold'>Scalability:</p>
                  <p>
                    Designed to grow with your business, handling increasing volumes and
                    complexity without sacrificing quality or personalisation.
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ),
      icon: <StaticImage src='../../../images/ILLUSTRATION.svg' className='w-[50px] h-[50px] lg:w-[90px] lg:h-[90px]' />
    },
  ];
  return (
    <section id='emailServices' className="xl:max-w-screen-3xl xl:mx-auto py-12 px-8 md:px-28 2xl:px-32">
      <div className="max-w-[1150px] mx-auto mb-8">
        <p className="font-farnham-text text-_3646 pb-8 lg:text-center">Our Email Marketing Services</p>
        <p className="lg:text-center text-_1626">
          We offer a comprehensive suite of services designed to cover every stage
          of your email strategy. From eye-catching design and compelling copy to
          strategic planning and automation, we ensure your campaigns deliver
          measurable results and align perfectly with your business goals.
        </p>
      </div>
      <ServicesAccordion data={services} />
      <div className='w-full text-center flex justify-center'>
        <Link
          to="#"
          className="inline-block w-auto font-farnham-text bg-seekgreen text-white text-_1826 py-3 px-20 mt-8 rounded-2xl shadow-[5px_5px_10px_0px_rgba(255,255,255,0.5)] transform transition-transform duration-200 ease-in-out hover:scale-95"
        >
          Explore Our Email Marketing Services
        </Link>
      </div>
    </section>
  );
};

export default EmailMarketingServicesSection;