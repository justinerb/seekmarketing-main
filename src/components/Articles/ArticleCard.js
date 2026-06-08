import React from "react";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

const ArticleCard = ({ data }) => {
  const image = getImage(data.featuredimage);
  const regex = /(<([^>]+)>)/gi;
  const content = data.content.replace(regex, "") + "...";
  return (
    <div className="flex flex-col md:gap-[25px] gap-5 w-full bg-seeklightgrey">
      {/* PLACE HOLDER IMAGE */}
      {image ? (
        <GatsbyImage
          alt={data.title}
          image={image}
          className="!w-full !h-auto max-w-full max-h-[349px] article-card"
        />
      ) : (
        <div className="bg-seekblack h-[349px]" />
      )}

      <div className="flex flex-col gap-[25px] md:px-[37px] sm:px-5 px-[37px] md:pb-[45px] pb-6 text-center">
        <h3 className="text-_2131 font-farnham-text">{data.title}</h3>
        <p
          className="text-_1424 text-[#888890] md:block sm:hidden block"
          dangerouslySetInnerHTML={{ __html: content }}
        ></p>
        <Link to={`/digital-marketing-blog/${data.slug}`}>
          <button className="md:text-_1729 sm:text-_1114 text-_1729 font-semibold align-middle md:px-[45px] px-5 md:py-[13px] sm:py-1.5 py-[13px] border border-seekred hover:bg-seekred hover:text-white">
            READ MORE
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ArticleCard;
