import React from "react";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

const DynamicImage = ({
  src,
  images,
  alt = "",
  className = "",
  objectFit = "cover",
}) => {
  if (!images || images.length === 0) {
    return <div className="bg-gray-200 w-full h-full">Missing images</div>;
  }

  // Matching by filename OR full relativePath
  const imageNode = images.find(
    (img) =>
      img.relativePath === src || img.name === src.replace(/\.[^/.]+$/, "") // allow passing "photo" instead of "photo.jpg"
  );

  if (!imageNode) {
    return (
      <div className="bg-red-100 text-red-600 p-2">Image not found: {src}</div>
    );
  }

  const image = getImage(imageNode);

  return (
    <GatsbyImage
      image={image}
      alt={alt}
      className={className}
      objectFit={objectFit}
    />
  );
};

export default DynamicImage;
