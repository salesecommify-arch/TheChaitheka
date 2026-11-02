
import React, { useState, useEffect, useRef } from "react";

const images = [
  { src: "./testimonial1.jpeg", alt: "Image 1" },
  { src: "./testimonial2.jpeg", alt: "Image 2" },
  { src: "./testimonial3.jpeg", alt: "Image 3" },
  { src: "./testimonial4.jpeg", alt: "Image 4" },
  { src: "./testimonial5.jpeg", alt: "Image 5" },
  { src: "./testimonial6.jpeg", alt: "Image 6" },
];

const styles = `
  .image-gallery {
    width: 100%;
    padding: 124px 5%;
    box-sizing: border-box;
    background: #fff;
    overflow: hidden;
  }

  .image-gallery-inner {
    position: relative;
    max-width: 1400px;
    margin: 0 auto;
  }

  .image-gallery-track {
    display: flex;
    gap: 20px;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    scrollbar-width: none;
    -ms-overflow-style: none;
    padding: 4px 2px 12px;
  }

  .image-gallery-track::-webkit-scrollbar {
    display: none;
  }

  .image-gallery-item {
    position: relative;
    flex: 0 0 calc((100% - 40px) / 3);
    min-width: 0;
    padding: 0;
    border: none;
    border-radius: 14px;
    overflow: hidden;
    background: #f5f0eb;
    cursor: pointer;
    scroll-snap-align: start;
  }

  .image-gallery-item img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    transition: transform .5s ease;
  }

  .image-gallery-item:hover img {
    transform: scale(1.04);
  }

  .image-gallery-arrow {
    position: absolute;
    z-index: 5;
    top: 50%;
    transform: translateY(-50%);
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 1px solid #e8e0d8;
    border-radius: 50%;
    background: #fff;
    color: #222;
    font-size: 23px;
    cursor: pointer;
    box-shadow: 0 3px 14px rgba(0, 0, 0, .12);
    transition: background .2s ease, color .2s ease;
  }

  .image-gallery-arrow:hover {
    background: #222;
    color: #fff;
  }

  .image-gallery-arrow:disabled {
    opacity: .35;
    cursor: default;
  }

  .image-gallery-arrow.prev {
    left: -22px;
  }

  .image-gallery-arrow.next {
    right: -22px;
  }

  .image-gallery-dots {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin-top: 18px;
  }

  .image-gallery-dot {
    width: 7px;
    height: 7px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: #d5d5d5;
    cursor: pointer;
    transition: width .25s ease, background .25s ease;
  }

  .image-gallery-dot.active {
    width: 22px;
    border-radius: 10px;
    background: #a17b50;
  }

  .image-lightbox {
    position: fixed;
    inset: 0;
    z-index: 999999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 50px;
    box-sizing: border-box;
    background: rgba(0, 0, 0, .94);
  }

  .image-lightbox img {
    display: block;
    max-width: 100%;
    max-height: 85vh;
    object-fit: contain;
  }

  .image-lightbox-close,
  .image-lightbox-arrow {
    position: absolute;
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border: 1px solid rgba(255,255,255,.4);
    border-radius: 50%;
    background: rgba(255,255,255,.12);
    color: #fff;
    font-size: 24px;
    cursor: pointer;
  }

  .image-lightbox-close {
    top: 18px;
    right: 20px;
  }

  .image-lightbox-arrow {
    top: 50%;
    transform: translateY(-50%);
    font-size: 20px;
  }

  .image-lightbox-prev {
    left: 15px;
  }

  .image-lightbox-next {
    right: 15px;
  }

  @media (max-width: 768px) {
    .image-gallery {
      padding: 25px 18px;
    }

    .image-gallery-track {
      gap: 12px;
    }

    .image-gallery-item {
      flex-basis: calc((100% - 12px) / 2);
      border-radius: 9px;
    }

    .image-gallery-arrow {
      width: 35px;
      height: 35px;
      font-size: 19px;
    }

    .image-gallery-arrow.prev {
      left: -10px;
    }

    .image-gallery-arrow.next {
      right: -10px;
    }

    .image-lightbox {
      padding: 40px 32px;
    }

    .image-lightbox-prev {
      left: 3px;
    }

    .image-lightbox-next {
      right: 3px;
    }
  }

  @media (max-width: 420px) {
    .image-gallery-item {
      flex-basis: 85%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .image-gallery-track {
      scroll-behavior: auto;
    }

    .image-gallery-item img {
      transition: none;
    }
  }
`;

export default function ImageGallery() {
  const [selected, setSelected] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  const scrollToImage = (index) => {
    const track = trackRef.current;
    if (!track) return;

    const item = track.children[index];
    if (!item) return;

    track.scrollTo({
      left: item.offsetLeft - track.offsetLeft,
      behavior: "smooth",
    });

    setActiveIndex(index);
  };

  const moveCarousel = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    const nextIndex = Math.max(
      0,
      Math.min(images.length - 1, activeIndex + direction)
    );

    scrollToImage(nextIndex);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame;

    const updateActiveIndex = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const items = Array.from(track.children);
        if (!items.length) return;

        const trackLeft = track.getBoundingClientRect().left;

        let closestIndex = 0;
        let closestDistance = Infinity;

        items.forEach((item, index) => {
          const distance = Math.abs(
            item.getBoundingClientRect().left - trackLeft
          );

          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        });

        setActiveIndex(closestIndex);
      });
    };

    track.addEventListener("scroll", updateActiveIndex, {
      passive: true,
    });

    return () => {
      track.removeEventListener("scroll", updateActiveIndex);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (selected === null) return;

    const changeLightboxImage = (direction) => {
      setSelected((current) =>
        (current + direction + images.length) % images.length
      );
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") changeLightboxImage(1);
      if (event.key === "ArrowLeft") changeLightboxImage(-1);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <>
      <style>{styles}</style>

      <section className="image-gallery">
        <div className="image-gallery-inner">
          <button
            type="button"
            className="image-gallery-arrow prev"
            onClick={() => moveCarousel(-1)}
            disabled={activeIndex === 0}
            aria-label="Previous images"
          >
            &#10094;
          </button>

          <div
            className="image-gallery-track"
            ref={trackRef}
          >
            {images.map((image, index) => (
              <button
                type="button"
                className="image-gallery-item"
                key={image.src}
                onClick={() => setSelected(index)}
                aria-label={`View ${image.alt}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  draggable="false"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            className="image-gallery-arrow next"
            onClick={() => moveCarousel(1)}
            disabled={activeIndex === images.length - 1}
            aria-label="Next images"
          >
            &#10095;
          </button>

          <div className="image-gallery-dots">
            {images.map((image, index) => (
              <button
                type="button"
                key={image.src}
                className={`image-gallery-dot ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() => scrollToImage(index)}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {selected !== null && (
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            className="image-lightbox-close"
            onClick={() => setSelected(null)}
            aria-label="Close image"
          >
            &times;
          </button>

          <button
            type="button"
            className="image-lightbox-arrow image-lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              setSelected((selected - 1 + images.length) % images.length);
            }}
            aria-label="Previous image"
          >
            &#10094;
          </button>

          <img
            src={images[selected].src}
            alt={images[selected].alt}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            type="button"
            className="image-lightbox-arrow image-lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              setSelected((selected + 1) % images.length);
            }}
            aria-label="Next image"
          >
            &#10095;
          </button>
        </div>
      )}
    </>
  );
}
