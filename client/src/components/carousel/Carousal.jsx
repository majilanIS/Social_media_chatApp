import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import classes from "./Carousal.module.css";

import images from "../../assets/data.js";

const Carousal = () => {
  return (
    <div className={classes.carousel_container}>
      {/* Carousel */}
      <Carousel
          autoPlay
          interval={2000}
          infiniteLoop
          showIndicators={false}
          showThumbs={false}
          stopOnHover={false}
        >

        {images.map((ImageItem, index) => (
          <div key={index}>
            <img src={ImageItem} alt={`slide-${index}`} />
          </div>
        ))}
      </Carousel>
       {/* Background */}
      <div className={classes.hero_img}></div>
    </div>
  );
};

export default Carousal;
