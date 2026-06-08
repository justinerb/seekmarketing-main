import React from "react";

const CardContent = ({
  cardNumber,
  cardTitle,
  children,
  cardStyle = "bg-seekblack shadow-card min-h-[248px]",
}) => {
  return (
    <div
      className={`flex flex-row gap-[25px] px-5 pt-[30px] pb-10 ${cardStyle}`}
    >
      {cardNumber && (
        <span className="text-_4656 text-seekred font-farnham-text font-semibold">
          {cardNumber}
        </span>
      )}
      <div className="flex flex-col gap-[30px] pt-5">
        {cardTitle && (
          <h3 className="text-_2125 text-seekred font-poppins font-medium">
            {cardTitle}
          </h3>
        )}
        {children}
      </div>
    </div>
  );
};

export default CardContent;
