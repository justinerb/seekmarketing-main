import React from 'react';
import InfinityIcon from "../../InfinityIcon";

const ImportanceOfGraphicDesign = ({ header, content }) => {
  return (
    <section className="text-_1626 bg-seekgrey p-10 md:px-14 md:py-10 xl:px-20 2xl:px-32">
      <div className="pb-5 xl:pb-16 flex flex-col flex-1 gap-8 text-white [&_p]:text-left [&_p]:font-poppins [&_a]:text-seekred [&_a]:hover:!underline]">
        <h2 className="text-_3646 text-white font-farnham-text text-center">
          {header}
        </h2>
        {content && (content)}
      </div>
    </section>
  );
};

export default ImportanceOfGraphicDesign;