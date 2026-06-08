import React, { useRef, useState } from 'react';
import { LiaAngleUpSolid, LiaAngleDownSolid } from "react-icons/lia";
import _ from "lodash"

//  accordionitem component
const AccordionItem = ({ title, description, icon, isOpen, onClick, boldTitle = false, isLast = false }) => {
  const contentHeight = useRef();
  console.log(description)
  return (
    <div className={`${!isLast ? 'mb-6' : ''} border-2 border-solid border-black overflow-hidden text-_2536`}>
      <button
        className={`flex flex-col-reverse lg:flex-row items-center lg:justify-between bg-seekred w-full text-left py-6 px-6 lg:px-8 cursor-pointer ${isOpen ? 'active' : ''}`}
        onClick={onClick}>
        <div className='flex w-full lg:w-auto items-end lg:items-center gap-4 lg:gap-6'>
          {icon}
          <p className={`text-white text-_2125 pr-5 ${boldTitle ? 'font-bold' : ''}`}>{title}</p>
        </div>
        <div className="flex w-full lg:w-auto items-center justify-end lg:justify-center gap-4 right-0">
          <p className='text-white text-_1626'>{isOpen ? "Read Less" : "Read More"}</p>
          {isOpen ? <LiaAngleUpSolid size="1.8em" color='#fff' /> : <LiaAngleDownSolid size="1.8em" color='#fff' />}
        </div>
      </button>
      <div ref={contentHeight}
        className="overflow-hidden transition-all bg-white"
        style={
          isOpen
            ? { height: contentHeight.current.scrollHeight }
            : { height: "0px" }
        }>
        {description}
      </div>
    </div>
  )
}

const ServicesAccordion = ({ data, max = -1, boldTitle = false, hideLastBorder = false }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const items = _.take(data, (max <= 0 ? data.length : max));

  return (
    <div>
      {_.map(items, (item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          description={item.description}
          icon={item.icon}
          isOpen={activeIndex === index}
          boldTitle={boldTitle}
          onClick={() => setActiveIndex((prevIndex) => (prevIndex === index ? null : index))}
          isLast={hideLastBorder ? (index === items.length - 1) : false}
        />
      ))}
      {/*{_.take(data, (max <= 0 ? data.length : max)).map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          description={item.description}
          isOpen={activeIndex === index}
          onClick={() => setActiveIndex((prevIndex) => (prevIndex === index ? null : index))}
          isLast={index === (max || data.length - 1)}
        />
      ))}*/}
    </div>
  );
};

export default ServicesAccordion;