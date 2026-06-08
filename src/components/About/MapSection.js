import React from 'react';
import MapImage from '../../images/MapBg.jpg'

const MapSection = () => {
  return (
    <section className="lg:py-[30px]">
      <div className="xl:max-w-screen-xl xl:m-auto">
        <img src={MapImage} alt="Map" className="w-full"
             style={{
               backgroundSize: "cover",
               backgroundPosition: "center",
             }} />
      </div>
    </section>
  );
};

export default MapSection;