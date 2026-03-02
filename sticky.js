document.addEventListener("DOMContentLoaded", () => {

  const sections = document.querySelectorAll(".scroll-section");
  const logo = document.querySelector(".logo");

  window.addEventListener("scroll", () => {

    const isMobile = window.innerWidth <= 768;

    sections.forEach(section => {

      const sticky = section.querySelector(".sticky-image");
      const text = section.querySelector(".stick-title");

      if (!sticky || !text) return;

      const sectionRect = section.getBoundingClientRect();
      const stickyRect = sticky.getBoundingClientRect();
      const logoRect = logo.getBoundingClientRect();

      const imageHeight = sticky.offsetHeight;
      const textHeight = text.offsetHeight;

      const centerY = (imageHeight / 2) - (textHeight / 2);
      let translateY = centerY;

      const gap = isMobile ? 120 : 240;

      if (stickyRect.top <= logoRect.bottom) {

        const target =
          logoRect.bottom + gap - sectionRect.top;

        const maxMove = imageHeight - textHeight;

        const speedFactoe = isMobile ? 0.5 : 1;
        translateY = Math.min(target, maxMove);
      }

      translateY = Math.max(0, translateY);

      text.style.transform =
        `translate(-50%, ${translateY}px)`;

    });

  });

});