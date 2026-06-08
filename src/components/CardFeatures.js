import React, { useEffect, useRef, useState } from "react";
import { Link } from "gatsby";

const CardFeatures = ({ title, content, children, classStyle, buttonLink }) => {
  const rootRef = useRef(null);
  const rowRef = useRef(null);
  const titleRef = useRef(null);
  const [isGroupWrapped, setIsGroupWrapped] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const row = rowRef.current;
    const titleEl = titleRef.current;

    if (!root || !row || !titleEl) return;

    const group = root.parentElement;
    if (!group) return;

    root.dataset.cardFeaturesItem = "1";

    const syncGroupWrapState = () => {
      const items = group.querySelectorAll('[data-card-features-item="1"]');
      const hasWrappedItem = Array.from(items).some(
        (item) => item.dataset.cardFeaturesNeedsWrap === "1"
      );

      group.dataset.cardFeaturesWrapped = hasWrappedItem ? "1" : "0";
      setIsGroupWrapped(hasWrappedItem);
    };

    const measureNeedsWrap = () => {
      // Measure if title+icon can stay side by side without forcing a wrapped row.
      const iconEl = row.firstElementChild;
      const rowWidth = row.clientWidth;
      const iconWidth = iconEl ? iconEl.getBoundingClientRect().width : 0;
      const gap = parseFloat(getComputedStyle(row).columnGap || "0");
      const availableTitleWidth = Math.max(0, rowWidth - iconWidth - gap);
      const titleWidth = titleEl.scrollWidth;
      const needsWrap = titleWidth > availableTitleWidth;

      root.dataset.cardFeaturesNeedsWrap = needsWrap ? "1" : "0";
      syncGroupWrapState();
    };

    const groupObserver = new MutationObserver(() => {
      setIsGroupWrapped(group.dataset.cardFeaturesWrapped === "1");
    });

    const resizeObserver = new ResizeObserver(() => {
      measureNeedsWrap();
    });

    groupObserver.observe(group, {
      attributes: true,
      attributeFilter: ["data-card-features-wrapped"],
    });

    resizeObserver.observe(row);
    resizeObserver.observe(titleEl);
    measureNeedsWrap();

    return () => {
      groupObserver.disconnect();
      resizeObserver.disconnect();
      delete root.dataset.cardFeaturesNeedsWrap;
      syncGroupWrapState();
    };
  }, [title]);

  return (
    <div ref={rootRef} className={`w-full shadow-card ${classStyle}`}>
      <div className="w-full flex flex-col gap-4 items-center px-8 420:px-[45px] py-[25px] bg-[#EEEEEE] hover:bg-[#FFFF96] shadow-inner min-h-[302px] h-full">
        <div
          ref={rowRef}
          className={`w-full flex gap-4 items-center justify-center ${
            isGroupWrapped ? "flex-col" : "flex-row"
          }`}
        >
          {children}
          {title && (
            <h3
              ref={titleRef}
              className={`text-_2131 text-seekblack font-farnham-text xl:min-w-0 ${
                isGroupWrapped ? "text-center" : "text-left"
              }`}
            >
              {title}
            </h3>
          )}
        </div>
        {content && (
          <p
            className="text-_1626 text-seekblack font-poppins [&>a]:!text-seekred [&>a]:!hover:underline"
            dangerouslySetInnerHTML={{ __html: content }}
          ></p>
        )}
        {buttonLink && (
          <Link to={buttonLink} target="_self" className="w-full 420:w-auto flex justify-center font-farnham-text bg-seekred text-_1626 1024:text-_1826 text-white py-3 px-3 420:px-20 1024:my-5 rounded-2xl font-semibold shadow-lg shadow-[#6F7B8A] hover:scale-95 transition-transform">
            Learn More
          </Link>
        )}
      </div>
    </div>
  );
};

export default CardFeatures;
