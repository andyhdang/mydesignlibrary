import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import "./Carousel.css";

export default function Carousel({ items, label, variant = "controls-below" }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = useCallback((index) => {
    const slide = trackRef.current?.children[index];
    if (!slide) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    trackRef.current.scrollTo({ left: slide.offsetLeft - trackRef.current.offsetLeft, behavior: reduceMotion ? "auto" : "smooth" });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const updateActiveIndex = () => {
      const slideStep = (track.children[1]?.offsetLeft - track.children[0]?.offsetLeft) || track.children[0]?.offsetWidth || 1;
      const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      const index = isAtEnd ? items.length - 1 : Math.round(track.scrollLeft / slideStep);
      setActiveIndex(Math.min(Math.max(index, 0), items.length - 1));
    };

    track.addEventListener("scroll", updateActiveIndex, { passive: true });
    return () => track.removeEventListener("scroll", updateActiveIndex);
  }, [items.length]);

  const handleKeyDown = (event) => {
    const offsets = { ArrowLeft: -1, ArrowRight: 1 };
    const offset = offsets[event.key];

    if (offset === undefined) {
      return;
    }

    event.preventDefault();
    scrollToIndex(Math.min(Math.max(activeIndex + offset, 0), items.length - 1));
  };

  const previousButton = (
    <button type="button" className="carousel__button carousel__button--previous" aria-label="Previous slide" disabled={activeIndex === 0} onClick={() => scrollToIndex(activeIndex - 1)}>
      <ChevronLeftIcon aria-hidden="true" />
    </button>
  );
  const nextButton = (
    <button type="button" className="carousel__button carousel__button--next" aria-label="Next slide" disabled={activeIndex === items.length - 1} onClick={() => scrollToIndex(activeIndex + 1)}>
      <ChevronRightIcon aria-hidden="true" />
    </button>
  );
  const dotsList = (
    <div className="carousel__dots">
      {items.map(({ title }, index) => (
        <button
          type="button"
          className="carousel__dot"
          key={title}
          aria-label={`Go to slide ${index + 1}`}
          aria-current={index === activeIndex ? "true" : undefined}
          onClick={() => scrollToIndex(index)}
        />
      ))}
    </div>
  );
  const isOverlay = variant === "controls-overlay";
  const hasButtons = variant !== "peek";

  return (
    <section className={`carousel carousel--${variant}`} aria-roledescription="carousel" aria-label={label} onKeyDown={handleKeyDown}>
      <div className="carousel__stage">
      <div className="carousel__viewport">
        <div className="carousel__track" ref={trackRef} tabIndex="0" aria-live="polite">
          {items.map(({ title, content, image, alt }, index) => (
            <article
              className="carousel__slide"
              key={title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${items.length}`}
              data-active={index === activeIndex}
              onClick={variant === "peek" && index !== activeIndex ? () => scrollToIndex(index) : undefined}
            >
              {image ? (
                <img className="carousel__image" src={image} alt={alt ?? title} />
              ) : (
                <>
                  <h3 className="carousel__title">{title}</h3>
                  <p>{content}</p>
                </>
              )}
            </article>
          ))}
        </div>
      </div>
      {isOverlay && <>{previousButton}{nextButton}{dotsList}</>}
      </div>
      {!isOverlay && (
        <div className="carousel__controls">
          {hasButtons && previousButton}
          {dotsList}
          {hasButtons && nextButton}
        </div>
      )}
    </section>
  );
}
