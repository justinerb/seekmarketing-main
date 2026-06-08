import React, {useRef, useState} from 'react';
import {LiaAngleUpSolid, LiaAngleDownSolid} from "react-icons/lia";
import _, { isArray } from "lodash"

//  accordionitem component
const AccordionItem = ({question, answer, isOpen, onClick, questionColor = undefined, boldTitle = false, isLast = false}) => {
  const contentHeight = useRef();
  return (
    <div className={`${!isLast ? 'border-b border-b-seekblack' : '' } overflow-hidden text-_2536`}>
      <button
        className={`flex flex-row items-center justify-between w-full text-left py-9 pt-10 cursor-pointer border-0 ${isOpen ? 'active pb-2' : ''}`}
        onClick={onClick}>
        <p className={`text-_2434 ${questionColor || 'text-seekblack'} pr-5 ${boldTitle ? 'font-bold' : ''}`}>{question}</p>
        <div className="right-0 pb-1">
          {isOpen ? <LiaAngleUpSolid size="1.8em"/> : <LiaAngleDownSolid size="1.8em"/>}
        </div>
      </button>
      <div ref={contentHeight}
           className="overflow-hidden transition-all flex flex-col"
           style={
             isOpen
               ? {height: contentHeight.current.scrollHeight}
               : {height: "0px"}
           }>
        {isArray(answer) ? answer.map((item, index) =>(
          <div key={index} className="py-4 px-2.5 pr-16 text-lg pt-0 pb-8 pl-0 [&>a]:!text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{__html: item}}></div>
        )) : (
          <div className="py-4 px-2.5 pr-16 text-lg pt-0 pb-8 pl-0 [&>a]:!text-seekred [&>a]:hover:!underline" dangerouslySetInnerHTML={{__html: answer}}></div>
        )}
      </div>
    </div>
  )
}

const Accordion = ({data, max = -1, boldTitle = false, questionColor = 'text-seekblack', hideLastBorder = false}) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const items = _.take(data, (max <= 0 ? data.length : max));

  return (
    <div>
      {_.map(items, (item, index) => (
        <AccordionItem
          key={index}
          question={item.question}
          answer={item.answer}
          isOpen={activeIndex === index}
          boldTitle={boldTitle}
          onClick={() => setActiveIndex((prevIndex) => (prevIndex === index ? null : index))}
          questionColor={questionColor}
          isLast={ hideLastBorder ? (index === items.length - 1) : false }
        />
      ))}
      {/*{_.take(data, (max <= 0 ? data.length : max)).map((item, index) => (
        <AccordionItem
          key={index}
          question={item.question}
          answer={item.answer}
          isOpen={activeIndex === index}
          onClick={() => setActiveIndex((prevIndex) => (prevIndex === index ? null : index))}
          isLast={index === (max || data.length - 1)}
        />
      ))}*/}
    </div>
  );
};

export default Accordion;