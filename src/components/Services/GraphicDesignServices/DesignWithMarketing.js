import React from 'react';
import InfinityIcon from "../../InfinityIcon";

const DesignWithMarketing = ({ header, content }) => {
  return (
    <section className="text-_1626 bg-gray-100 p-10 md:px-14 md:py-10 xl:px-20 2xl:px-32">
      <div className="py-5 xl:py-8 flex flex-col flex-1 gap-8 text-seekblack [&_p]:text-left [&_p]:font-poppins [&_a]:text-seekred [&_a]:hover:!underline]">
        <h2 className="text-_3646 text-seekblack font-farnham-text text-center">
          {header}
        </h2>
        {content && (content)}
      </div>
    </section>
  );
};

export default DesignWithMarketing;