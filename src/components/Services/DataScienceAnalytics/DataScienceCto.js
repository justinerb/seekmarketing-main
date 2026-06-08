import { Link } from 'gatsby';
import React from 'react';

const DataScienceCto = () => {
  return (
    <section className="bg-seekblue text-white">
      <div className="xl:max-w-screen-3xl xl:m-auto px-10 lg:px-24 py-14">
        <div className="text-center grid grid-cols-1 lg:grid-cols-2 lg:gap-10 xl:gap-16 2xl:gap-24 justify-evenly items-center text-_1626">
          <p className="lg:text-right text-_3545 font-farnham-text pb-8 xl:pb-0">Work With a Reliable<br />Data Science Marketing Agency</p>
          <p className="lg:text-left text-_1626">Stop guessing. Start scaling. With Seek’s digital marketing analytics services, you’ll gain the tools, insights, and strategies to grow smarter and faster. Let’s uncover what your data is trying to tell you.</p>
        </div>
        <Link to='/contact' target='_self'>
          <button className="font-farnham-text text-_1826 bg-seekred py-3 px-20 mt-8 block rounded-2xl mx-auto transform transition-transform duration-200 ease-in-out hover:scale-95">
            Get a Data Science &amp; Analytics Consultation
          </button>
        </Link>
      </div>
    </section>
  );
};

export default DataScienceCto;