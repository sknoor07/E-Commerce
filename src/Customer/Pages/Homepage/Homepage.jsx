import React from "react";
import MainCarosel from "../../Components/Carosel/MainCarosel";
import HomeSectionCarosal from "../../Components/Carosel/HomeSectionCarosal";
import { mens_kurta } from "../../Data/men_kurta";
import Footer from "../../Components/Footer/Footer";

function Homepage() {
  return (
    <div>
      <div>Homepage</div>
      <MainCarosel />
      <div className="space-y-10 py-200 flex flex-col justify-center px-5 lg:px-10">
        <HomeSectionCarosal data={mens_kurta} sectionName={"Mens Kurta"} />
        <HomeSectionCarosal data={mens_kurta} sectionName={"Mens Kurta"} />
        <HomeSectionCarosal data={mens_kurta} sectionName={"Mens Kurta"} />
        <HomeSectionCarosal data={mens_kurta} sectionName={"Mens Kurta"} />
        <HomeSectionCarosal data={mens_kurta} sectionName={"Mens Kurta"} />
        <HomeSectionCarosal data={mens_kurta} sectionName={"Mens Kurta"} />
      </div>
    </div>
  );
}

export default Homepage;
