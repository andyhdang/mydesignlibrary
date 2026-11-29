import { useState } from "react";
import CarouselComponent from "../../../components/carousel/Carousel";
import CodeBlock from "../../../components/code-block/CodeBlock";

const exampleItems = [
  { title: "Aardvark walking", image: `${import.meta.env.BASE_URL}images/aardvark-walking.jpeg`, alt: "An aardvark walking across red soil in warm light" },
  { title: "Aardvark digging", image: `${import.meta.env.BASE_URL}images/aardvark-digging.jpeg`, alt: "An aardvark sniffing the ground beside a tuft of grass" },
  { title: "Aardvark foraging", image: `${import.meta.env.BASE_URL}images/aardvark.jpeg`, alt: "An aardvark foraging on red soil beside a rock" },
];

const variantCode = {
  below: `<Carousel
  label="Controls below example"
  items={items}
/>`,
  peek: `<Carousel
  label="Peek example"
  items={items}
  variant="peek"
/>`,
  overlay: `<Carousel
  label="Controls over content example"
  items={items}
  variant="controls-overlay"
/>`,
};

const slideScrollCode = `function scrollToIndex(index) {
  const slide = track.children[index];
  const reduceMotion = window
    .matchMedia("(prefers-reduced-motion: reduce)")
    .matches;

  track.scrollTo({
    left: slide.offsetLeft - track.offsetLeft,
    behavior: reduceMotion ? "auto" : "smooth",
  });
}`;

const indicatorCode = `.carousel__dot {
  width: 0.625rem;
  transition: width 300ms ease,
    background-color 300ms ease,
    border-color 300ms ease;
}

.carousel__dot[aria-current="true"] {
  width: 1.75rem;
}

@media (prefers-reduced-motion: reduce) {
  .carousel__dot {
    transition: none;
  }
}`;

const animations = [
  {
    id: "next",
    name: "Next button",
    description: "Selecting it scrolls to the next slide and moves the pagination indicator forward.",
    blocks: [
      { label: "Trigger", language: "jsx", code: `<button
  type="button"
  aria-label="Next slide"
  onClick={() => scrollToIndex(activeIndex + 1)}
/>` },
      { label: "Slide scroll", language: "js", code: slideScrollCode },
      { label: "Pagination indicator", language: "css", code: indicatorCode },
    ],
  },
  {
    id: "previous",
    name: "Previous button",
    description: "Selecting it scrolls back one slide and moves the pagination indicator back.",
    blocks: [
      { label: "Trigger", language: "jsx", code: `<button
  type="button"
  aria-label="Previous slide"
  onClick={() => scrollToIndex(activeIndex - 1)}
/>` },
      { label: "Slide scroll", language: "js", code: slideScrollCode },
      { label: "Pagination indicator", language: "css", code: indicatorCode },
    ],
  },
  {
    id: "indicators",
    name: "Pagination indicators",
    description: "Selecting one jumps straight to that slide and resizes the indicators.",
    blocks: [
      { label: "Trigger", language: "jsx", code: `<button
  type="button"
  aria-label={\`Go to slide \${index + 1}\`}
  onClick={() => scrollToIndex(index)}
/>` },
      { label: "Slide scroll", language: "js", code: slideScrollCode },
      { label: "Pagination indicator", language: "css", code: indicatorCode },
    ],
  },
  {
    id: "keyboard",
    name: "Arrow keys",
    description: "Pressing left or right while the slides are focused scrolls one slide and moves the pagination indicator.",
    blocks: [
      { label: "Trigger", language: "js", code: `function handleKeyDown(event) {
  const offsets = { ArrowLeft: -1, ArrowRight: 1 };
  const offset = offsets[event.key];

  if (offset === undefined) {
    return;
  }

  event.preventDefault();
  scrollToIndex(activeIndex + offset);
}` },
      { label: "Slide scroll", language: "js", code: slideScrollCode },
      { label: "Pagination indicator", language: "css", code: indicatorCode },
    ],
  },
];

const anatomyParts = [
  {
    id: "container",
    name: "Container",
    description: "The Carousel component itself. It wraps every other element and handles arrow-key navigation.",
    code: `<Carousel
  label="Anatomy example"
  items={[
    { title: "Aardvark walking", image: "/images/aardvark-walking.jpeg", alt: "An aardvark walking across red soil" },
    { title: "Aardvark digging", image: "/images/aardvark-digging.jpeg", alt: "An aardvark sniffing the ground" },
    { title: "Aardvark foraging", image: "/images/aardvark.jpeg", alt: "An aardvark foraging on red soil" },
  ]}
  variant="controls-below"
/>`,
  },
  { id: "slot", code: `<div className="carousel__viewport">
  <div className="carousel__track" tabIndex="0" aria-live="polite">
    <article
      className="carousel__slide"
      role="group"
      aria-roledescription="slide"
      aria-label="1 of 3"
    >
      <img className="carousel__image" src="/images/aardvark-walking.jpeg" alt="An aardvark walking across red soil" />
    </article>
  </div>
</div>`, name: "Content slot", description: "The area that holds one slide of content at a time." },
  { id: "previous", code: `<button
  type="button"
  className="carousel__button carousel__button--previous"
  aria-label="Previous slide"
  disabled={activeIndex === 0}
>
  <ChevronLeftIcon aria-hidden="true" />
</button>`, name: "Previous button", description: "Moves back one slide. Disabled on the first slide." },
  { id: "indicators", code: `<div className="carousel__dots">
  <button
    type="button"
    className="carousel__dot"
    aria-label="Go to slide 1"
    aria-current="true"
  />
  <button
    type="button"
    className="carousel__dot"
    aria-label="Go to slide 2"
  />
</div>`, name: "Pagination indicators", description: "Show the current slide and jump directly to any slide." },
  { id: "next", code: `<button
  type="button"
  className="carousel__button carousel__button--next"
  aria-label="Next slide"
  disabled={activeIndex === items.length - 1}
>
  <ChevronRightIcon aria-hidden="true" />
</button>`, name: "Next button", description: "Moves forward one slide. Disabled on the last slide." },
];

export default function Carousel() {
  const [activePart, setActivePart] = useState(anatomyParts[0].id);

  const [activeAnimation, setActiveAnimation] = useState(animations[0].id);
  const activeAnimationItem = animations.find(({ id }) => id === activeAnimation);
  const activeAnatomyPart = anatomyParts.find(({ id }) => id === activePart);

  return (
    <div className="carousel-variants">
      <div className="preview">
        <CarouselComponent label="Carousel preview" items={exampleItems} />
      </div>
      <section className="type-group" aria-labelledby="carousel-anatomy">
        <div className="section-header">
          <h2 id="carousel-anatomy" className="section-title">Anatomy</h2>
          <p>Select an element to highlight it in the carousel, starting with the full container.</p>
        </div>
        <div className="carousel-anatomy" data-part={activePart}>
          <div className="preview">
            <CarouselComponent label="Anatomy example" items={exampleItems} />
          </div>
          <div className="carousel-anatomy__parts" role="group" aria-label="Carousel elements">
            {anatomyParts.map(({ id, name, description }) => (
              <button
                key={id}
                type="button"
                className="carousel-anatomy__part"
                aria-pressed={activePart === id}
                onClick={() => setActivePart(id)}
              >
                <span className="carousel-anatomy__name">{name}</span>
                <span className="carousel-anatomy__description">{description}</span>
              </button>
            ))}
          </div>
        </div>
        <CodeBlock label={`${activeAnatomyPart.name} markup`} code={activeAnatomyPart.code} />
      </section>

      <section className="type-group" aria-labelledby="carousel-variants">
        <div className="section-header">
          <h2 id="carousel-variants" className="section-title">Variants</h2>
        </div>
        <div className="carousel-variant-list">
          <section aria-labelledby="carousel-controls-below">
            <h3 id="carousel-controls-below" className="carousel-variant-title">Controls below</h3>
            <p>The previous and next buttons sit under the content, on either side of the pagination indicators.</p>
            <div className="preview">
              <CarouselComponent label="Controls below example" items={exampleItems} />
            </div>
            <CodeBlock label="Controls below usage" code={variantCode.below} />
          </section>
          <section aria-labelledby="carousel-controls-overlay">
            <h3 id="carousel-controls-overlay" className="carousel-variant-title">Controls over content</h3>
            <p>The previous and next buttons and the pagination indicators all sit on top of the content area.</p>
            <div className="preview">
              <CarouselComponent label="Controls over content example" items={exampleItems} variant="controls-overlay" />
            </div>
            <CodeBlock label="Controls over content usage" code={variantCode.overlay} />
          </section>
          <section aria-labelledby="carousel-peek">
            <h3 id="carousel-peek" className="carousel-variant-title">Peek</h3>
            <p>There are no previous and next buttons. The next slide peeks in from the edge to show there is more, and people scroll or swipe to move between slides.</p>
            <div className="preview">
              <CarouselComponent label="Peek example" items={exampleItems} variant="peek" />
            </div>
            <CodeBlock label="Peek usage" code={variantCode.peek} />
          </section>
        </div>
      </section>

      <section className="type-group" aria-labelledby="carousel-animations">
        <div className="section-header">
          <h2 id="carousel-animations" className="section-title">Animations</h2>
          <p>Select what triggers the motion. The solid outline marks the trigger and the dashed outline marks what animates. Motion is turned off for people who prefer reduced motion.</p>
        </div>
        <div className="carousel-animations" data-trigger={activeAnimation}>
          <div className="preview">
            <CarouselComponent label="Animations example" items={exampleItems} />
          </div>
          <div className="carousel-anatomy__parts" role="group" aria-label="Animation triggers">
            {animations.map(({ id, name, description }) => (
              <button
                key={id}
                type="button"
                className="carousel-anatomy__part"
                aria-pressed={activeAnimation === id}
                onClick={() => setActiveAnimation(id)}
              >
                <span className="carousel-anatomy__name">{name}</span>
                <span className="carousel-anatomy__description">{description}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="carousel-animation-blocks">
          {activeAnimationItem.blocks.map(({ label, language, code }) => (
            <CodeBlock key={`${activeAnimation}-${label}`} label={label} language={language} code={code} />
          ))}
        </div>
      </section>
    </div>
  );
}
