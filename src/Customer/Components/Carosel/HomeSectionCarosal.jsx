import React from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import HomeSectionCard from "../HomeSection/HomeSectionCard";
import { Button } from "@mui/material";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import { mens_kurta } from "../../Data/men_kurta";

function HomeSectionCarosal({ data, sectionName }) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [itemsPerView, setItemsPerView] = React.useState(6);

  const responsive = React.useMemo(
    () => ({
      0: { items: 2 },
      720: { items: 3 },
      1024: { items: 6 },
    }),
    []
  );

  // items: memoized so identity doesn't change each render
  const items = React.useMemo(() => {
    return data.slice(0, 10).map((product, i) => {
      // use a stable key: prefer product.id if available, else fallback to index
      const key = product.id ?? `product-${i}`;
      return <HomeSectionCard key={key} product={product} />;
    });
  }, []);

  // Detect current items visible based on window width
  React.useEffect(() => {
    const updateItemsPerView = () => {
      const width = window.innerWidth;
      if (width < 720) setItemsPerView(2);
      else if (width < 1024) setItemsPerView(3);
      else setItemsPerView(6);
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  const slidePrev = () => {
    setActiveIndex((prev) => Math.max(prev - 1, 0));
  };

  const slideNext = () => {
    const maxIndex = items.length - itemsPerView;
    setActiveIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const syncActiveIndex = ({ item }) => setActiveIndex(item);

  return (
    <div className="relative px-4 lg:px-8">
      <h2 className="text-2xl font-extrabold text-gray-800 py-5">
        {sectionName}
      </h2>
      <div className="relative p-5">
        {/* Left Button */}
        {activeIndex !== 0 && (
          <Button
            variant="contained"
            className="z-50 bg-white"
            onClick={slidePrev}
            sx={{
              position: "absolute",
              top: "8rem",
              left: "0rem",
              transform: "translateX(-50%) rotate(90deg)",
              bgcolor: "white",
              boxShadow: 3,
            }}
            aria-label="previous"
          >
            <KeyboardArrowLeftIcon
              sx={{ transform: "rotate(-90deg)", color: "black" }}
            />
          </Button>
        )}

        {/* Carousel */}
        <AliceCarousel
          mouseTracking
          items={items}
          responsive={responsive}
          disableButtonsControls
          disableDotsControls
          onSlideChanged={syncActiveIndex}
          activeIndex={activeIndex}
        />

        {/* Right Button */}
        {activeIndex !== items.length - 6 && (
          <Button
            variant="contained"
            className="z-50 bg-white"
            onClick={slideNext}
            sx={{
              position: "absolute",
              top: "8rem",
              right: "0rem",
              transform: "translateX(50%) rotate(90deg)",
              bgcolor: "white",
              boxShadow: 3,
            }}
            aria-label="previous"
          >
            <KeyboardArrowLeftIcon
              sx={{ transform: "rotate(90deg)", color: "black" }}
            />
          </Button>
        )}
      </div>
    </div>
  );
}

export default HomeSectionCarosal;
