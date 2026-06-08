import React from 'react';
import {Link} from "gatsby";

const DealFlowSection = () => {
  return (
    <section className="px-12 py-14 1024:px-20 1024:py-24 2xl:px-24 2xl:py-24 3xl:py-20 3xl:px-32 4xl:p-0 bg-seekblue mb-24">
      <div className="xl:max-w-screen-3xl xl:mx-auto text-white text-center 2xl:px-20 space-y-8">
        <p className="font-poppins text-_3646">Get a Lead Generation Consultation</p>
        <p className="font-poppins text-_2131">
          Struggling with low-quality leads or inconsistent deal flow? Our lead generation services are 
          built to solve exactly that by identifying and attracting the right buyers, not just more names 
          on a list.
        </p>
        <p className="font-poppins text-_1626">
          Book a consultation with Seek Marketing Partners and get clear, actionable insight 
          into how your current funnel is performing and how it could be working harder. We’ll 
          review your goals, assess your existing strategy, and identify high-impact opportunities 
          for improvement.
        </p>
        <p className="font-poppins text-_1626">
          Every business is different, so our recommendations are tailored, data-backed, and built 
          to scale with you. Start a conversation today and take the first step toward a more predictable, 
          profitable lead generation engine.
        </p>
        <div className="py-5">
          <Link to="/contact" className="font-farnham-text bg-seekred text-_1826 py-3 px-10 rounded-2xl mx-auto shadow-[5px_5px_3px_0px_rgba(255,_255,_255,_0.3)] transform transition-transform duration-200 ease-in-out hover:scale-95">
            Get a Lead Generation Consultation Today
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DealFlowSection;