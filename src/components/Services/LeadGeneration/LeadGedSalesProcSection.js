import React from 'react';

const LeadGedSalesProcSection = () => {
  return (
    <section className="xl:max-w-screen-3xl xl:mx-auto px-12 py-14 1024:px-20 2xl:px-24 2xl:py-18 3xl:py-20 3xl:px-32 4xl:p-0">
      <div className="text-center space-y-10 text-_1626 text-seekblack">
        <p className="text-_3646 font-farnham-text">
          Integrating Lead Generation with Your Sales Process
        </p>
        <p className="max-w-[1109px] mx-auto font-poppins text-_1626">
          Our lead generation services are designed to integrate seamlessly with your sales process, 
          ensuring smooth data flow and strong alignment between marketing and sales teams. By connecting 
          the right leads to the right people at the right time, we help you turn prospects into loyal customers 
          more efficiently.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 text-white items-stretch text-_1626 pt-14">

        <div className="bg-seekblack p-12 px-10 xl:min-h-[480px]">
          <p className="text-_2131 3xl:text-_2434 pb-10 text-center">Seamless CRM Integration</p>
          <p className="font-poppins text-_1626">
            Our lead generation services work smoothly with your customer relationship management (CRM) system. This
            means your sales team can easily see and use the information about new leads. We make sure everything is
            connected properly so your sales team has all the information they need to follow up with the best leads.
          </p>
        </div>

        <div className="bg-seekblack p-12 px-10 xl:min-h-[480px]">
          <p className="text-_2131 3xl:text-_2434 pb-10 text-center">Sales and Marketing Alignment</p>
          <p className="font-poppins text-_1626">
            We work closely with your sales team to make sure our marketing efforts match their goals. This helps turn
            more leads into customers. We have meetings with both sales and marketing teams to make sure everyone is
            working towards the same goals. This includes creating content, deciding how to score leads, and figuring
            out which leads are ready for sales contact.
          </p>
        </div>

        <div className="bg-seekblack p-12 px-10 xl:min-h-[480px]">
          <p className="text-_2131 3xl:text-_2434 pb-10 text-center">Lead Handoff and Follow-up Protocols</p>
          <p className="font-poppins text-_1626">
            We set up clear processes for managing leads, including when to pass them to sales and how to follow up.
            This ensures that no potential customer is forgotten. We provide detailed information about each lead,
            including what they've shown interest in and how they've interacted with your marketing. We help your
            sales team create follow-up plans that use this information to connect better with each lead.
          </p>
        </div>

      </div>
    </section>
  );
};

export default LeadGedSalesProcSection;