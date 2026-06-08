import React from "react";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { Link } from "gatsby";

const FeaturedArticles = ({ data }) => {
  const image = getImage(data.featuredimage);
  const regex = /(<([^>]+)>)/gi;
  const content = data.content.replace(regex, "") + "...";
  return (
    <div className="flex flex-col max-w-full md:px-[50px] px-[30px] py-[30px] bg-seekblue">
      <div className="relative w-full mb-11">
        {/* PLACE HOLDER IMAGE */}
        {image ? (
          <GatsbyImage
            alt={data.title}
            image={image}
            className="!w-full md:!h-[484px] max-w-full max-h-[484px] featured-article-card"
          />
        ) : (
          <div className="bg-seekblack h-[484px]" />
        )}

        <span className="text-_1212 text-white flex px-[47px] py-[14px] bg-seekgrey w-fit absolute left-10 bottom-[-18px]">
          LATEST ARTICLE
        </span>
      </div>
      <h2 className="text-_3646 text-white mb-5">{data.title}</h2>
      <p
        className="text-_1626 text-white mb-5"
        dangerouslySetInnerHTML={{ __html: content }}
      ></p>
      <div className="w-full flex justify-end">
        <Link to={`/digital-marketing-blog/${data.slug}`}>
          <button className="bg-seekred px-[45px] py-[13px] text-_1729 text-white font-semibold">
            READ MORE
          </button>
        </Link>
      </div>
    </div>
  );
};

export default FeaturedArticles;
