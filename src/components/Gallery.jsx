import { useState, useEffect } from "react";
import slideImg1 from "../assets/gallery/slideImg1.webp";
import slideImg2 from "../assets/gallery/slideImg2.webp";
import slideImg3 from "../assets/gallery/slideImg3.webp";
import slideImg4 from "../assets/gallery/slideImg4.webp";
import slideImg5 from "../assets/gallery/slideImg5.webp";

const Gallery = () => {
  const images = [slideImg1, slideImg2, slideImg3, slideImg4, slideImg5];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section
      id="gallery"
      className="d-flex align-items-center justify-content-center text-center text-white position-relative"
      style={{
        height: "90vh",
        backgroundImage: `url(${images[currentIndex]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        transition: "background-image 1s ease-in-out",
      }}
    >
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.3)" }}
      ></div>

      <div className="position-relative z-1">
        <h1 className="display-4 fw-bold">Our Gallery</h1>
      </div>

      <button
        className="btn btn-light position-absolute top-50 start-0 translate-middle-y ms-3"
        onClick={prevSlide}
        style={{ opacity: 0.7 }}
      >
        ❮
      </button>

      <button
        className="btn btn-light position-absolute top-50 end-0 translate-middle-y me-3"
        onClick={nextSlide}
        style={{ opacity: 0.7 }}
      >
        ❯
      </button>

      <div className="position-absolute bottom-0 start-50 translate-middle-x mb-3 d-flex gap-2">
        {images.map((_, index) => (
          <span key={index}
            onClick={() => goToSlide(index)}
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              display: "inline-block",
              backgroundColor:
                index === currentIndex ? "#fff" : "rgba(255,255,255,0.5)",
              cursor: "pointer",
              transition: "background-color 0.3s",
            }}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
