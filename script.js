document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector(".carousel-track");
  const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
  const indicators = carousel.querySelector("[data-carousel-indicators]");
  let currentIndex = 0;

  slides.forEach((slide, index) => {
    const image = slide.querySelector("img");
    if (image) {
      const showImage = () => slide.classList.add("is-loaded");

      image.addEventListener("load", showImage);
      if (image.complete && image.naturalWidth > 0) showImage();
    }

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Ir a la foto ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index));
    indicators.append(dot);
  });

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const iframe = slide.querySelector(".trailer-embed");
      if (!iframe) return;

      if (slideIndex === currentIndex) {
        if (iframe.getAttribute("src") === "about:blank") iframe.src = iframe.dataset.src;
      } else {
        iframe.src = "about:blank";
      }
    });

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, slideIndex) => {
      slide.setAttribute("aria-hidden", String(slideIndex !== currentIndex));
    });
    indicators.querySelectorAll(".carousel-dot").forEach((dot, dotIndex) => {
      dot.setAttribute("aria-current", String(dotIndex === currentIndex));
    });
  }

  carousel.querySelector("[data-carousel-prev]").addEventListener("click", () => {
    showSlide(currentIndex - 1);
  });
  carousel.querySelector("[data-carousel-next]").addEventListener("click", () => {
    showSlide(currentIndex + 1);
  });

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showSlide(currentIndex - 1);
    if (event.key === "ArrowRight") showSlide(currentIndex + 1);
  });

  showSlide(0);
});
