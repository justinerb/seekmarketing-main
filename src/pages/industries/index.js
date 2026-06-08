import React from 'react';
import {graphql, Link, Slice} from "gatsby";
import bgImage from '../../images/industries-bg.png'
import {StaticImage} from "gatsby-plugin-image";
import smp_logo_black from '../../images/SMPLogoBlack.png';
import smp_tile_bg from '../../images/approachbg.png';
import hand_pointer_grey from '../../images/hand_pointer_grey.gif'
import smp_video_bg from '../../videos/Services-WhiteLabel-Hero.mp4';
import SEO from "../../components/SEO/SEO";

import icon_beauty_care from '../../images/icon_beauty_care.gif';
import icon_travel from '../../images/icon_travel.gif';
import icon_technology from '../../images/icon_technology.gif';
import icon_logistics from '../../images/icon_logistics.gif';
import icon_dentists from '../../images/icon_dentists.gif';
import icon_roofing from '../../images/icon_roofing.gif';
import icon_charity from '../../images/icon_charity.gif';
import icon_architects from '../../images/icon_architects.gif';
import icon_small_business from '../../images/icon_small_business.gif';
import icon_funeral from '../../images/icon_funeral.gif';
import icon_jewellery from '../../images/icon_jewellery.gif';
import icon_manufacturers from '../../images/icon_manufacturers.gif';
import icon_accountant from '../../images/icon_accountant.gif';
import icon_fashion from '../../images/icon_fashion.gif';
import icon_hospitality from '../../images/icon_hospitality.gif';
import icon_education from '../../images/icon_education.gif';
import icon_restaurant from '../../images/icon_restaurant.gif';
import icon_ecommerce from '../../images/icon_ecommerce.gif';
import icon_financial_services from '../../images/icon_financial_services.gif';
import icon_pharmaceutical from '../../images/icon_pharmaceutical.gif';
import icon_plumber from '../../images/icon_plumber.gif';
import icon_startup from '../../images/icon_startup.gif';
import icon_estate_agent from '../../images/icon_estate_agent.gif';
import icon_lawfirm from '../../images/icon_lawfirm.gif';
import icon_healthcare from '../../images/icon_healthcare.gif';
import icon_construction from '../../images/icon_construction.gif';
import icon_interior_designers from '../../images/icon_interior_designers.gif';
import icon_cleaning_businesses from '../../images/icon_cleaning_businesses.gif';
import icon_automotive from '../../images/icon_automotive.gif';
import icon_hotel from '../../images/icon_hotel.gif';


export const Head = ({ data }) => (
  <SEO
    title="Digital Marketing Industries | Sectors We Grow"
    description="Seek Marketing Partners supports brands in digital marketing industries with analytics, specialised content, SEO, PPC and more, to grow qualified demand."
    keywords="digital marketing industries, digital marketing sectors"
  />
);

const Content = ({ children, className, style }) => (
  <section className={`w-full h-auto py-5 1024:py-20 mx-auto relative ${className}`} style={style}>
    {children}
  </section>
);

const commonOffers = ['SEO', 'PPC', 'Web Design and Development', 'Graphic Design'];

// size: normal, medium, small
const IconCard = ({ icon, title, href = '#', offers = [] }) => (
  <a href={href} className="1440:h-[286px] 3xl:h-[402px] rounded-[10px] 1024:rounded-xl bg-white shadow-none 1024:shadow-[5px_5px_10px_-2px_rgba(0,0,0,0.5)] relative">
    <div className="block 1024:hidden bg-black h-[85px] px-2.5 rounded-2xl place-content-center">
      <div className="flex flex-col justify-around items-center gap-y-1">
        {icon ? (
          <img
            decoding="async"
            src={icon}
            className="w-10 h-10 inline-block"
          />
        ) : 'NO ICON'}
        <p className="text-_1626 leading-none text-white font-poppins place-self-center text-center">{title || 'Seek'}</p>
      </div>
    </div>
    <div className="hidden 1024:grid grid-cols-1">
      <div className="bg-[#343A40] block h-[125px] 3xl:h-[200px] text-white text-center rounded-t-xl place-content-center">
        {icon ? (
          <img
            asyncdecoding="async"
            src={icon}
            alt="Icon"
            className="mx-auto h-full"
          />
        ) : 'NO ICON'}
      </div>
      <div className="rounded-b-xl h-full text-_1626 font-poppins pb-5 3xl:p-5 place-content-end flex flex-col justify-between">
        <p className="text-_2426 1440:text-_2024 3xl:text-_2426 object-center font-farnham-text py-2 mb-0 3xl:mb-3 tracking-tight text-center 3xl:text-left">{title || 'Seek'}</p>
        <p className="hidden 3xl:inline-block text-_1626 leading-[18px]">What we offer:</p>
        <ul className="list-disc pl-8 3xl:pl-3 list-outside">
          {offers.map((offer, index) => (
            <li className="ml-2.5 text-_1626 leading-[18px]" key={index}>{offer}</li>
          ))}
        </ul>
      </div>
    </div>
  </a>
);

const pageHero = {
  title: 'Digital Marketing Industries: <br class="hidden 1024:block xl:hidden" />Sectors We Grow',
  description: 'Seek Marketing Partners helps multi site and enterprise brands succeed across digital marketing industries and digital marketing sectors.<br/><br/>We combine analytics, sector informed content, and accountable delivery to increase visibility, grow qualified demand, and turn interest into revenue.'
};

const faqData = [{
  question: 'Why do you need a digital marketing agency?',
  answer: 'A capable agency adds specialist skills, reliable processes, and extra execution bandwidth. That means faster learning loops, fewer missteps, and work that aligns with revenue rather than vanity activity.'
},{
  question: 'How can we help your business?',
  answer: 'We diagnose bottlenecks in discovery, conversion, or retention, then build a plan that connects SEO, PPC, content, and CRO. Every task has an owner, a metric, and a reason to exist.',
},{
  question: 'When do you need a digital agency for your business?',
  answer: 'Bring us in when growth stalls, channels become noisy, or you need repeatable delivery. We slot into your team with clear roles, cadences, and documentation.',
},{
  question: 'Do I need industry-specific marketing?',
  answer: 'Usually, yes. Each sector has unique search behaviour, regulations, and buying committees. Sector-informed messaging and structure improve relevance, trust, and conversion quality.',
},{
  question: 'What if my industry is not listed here?',
  answer: 'We likely still have relevant playbooks. Share your goals and constraints, and we will propose a right-sized pilot to validate impact before scaling.',
},{
  question: 'How do I know what marketing channels are right for my industry?',
  answer: 'We use research, past benchmarks, and testing plans to prioritise channels. The mix is based on intent, cost to acquire, and the data you need for confident decisions.',
}];

// Might need to use: "scroll-snap" package instead?
// https://www.npmjs.com/package/scroll-snap
// https://lucafalasco.github.io/scroll-snap/playground/

const IndustriesPage = ({ data }) => {
  const industries = data.allWpIndustry.nodes;

  return (
    <div className="flex flex-col lg:flex-row">
      <Slice alias="header" />
      <div
        className="industries-container w-full h-full flex flex-col justify-between bg-transparent"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover'
        }}
      >
        <div
          className="scrollable-width-0 grid grid-cols-1 items-start justify-items-stretch grid-flow-row w-full font-poppins"
        >
          {/* SECTION 1 */}
          <Content className="section-1 text-center xl:max-w-screen-3xl 1024:max-w-screen-1024">
            {/*<div className="py-5 1024:py-20 1024:pb-32 xl:py-5 xl:px-28 1440:px-24 3xl:px-20 1440:py-20">*/}
            <div className="xl:px-28 1440:px-24 3xl:px-20">
              <div className="hidden 1024:block 1440:w-[118px] 1440:h-[118px] 1024:w-[110px] 1024:h-[110px] py-1 place-self-center mb-20">
                <img src={smp_logo_black} className="h-full mx-auto object-contain" />
              </div>
              <div className="space-y-11 px-5 1024:space-y-14 1024:px-28 xl:px-0 xl:space-y-10">
                <h1 className="text-left text-_4050 1024:text-center 1024:text-_4656 mb-10 font-farnham-text 3xl:text-nowrap" dangerouslySetInnerHTML={{ __html: pageHero.title }} />
                <p className="text-left text-_2030 1024:text-center 1024:text-_2800 1024:leading-normal tracking-normal 1440:px-0 3xl:px-32" dangerouslySetInnerHTML={{ __html: pageHero.description }} />
                <div className="gap-y-5 1024:pt-12 1024:pb-12 xl:pt-0 mx-auto place-content-center 1440:pt-16 1440:gap-x-[49px] 3xl:gap-x-[91px] grid grid-cols-1 1440:grid-cols-[441px_441px] 1024:grid-cols-[436px] 1024:gap-y-7">
                  <Link 
                    to='/contact'
                    className="text-_2024 1024:text-_3040 shadow-[10px_10px_5px_0px_rgba(128,128,128,0.8)] font-farnham-text px-4 py-2 w-full bg-[#13333F] rounded-[20px] text-white border-[3.5px] border-[#13333F]">
                    Book a Free Consultation
                  </Link>
                  <Link 
                    to='/contact'
                    className="text-_2024 1024:text-_3040 shadow-[10px_10px_5px_0px_rgba(128,128,128,0.8)] font-farnham-text px-4 py-2 w-full bg-[#EDEDF0] rounded-[20px] text-[#13333F] border-[3.5px] border-[#13333F]">
                    Get a Free Website Audit
                  </Link>
                </div>
              </div>
            </div>
          </Content>

          <Content className="justify-items-center">

            <div className='1024:px-20'>
              <h3 className="text-center text-_3040 1024:text-_4656 font-farnham-text mb-5">
                Digital Marketing Industries We Cover.
              </h3>
              <p className="text-center text-_2030 1024:text-_2800">
                Click on each tile to learn more about how we make a difference in these industries.
              </p>
            </div>

            <div className='
              grid grid-cols-2 gap-[15px] my-10 px-5
              1024:grid-cols-[213px_213px_213px_213px]
              1366:grid-cols-[231px_231px_231px_231px]
              3xl:grid-cols-[325px_325px_325px_325px]
            '>

              {industries.map((item) => 
                <IconCard title={item.title} offers={commonOffers} icon={item?.industriesInner?.hubIcon?.node?.sourceUrl} href={`/industries/${item.slug}/`} />
              )}
              {/* <IconCard title="Architects" offers={commonOffers} icon={icon_architects} href="/industries/architects" />
              <IconCard title="Automotive" offers={commonOffers} icon={icon_automotive} href="/industries/automotive-car-dealerships/" />
              <IconCard title="Beauty Care" offers={commonOffers} icon={icon_beauty_care} href="/industries/beauty-care/"/>
              <IconCard title="Charity & Non Profit" offers={commonOffers} icon={icon_charity} href="/industries/charity-and-non-profit/" />
              <IconCard title="Cleaning Businesses" offers={commonOffers} icon={icon_cleaning_businesses} href="/industries/cleaning-companies/" />
              <IconCard title="Construction Companies" offers={commonOffers} icon={icon_construction} href="/industries/construction/" />
              <IconCard title="Dentists Dental Clinics" offers={commonOffers} icon={icon_dentists} href="/industries/dentists-dental-clinics/" />
              <IconCard title="Ecommerce Agency" offers={commonOffers} icon={icon_ecommerce} href="/industries/ecommerce/" />
              <IconCard title="Education" offers={commonOffers} icon={icon_education} href="/industries/education/" />
              <IconCard title="Fashion" offers={commonOffers} icon={icon_fashion} href="/industries/fashion/" />
              <IconCard title="Financial Services" offers={commonOffers} icon={icon_financial_services} href="/industries/financial-services/" />
              <IconCard title="Funeral Service" offers={commonOffers} icon={icon_funeral} href="/industries/funeral-service/" />
              <IconCard title="Healthcare" offers={commonOffers} icon={icon_healthcare} href="/industries/healthcare/" />
              <IconCard title="Hospitality" offers={commonOffers} icon={icon_hospitality} href="/industries/hospitality/" />
              <IconCard title="Hotels" offers={commonOffers} icon={icon_hotel} href="/industries/hotels/"/>
              <IconCard title="Interior Designers" offers={commonOffers} icon={icon_interior_designers} href="/industries/interior-design/" />
              <IconCard title="Jewellery" offers={commonOffers} icon={icon_jewellery} href="/industries/jewellery/" />
              <IconCard title="Law Firms Lawyers" offers={commonOffers} icon={icon_lawfirm} href="/industries/law-firms-lawyers/" />
              <IconCard title="Manufacturers" offers={commonOffers} icon={icon_manufacturers} href="/industries/manufacturers/" />
              <IconCard title="Moving & Logistics" offers={commonOffers} icon={icon_logistics} href="/industries/moving-and-logistics-companies/"/>
              <IconCard title="Pharmaceutical Agency" offers={commonOffers} icon={icon_pharmaceutical} href="/industries/pharmaceutical/" />
              <IconCard title="Plumbing" offers={commonOffers} icon={icon_plumber} href="/industries/plumbing/" />
              <IconCard title="Real Estate Agency" offers={commonOffers} icon={icon_estate_agent} href="/industries/real-estate/" />
              <IconCard title="Restaurants" offers={commonOffers} icon={icon_restaurant} href="/industries/restaurant/" />
              <IconCard title="Roofing" offers={commonOffers} icon={icon_roofing} href="/industries/roofing/" />
              <IconCard title="Small Businesses" offers={commonOffers} icon={icon_small_business} href="/industries/small-businesses/" />
              <IconCard title="Startup Agency" offers={commonOffers} icon={icon_startup} href="/industries/startups/" />
              <IconCard title="Technology Company" offers={commonOffers} icon={icon_technology} href="/industries/technology/"/>
              <IconCard title="Travel and Tourism" offers={commonOffers} icon={icon_travel} href="/industries/travel-and-tourism/" /> */}

            </div>

          </Content>

          <Content className='justify-items-center pb-20'>

            <div className='grid grid-cols-1 px-5 1024:px-20 1024:space-y-11 xl:px-10 1440:px-10 1440:space-y-11 3xl:px-20'>
              <h3 className="text-_3040 1024:text-_3545 font-farnham-text tracking-tighter place-self-center 3xl:hidden">
                Why Choose Seek Marketing Partners <br className='block md:hidden' />as Your Digital Agency
              </h3>

              <div className='grid grid-cols-1 space-y-11 1024:gap-x-10 1440:justify-items-center 1440:grid-cols-[660px_289px] 3xl:grid-cols-[918px_409px] 3xl:justify-items-start'>
                
                <div>
                  <h3 className="hidden 3xl:block text-_3646 font-farnham-text tracking-tighter mb-14">
                    Why Choose Seek Marketing Partners as Your Digital Agency
                  </h3>
                  <p className='text-_1626 py-[24px] leading-normal 1024:text-_2131 1440:leading-[1.82] 1440:space-y-12 3xl:leading-normal'>
                    <strong>We focus on outcomes.</strong><br/><br/>Every engagement starts with clear goals, clean data, and a simple plan that links activity to pipeline. You get named owners, milestones, and reporting you can audit.<br/><br/>
                    <strong>Our team brings deep experience</strong> across the different digital marketing sectors, from regulated services to fast-moving ecommerce. We adapt playbooks to your industry, so strategy and execution fit the way your buyers research and decide.<br/><br/>
                    <strong>Delivery is transparent.</strong><br/><br/><strong>We show what happened, why it matters, and what we will do</strong> next. The result is a predictable cadence of improvements that compounds traffic, conversion, and revenue.
                  </p>

                  {/* Copy of the element below */}
                  <div className="hidden 3xl:flex flex-row items-stretch place-content-center gap-x-[61px] gap-y-5 mt-[63px]">
                    <Link 
                      to='/contact'
                      className="text-center text-_2024 1024:text-_3040 shadow-[10px_10px_5px_0px_rgba(128,128,128,0.8)] font-farnham-text px-4 py-2 w-full bg-[#13333F] rounded-[20px] text-white border-[3.5px] border-[#13333F]">
                      Learn More About Us
                    </Link>
                    <Link 
                      to='/contact'
                      className="text-center text-_2024 1024:text-_3040 shadow-[10px_10px_5px_0px_rgba(128,128,128,0.8)] font-farnham-text px-4 py-2 w-full bg-[#13333F] rounded-[20px] text-white border-[3.5px] border-[#13333F]">
                      See Our Case Studies
                    </Link>
                  </div>
                </div>

                <div className="hidden 1440:block 1440:w-[289px] 3xl:w-[403px] 3xl:!mt-2">
                  <div className="w-full block 1440:h-[289px] 3xl:h-[409px] bg-[#64707F] rounded-3xl 1440:py-10 3xl:py-14">
                    <img src={smp_logo_black} className="h-full mx-auto object-contain" style={{
                      filter: "brightness(0) saturate(100%) invert(13%) sepia(41%) saturate(667%) hue-rotate(149deg) brightness(94%) contrast(94%)"
                    }} />
                  </div>
                  <StaticImage
                    src={"../../images/industries_img1.jpg"}
                    alt="Industries"
                    className="w-full block 1440:h-[300px] 3xl:h-[303px] rounded-3xl mx-auto object-contain grayscale mt-[24px]"
                  />
                </div>
              </div>
              
              <div className="w-full  px-5 gap-y-[16px] 1024:pt-10 1024:pb-12 xl:pt-0 mx-auto place-content-center 1440:pt-5 1440:gap-x-[49px] 3xl:hidden grid grid-cols-1 1440:grid-cols-[441px_441px] 1024:grid-cols-[436px] 1024:gap-y-7">
                <Link 
                  to='/contact'
                  className="text-center text-_2024 1024:text-_3040 shadow-[10px_10px_5px_0px_rgba(128,128,128,0.8)] font-farnham-text px-4 py-3 w-full bg-[#13333F] rounded-[20px] text-white border-[3.5px] border-[#13333F]">
                  Learn More About Us
                </Link>
                <Link 
                  to='/contact'
                  className="text-center text-_2024 1024:text-_3040 shadow-[10px_10px_5px_0px_rgba(128,128,128,0.8)] font-farnham-text px-4 py-3 w-full bg-[#13333F] rounded-[20px] text-white border-[3.5px] border-[#13333F]">
                  See Our Case Studies
                </Link>
              </div>
              
            </div>

          </Content>

          {/* HIDDEN TEMP */}
          <div className='hidden select-none h-0 w-full'>

            {/* SECTION 2 */}
            <Content className="section-2 justify-items-center 1024:pb-8">
              <div className="hidden 3xl:grid grid-cols-[325px_325px_325px_325px] gap-x-5 gap-y-14">
                <IconCard title="Technology" offers={commonOffers} icon={icon_technology} href="/industries/technology"/>
                <IconCard title="Hotels" offers={commonOffers} icon={icon_hotel} href="/industries/hotels"/>
                <IconCard title="Automotive" offers={commonOffers} icon={icon_automotive} href="/industries/automotive-car-dealerships" />
                <IconCard title="Travel & Tourism" offers={commonOffers} icon={icon_travel} href="/industries/travel-and-tourism"/>
                <IconCard title="Cleaning Businesses" offers={commonOffers} icon={icon_cleaning_businesses} href="/industries/cleaning-companies"/>
                <IconCard title="Interior Designers" offers={commonOffers} icon={icon_interior_designers} href="/industries/interior-design"/>
                <IconCard title="Construction Companies" offers={commonOffers} icon={icon_construction} href="/industries/construction"/>
                <IconCard title="Dentists" offers={commonOffers} icon={icon_dentists} href="/industries/dentists-dental-clinics"/>
              </div>
              <div className="hidden xl:grid xl:grid-cols-[200px_200px_200px_200px] 1366:grid-cols-[231px_231px_231px_231px] 3xl:hidden gap-x-5 gap-y-14">
                <IconCard title="Technology" offers={commonOffers} icon={icon_technology} href="/industries/technology"/>
                <IconCard title="Hotels" offers={commonOffers} icon={icon_hotel} href="/industries/hotels"/>
                <IconCard title="Automotive" offers={commonOffers} icon={icon_automotive} href="/industries/automotive-car-dealerships" />
                <IconCard title="Travel & Tourism" offers={commonOffers} icon={icon_travel} href="/industries/travel-and-tourism"/>
                <IconCard title="Cleaning Businesses" offers={commonOffers} icon={icon_cleaning_businesses} href="/industries/cleaning-companies"/>
                <IconCard title="Interior Designers" offers={commonOffers} icon={icon_interior_designers} href="/industries/interior-design"/>
                <IconCard title="Construction Companies" offers={commonOffers} icon={icon_construction} href="/industries/construction"/>
                <IconCard title="Dentists" offers={commonOffers} icon={icon_dentists} href="/industries/dentists-dental-clinics"/>
                <IconCard title="Healthcare" offers={commonOffers} icon={icon_healthcare} href="/industries/healthcare"/>
                <IconCard title="Law Firms" offers={commonOffers} icon={icon_lawfirm} href="/industries/law-firms-lawyers"/>
                <IconCard title="Real Estate / Estate Agents" offers={commonOffers} icon={icon_estate_agent} href="/industries/real-estate" />
                <IconCard title="Startups" offers={commonOffers} icon={icon_startup} href="/industries/startups"/>
              </div>
              <div className="hidden 1024:grid xl:hidden grid-cols-[213px_213px_213px_213px] gap-x-5 gap-y-14 justify-center">
                <IconCard title="Technology" offers={commonOffers} icon={icon_technology} href="/industries/technology"/>
                <IconCard title="Hotels" offers={commonOffers} icon={icon_hotel} href="/industries/hotels"/>
                <IconCard title="Automotive" offers={commonOffers} icon={icon_automotive} href="/industries/automotive-car-dealerships" />
                <IconCard title="Travel & Tourism" offers={commonOffers} icon={icon_travel} href="/industries/travel-and-tourism"/>
                <IconCard title="Cleaning Businesses" offers={commonOffers} icon={icon_cleaning_businesses} href="/industries/cleaning-companies"/>
                <IconCard title="Interior Designers" offers={commonOffers} icon={icon_interior_designers} href="/industries/interior-design"/>
                <IconCard title="Construction Companies" offers={commonOffers} icon={icon_construction} href="/industries/construction"/>
                <IconCard title="Dentists" offers={commonOffers} icon={icon_dentists} href="/industries/dentists-dental-clinics"/>
                <IconCard title="Healthcare" offers={commonOffers} icon={icon_healthcare} href="/industries/healthcare"/>
                <IconCard title="Law Firms" offers={commonOffers} icon={icon_lawfirm} href="/industries/law-firms-lawyers"/>
                <IconCard title="Real Estate / Estate Agents" offers={commonOffers} icon={icon_estate_agent} href="/industries/real-estate" />
                <IconCard title="Startups" offers={commonOffers} icon={icon_startup} href="/industries/startups"/>
                {/*<IconCard title="Plumbers" offers={commonOffers} icon={icon_plumber} />
                <IconCard title="Pharmaceuticals" offers={commonOffers} icon={icon_pharmaceutical} />
                <IconCard title="Financial Services" offers={commonOffers} icon={icon_financial_services} />
                <IconCard title="ECommerce" offers={commonOffers} icon={icon_ecommerce} />*/}
              </div>
              <div className="block 1024:hidden px-5 space-y-8 w-full">
                {/* <h3 className="text-_3040 font-farnham-text tracking-tighter">
                  Digital Marketing Industries We Cover.
                </h3>
                <p className="text-_1826">
                  Click on each tile to learn more about how we make a difference in these industries.
                </p> */}
                <div className="grid grid-cols-2 gap-5 gap-y-3">
                  <IconCard title="Technology" offers={commonOffers} icon={icon_technology} href="/industries/technology"/>
                  <IconCard title="Hotels" offers={commonOffers} icon={icon_hotel} href="/industries/hotels"/>
                  <IconCard title="Automotive" offers={commonOffers} icon={icon_automotive} href="/industries/automotive-car-dealerships" />
                  <IconCard title="Travel & Tourism" offers={commonOffers} icon={icon_travel} href="/industries/travel-and-tourism"/>
                  <IconCard title="Cleaning Businesses" offers={commonOffers} icon={icon_cleaning_businesses} href="/industries/cleaning-companies"/>
                  <IconCard title="Interior Designers" offers={commonOffers} icon={icon_interior_designers} href="/industries/interior-design"/>
                  <IconCard title="Construction Companies" offers={commonOffers} icon={icon_construction} href="/industries/construction"/>
                  <IconCard title="Dentists" offers={commonOffers} icon={icon_dentists} href="/industries/dentists-dental-clinics"/>
                  <IconCard title="Healthcare" offers={commonOffers} icon={icon_healthcare} href="/industries/healthcare"/>
                  <IconCard title="Law Firms" offers={commonOffers} icon={icon_lawfirm} href="/industries/law-firms-lawyers"/>
                </div>
              </div>
            </Content>

            {/* SECTION 3 */}
            <Content className="section-3 pt-0 justify-items-center block 1024:hidden xl:!pt-5 xl:!pb-20 xl:block">
              <div className="hidden 3xl:grid grid-cols-[325px_325px_325px_325px] gap-x-5 gap-y-14">
                <IconCard title="Healthcare" offers={commonOffers} icon={icon_healthcare} href="/industries/healthcare"/>
                <IconCard title="Law Firms" offers={commonOffers} icon={icon_lawfirm} href="/industries/law-firms-lawyers"/>
                <IconCard title="Real Estate / Estate Agents" offers={commonOffers} icon={icon_estate_agent} href="/industries/real-estate" />
                <IconCard title="Startups" offers={commonOffers} icon={icon_startup} href="/industries/startups" />
                <IconCard title="Plumbers" offers={commonOffers} icon={icon_plumber} href="/industries/plumbing"/>
                <IconCard title="Pharmaceuticals" offers={commonOffers} icon={icon_pharmaceutical} href="/industries/pharmaceutical"/>
                <IconCard title="Financial Services" offers={commonOffers} icon={icon_financial_services} href="/industries/financial-services"/>
                <IconCard title="ECommerce" offers={commonOffers} icon={icon_ecommerce} href="/industries/ecommerce"/>
              </div>
              <div className="hidden xl:grid 3xl:hidden 1366:grid-cols-[231px_231px_231px_231px] xl:grid-cols-[200px_200px_200px_200px] gap-x-5 gap-y-16">
                <IconCard title="Plumbers" offers={commonOffers} icon={icon_plumber} href="/industries/plumbing"/>
                <IconCard title="Pharmaceuticals" offers={commonOffers} icon={icon_pharmaceutical} href="/industries/pharmaceutical"/>
                <IconCard title="Financial Services" offers={commonOffers} icon={icon_financial_services} href="/industries/financial-services" />
                <IconCard title="ECommerce" offers={commonOffers} icon={icon_ecommerce} href="/industries/ecommerce"/>
                {/* <div className="col-span-2">
                  <div className="w-full block h-[500px] bg-[#64707F] rounded-3xl py-14">
                    <img src={smp_logo_black} className="h-full mx-auto object-contain" style={{
                      filter: "brightness(0) saturate(100%) invert(13%) sepia(41%) saturate(667%) hue-rotate(149deg) brightness(94%) contrast(94%)"
                    }} />
                  </div>
                </div>
                <div className="col-span-2">
                  <StaticImage
                    src={"../../images/industries_img1.jpg"}
                    alt="Industries"
                    className="w-full block h-[500px] rounded-3xl mx-auto object-contain grayscale"
                  />
                </div> */}
              </div>
              <div className="block 1024:hidden px-5 space-y-8 w-full">
                {/* <h3 className="text-_3040 font-farnham-text tracking-tighter">
                  Digital Marketing Industries We Cover.
                </h3>
                <p className="text-_1826">
                  Click on each tile to learn more about how we make a difference in these industries.
                </p> */}
                <div className="grid grid-cols-2 gap-5 gap-y-3">
                  <IconCard title="Real Estate" icon={icon_estate_agent} href="/industries/real-estate" />
                  <IconCard title="Startups" icon={icon_startup} href="/industries/startups"/>
                  <IconCard title="Plumbers" icon={icon_plumber} href="/industries/plumbing"/>
                  <IconCard title="Pharmaceuticals" icon={icon_pharmaceutical} href="/industries/pharmaceutical"/>
                  <IconCard title="Financial Services" icon={icon_financial_services} href="/industries/financial-services"/>
                  <IconCard title="Ecommerce" icon={icon_ecommerce} href="/industries/ecommerce"/>
                  <IconCard title="Restaurant" icon={icon_restaurant} href="/industries/restaurant"/>
                  <IconCard title="Education" icon={icon_education} href="/industries/education" />
                  <IconCard title="Hospitality" icon={icon_hospitality} href="/industries/hospitality" />
                  <IconCard title="Fashion" icon={icon_fashion} href="/industries/fashion"/>
                </div>
              </div>
            </Content>

            {/* SECTION 4 */}
            <Content className="section-4 xs:!pt-0 1024:!py-3 justify-items-center xl:hidden">
              <div className="hidden 1024:block">
                <div className="grid grid-cols-[213px_213px_213px_213px] gap-x-5 gap-y-20 place-content-center self-center">
                  <IconCard title="Plumbers" offers={commonOffers} icon={icon_plumber} href="/industries/plumbing"/>
                  <IconCard title="Pharmaceuticals" offers={commonOffers} icon={icon_pharmaceutical} href="/industries/pharmaceutical"/>
                  <IconCard title="Financial Services" offers={commonOffers} icon={icon_financial_services} href="/industries/financial-services" />
                  <IconCard title="ECommerce" offers={commonOffers} icon={icon_ecommerce} href="/industries/ecommerce"/>
                </div>
                <div className="px-16">
                  <h3 className="text-_3646 font-farnham-text tracking-tighter pt-10 pb-16">
                    Why Choose Seek Marketing Partners as Your Digital Agency
                  </h3>
                  <div className="text-_2131 leading-normal space-y-11 pb-16">
                    <p>
                      <strong>We focus on outcomes.</strong><br/><br/>Every engagement starts with clear goals, clean data, and a simple plan that links activity to pipeline. You get named owners, milestones, and reporting you can audit.<br/><br/>
                      <strong>Our team brings deep experience</strong> across the different digital marketing sectors, from regulated services to fast-moving ecommerce. We adapt playbooks to your industry, so strategy and execution fit the way your buyers research and decide.<br/><br/>
                      <strong>Delivery is transparent.</strong><br/><br/>We show what happened, why it matters, and what we will do next. The result is a predictable cadence of improvements that compounds traffic, conversion, and revenue.
                    </p>

                    {/* <p><strong>We focus on outcomes.</strong></p>
                    <p>Every engagement starts with clear goals, clean data, and a simple plan that links activity to pipeline. You get named owners, milestones, and reporting you can audit.</p>
                    <p><strong>Our team brings deep experience</strong> across the different digital marketing sectors, from regulated services to fast-moving ecommerce. <strong>We adapt playbooks to your industry</strong>, so strategy and execution fit the way your buyers research and decide.</p>
                    <p><strong>Delivery is transparent.</strong></p>
                    <p><strong>We show what happened, why it matters, and what we will do</strong> next. The result is a predictable cadence of improvements that compounds traffic, conversion, and revenue.</p> */}
                  </div>
                  <div className="grid grid-cols-1 1024:grid-cols-2 1024:gap-x-20 1024:w-full 1440:grid-cols-[441px_441px] gap-y-5 1024:gap-y-7 1440:gap-x-[49px] 3xl:gap-x-[91px] place-self-center pb-20 mx-auto place-content-center">
                    <button className="text-_3040 font-farnham-text px-4 py-3 w-full bg-[#13333F] hover:border-seekred hover:bg-seekred rounded-[20px] text-white border-[3.5px] border-[#13333F]">
                      Learn More About Us
                    </button>
                    <Link 
                      to='/digital-marketing-case-studies/'
                      className="text-_3040 font-farnham-text text-center px-4 py-3 w-full bg-[#13333F] hover:border-seekred hover:bg-seekred rounded-[20px] text-white border-[3.5px] border-[#13333F]">
                      See Our Case Studies
                    </Link>
                  </div>
                </div>
              </div>
              <div className="block 1024:hidden px-5 space-y-8 w-full">
                {/* <h3 className="text-_3040 font-farnham-text tracking-tighter">
                  Digital Marketing Industries We Cover.
                </h3>
                <p className="text-_1826">
                  Click on each tile to learn more about how we make a difference in these industries.
                </p> */}
                <div className="grid grid-cols-2 gap-5 gap-y-3">
                  <IconCard title="Accountants" icon={icon_accountant} href="/industries/accountants" />
                  <IconCard title="Manufacturers" icon={icon_manufacturers} href="/industries/manufacturers" />
                  <IconCard title="Jewellery" icon={icon_jewellery} href="/industries/jewellery" />
                  <IconCard title="Funeral" icon={icon_funeral} href="/industries/funeral-service" />
                  <IconCard title="Small Businesses" icon={icon_small_business} href="/industries/small-businesses" />
                </div>
                <Link 
                  to='/contact'
                  className="mt-3 text-_1826 max-h-[64px] overflow-hidden font-farnham-text place-content-center w-full bg-seekred rounded-[20px] text-white flex flex-row items-center justify-center relative">
                  Book a Free Consultation <img src={hand_pointer_grey} className="h-[53px] w-[53px] -rotate-45"  alt=""/>
                </Link>
              </div>
            </Content>

              {/* SECTION 5 */}
            <Content className="section-5 w-full 1024:hidden 1440:block 1440:!py-28 3xl:!py-28">
              <h3 className="hidden 1440:block 3xl:hidden text-_3646 font-farnham-text tracking-tighter px-14 place-self-center mb-16">
                Why Choose Seek Marketing Partners as Your Digital Agency
              </h3>
              <div className="grid 3xl:grid-cols-[918px_409px] 1440:grid-cols-[660px_289px] gap-x-14 place-self-center">
                <div className="px-5 space-y-5 1024:space-y-0 1024:py-0 1024:px-0">
                  <h3 className="1440:hidden 3xl:block 3xl:pb-14 text-_3040 3xl:text-_3646 font-farnham-text tracking-tighter">
                    Why Choose Seek Marketing Partners as Your Digital Agency
                  </h3>
                  <div className="1440:mr-0 3xl:mr-10 text-_1630 leading-snug 1024:text-_2131 1024:leading-normal space-y-5 1440:space-y-12 1440:my-4 3xl:space-y-10 3xl:my-2 3xl:pb-10">
                    <p>
                      <strong>We focus on outcomes.</strong><br/><br/>Every engagement starts with clear goals, clean data, and a simple plan that links activity to pipeline. You get named owners, milestones, and reporting you can audit.<br/><br/>
                      <strong>Our team brings deep experience</strong> across the different digital marketing sectors, from regulated services to fast-moving ecommerce. We adapt playbooks to your industry, so strategy and execution fit the way your buyers research and decide.<br/><br/>
                      <strong>Delivery is transparent.</strong><br/><br/>We show what happened, why it matters, and what we will do next. The result is a predictable cadence of improvements that compounds traffic, conversion, and revenue.
                    </p>
                    {/* <p><strong>We focus on outcomes.</strong></p>
                    <p>Every engagement starts with clear goals, clean data, and a simple plan that links activity to pipeline. You get named owners, milestones, and reporting you can audit.</p>
                    <p><strong>Our team brings deep experience</strong> across the different digital marketing sectors, from regulated services to fast-moving ecommerce. <strong>We adapt playbooks to your industry</strong>, so strategy and execution fit the way your buyers research and decide.</p>
                    <p><strong>Delivery is transparent.</strong></p>
                    <p><strong>We show what happened, why it matters, and what we will do</strong> next. The result is a predictable cadence of improvements that compounds traffic, conversion, and revenue.</p> */}
                  </div>
                  <div className="grid grid-cols-1 1024:grid-cols-[436px] 1440:grid-cols-[441px_441px] gap-y-5 1024:gap-y-7 1440:gap-x-[49px] 3xl:justify-between mx-auto place-content-center 1440:hidden 3xl:mt-3 3xl:grid">
                    <Link 
                      to='/about'
                      className="text-center text-_2030 max-h-[50px] 3xl:max-h-none 3xl:text-_3040 shadow-[5px_5px_5px_0px_rgba(128,128,128,0.8)] hover:border-seekred hover:bg-seekred font-farnham-text px-4 py-2 w-full bg-[#13333F] rounded-[20px] text-white border-[3.5px] border-[#13333F]"
                    >
                      Learn More About Us
                    </Link>
                    <Link
                      to='/digital-marketing-case-studies/'
                      className="text-_2030 max-h-[50px] text-center 3xl:max-h-none 3xl:text-_3040 shadow-[5px_5px_5px_0px_rgba(128,128,128,0.8)] hover:border-seekred hover:bg-seekred font-farnham-text px-4 py-2 w-full bg-[#13333F] rounded-[20px] text-white border-[3.5px] border-[#13333F]">
                      See Our Case Studies
                    </Link>
                  </div>
                </div>
                <div className="hidden 1024:block 1440:w-[289px] 3xl:w-[403px] 1440:space-y-4 3xl:space-y-8">
                  <div className="w-full block 1440:h-[289px] 3xl:h-[409px] bg-[#64707F] rounded-3xl 1440:py-10 3xl:py-14">
                    <img src={smp_logo_black} className="h-full mx-auto object-contain" style={{
                      filter: "brightness(0) saturate(100%) invert(13%) sepia(41%) saturate(667%) hue-rotate(149deg) brightness(94%) contrast(94%)"
                    }} />
                  </div>
                  <StaticImage
                    src={"../../images/industries_img1.jpg"}
                    alt="Industries"
                    className="w-full block 1440:h-[300px] 3xl:h-[303px] rounded-3xl mx-auto object-contain grayscale"
                  />
                </div>
              </div>
              {/* <div className="3xl:hidden 1440:grid grid grid-cols-1 1024:grid-cols-[436px] 1440:grid-cols-[441px_441px] gap-y-5 1024:gap-y-7 1440:gap-x-[49px] 3xl:gap-x-[91px] justify-self-center mt-16">
                <button className="text-_3040 shadow-[5px_5px_5px_0px_rgba(128,128,128,0.8)] hover:border-seekred hover:bg-seekred font-farnham-text px-4 py-2 w-full bg-[#13333F] rounded-[20px] text-white border-[3.5px] border-[#13333F]">
                  Learn More About Us
                </button>
                <Link 
                  to='/digital-marketing-case-studies/'
                  className="text-_3040 text-center shadow-[5px_5px_5px_0px_rgba(128,128,128,0.8)] hover:border-seekred hover:bg-seekred font-farnham-text px-4 py-2 w-full bg-[#13333F] rounded-[20px] text-white border-[3.5px] border-[#13333F]">
                  See Our Case Studies
                </Link>
              </div> */}
            </Content>

          </div>

          {/* SECTION 6 */}
          <Content className="section-6 bg-black w-full place-content-start md:min-h-[600px] md:place-content-center 1024:min-h-[800px]">
            <div className="absolute top-0 bottom-0 right-0 min-w-full min-h-full z-0">
              <video
                playsInline
                autoPlay
                loop
                muted
                className="w-full h-full object-cover"
              >
                <source src={smp_video_bg} type="video/mp4" />
              </video>
            </div>
            <div className="relative place-self-center text-white grid grid-cols-1 gap-y-16 max-w-screen-xl 1024:pt-14 1024:pb-80 md:px-16">
              <div className="hidden xl:block xl:w-[101px] xl:h-[101px] 3xl:w-[165px] 3xl:h-[165px] bg-[#64707F] rounded-2xl 3xl:rounded-3xl py-3 3xl:py-5 place-self-center 1440:mb-[100px] 3xl:mb-20">
                <img src={smp_logo_black} className="h-full mx-auto object-contain" style={{
                  filter: "brightness(0) saturate(100%) invert(13%) sepia(41%) saturate(667%) hue-rotate(149deg) brightness(94%) contrast(94%)"
                }} />
              </div>
              <h2 className="text-_3040 1024:text-_4656 font-farnham-text tracking-tight place-self-center md:m-0">
                Ready to Grow <br className="block md:hidden" />in Your Sector?
              </h2>
              <p className="text-_1630 text-center md:text-_2030 1024:text-_2741 font-poppins place-self-center leading-normal px-8 1024:px-0 1366:px-20">
                Tell us about your goals and constraints. We will map quick wins and a practical plan for your digital marketing industries page and beyond.
              </p>
              <div className="w-full grid md:grid-cols-2 md:gap-x-10 xl:gap-x-11 1366:grid-cols-[441px_441px] 1024:grid-cols-[378px_378px] grid-cols-1 1024:gap-x-[35px] 1366:gap-x-[41px] place-content-center px-8 1024:px-0 1024:pt-7 gap-y-6">
                <Link 
                  to='/contact'
                  className="text-_2030 text-center xl:p-5 xl:text-_2636 xl:px-10 shadow-[5px_5px_5px_0px_rgba(128,128,128,0.8)] 1024:shadow-none 1440:text-_3040 font-farnham-text px-4 py-2 w-full bg-seekred rounded-3xl text-white border-[3.5px] border-seekred">
                  Book a Free Consultation
                </Link>
                <Link 
                  to='/contact'
                  className="text-_2030 text-center xl:p-5 xl:text-_2636 xl:px-10 shadow-[5px_5px_5px_0px_rgba(128,128,128,0.8)] 1024:shadow-none 1440:text-_3040 font-farnham-text px-4 py-2 w-full bg-black rounded-3xl text-white border-[3.5px] border-white">
                  Get a Free Website Audit
                </Link>
              </div>
            </div>
          </Content>

          {/* SECTION 7 */}
          <Content className="section-7 bg-repeat !pb-0 3xl:!py-0 !mb-0" style={{
            backgroundImage: `url("${smp_tile_bg}")`,
          }}>
            <div className="1440:max-w-screen-xl 3xl:max-w-screen-3xl mx-auto px-5 1024:px-10">
              <div className="grid 1440:grid-cols-1 3xl:grid-cols-[568px_auto] items-center gap-x-12 3xl:h-[800px]">
                <div className="hidden 3xl:block w-full h-[568px] bg-[#64707F] rounded-3xl py-16">
                  <img src={smp_logo_black} className="h-full mx-auto object-contain" style={{
                    filter: "brightness(0) saturate(100%) invert(13%) sepia(41%) saturate(667%) hue-rotate(149deg) brightness(94%) contrast(94%)"
                  }} />
                </div>
                <div className="px-0 1024:px-14 1440:px-28 3xl:py-0 3xl:px-0 pb-20">
                  <h3 className="text-center block mb-5 1024:hidden 3xl:block 3xl:text-left text-_3646 font-farnham-text tracking-tight 3xl:mb-9 px-0 3xl:px-[27px]">
                    Frequently Asked Questions
                  </h3>
                  <div className="hidden 1024:flex gap-x-8 3xl:hidden flex-row flex-nowrap items-center mb-9 px-[27px]">
                    <div className="w-[101px] h-[101px] bg-[#64707F] rounded-2xl py-3 place-self-center">
                      <img src={smp_logo_black} className="h-full mx-auto object-contain" style={{
                        filter: "brightness(0) saturate(100%) invert(13%) sepia(41%) saturate(667%) hue-rotate(149deg) brightness(94%) contrast(94%)"
                      }} />
                    </div>
                    <h3 className="text-_3646 font-farnham-text tracking-tight">
                      Frequently Asked Questions
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {Array.from(faqData).map((faq, index) => (
                      <details
                        key={index}
                        className="industries_accordion font-poppins w-full shadow-[5px_5px_5px_0px_rgba(128,128,128,0.4)] 3xl:shadow-none"
                        name="smp-industries-accordion"
                        open={index === 0}
                      >
                        <summary className="text-_1826 leading-normal font-semibold">{faq.question}</summary>
                        <p className="text-_1826 leading-normal 1440:mr-14 3xl:mr-20">{faq.answer}</p>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <Slice alias="footer" />
          </Content>
        </div>
      </div>
    </div>
  );
};

export default IndustriesPage;

export const data = graphql`
  query MyQuery {
    allWpIndustry(sort: {title: ASC}, filter: {status: {eq: "publish"}}) {
      nodes {
        title
        slug
        status
        industriesInner {
          hubIcon {
            node {
              sourceUrl
            }
          }
        }
      }
    }
  }
`;