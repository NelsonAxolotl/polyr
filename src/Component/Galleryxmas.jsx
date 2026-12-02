import { useEffect } from "react";
import "./Galleryxmas.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import xmas2 from "../Pic/xmas2.webp";
import xmas3 from "../Pic/xmas3.webp";

const images = [
  { src: xmas2, alt: "Poly Xmas - Photo 2" },
  { src: xmas3, alt: "Poly Xmas - Photo 3" },
];

const GalleryXmas = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    });

    const elements = document.querySelectorAll(".animate-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
        },
      },
    ],
  };

  return (
    <div className="gallery-xmas-container">
      <Slider {...settings}>
        {images.map((image, index) => (
          <div className="gallery-xmas-item" key={index}>
            <img
              src={image.src}
              alt={image.alt}
              className="gallery-xmas-image"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default GalleryXmas;
