import React from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { MainCarosalData } from "./MainCarosalData";

function MainCarosel() {
  const items = MainCarosalData.map((data) => {
    return (
      <img
        className="cursor-pointer "
        role="presentation"
        src={data.image}
        alt={data.alt}
      />
    );
  });
  return (
    <div>
      <AliceCarousel
        items={items}
        disableButtonsControls
        infinite
        autoPlay
        autoPlayInterval={2000}
      />
    </div>
  );
}

export default MainCarosel;
