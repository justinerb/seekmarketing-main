import React from "react";

const IndustriesWeServe = () => {
    return(
        <section className="bg-[#EEEEEE] py-10 px-10 lg:px-24">
            <div className="grid">
            <span className="text-seekblack font-farnham-text text-_3646 text-center">Industries We Serve</span>
            <span className="text-center font-poppins text-_1626 mt-8">Our conversion rate optimisation specialists work across sectors, with particular expertise in:</span>
            </div>
            <div className="overflow-x-auto snap-x snap-mandatory border border-black my-10 shadow-[10px_10px_0px_0px_rgba(0,_0,_0,_0.3)] xl:shadow-none xl:border-0 xl:overflow-x-[inherit]">
          <table className="w-[400%] md:w-[200%] xl:w-full border-0 table table-fixed xl:border border-collapse">
            <tr className="bg-seekblack text-_2131 text-center text-white">
              <td className="font-farnham-text py-5 px-10 border border-seekred">E-commerce & Retail</td>
              <td className="font-farnham-text py-5 px-10 border border-seekred">B2B & Lead Generation</td>
              <td className="font-farnham-text py-5 px-10 border border-seekred">SaaS & Software</td>
              <td className="font-farnham-text py-5 px-10 border border-seekred">Multi-Site Enterprise Brands</td>
            </tr>
            <tr className="text-_1626">
              <td className="p-5 border border-seekblack w-[50%]">
              We optimise product pages, reduce cart abandonment, and increase average order values with techniques like dynamic offers, urgency triggers, and simplified checkout flows.
              </td>
              <td className="p-5 border border-seekblack">
              We streamline your funnel, clarify your value prop, and make form submissions frictionless. Whether you need more demo bookings, quote requests, or contact form fills, we help you get them.
              </td>
              <td className="p-5 border border-seekblack">
              From trial signups to onboarding and beyond, our conversion optimisation services help turn freemium users into paying customers. We test in-product CTAs, landing page structures, and onboarding copy for maximum impact
              </td>
              <td className="p-5 border border-seekblack">
              We bring structure to CRO for businesses with multiple web properties or brands under one roof, ensuring consistency, scalability, and performance.
              </td>
            </tr>
          </table>
        </div>
        </section>
    )
}

export default IndustriesWeServe