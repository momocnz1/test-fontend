const sections = document.querySelectorAll(".collection-section");

window.addEventListener("scroll", () => {

  const middleOfScreen = window.innerHeight / 2;

  sections.forEach(section => {

    const wrapper = section.querySelector(".image-wrapper");
    const rect = section.getBoundingClientRect();

    if (rect.top <= middleOfScreen && rect.bottom >= middleOfScreen) {
      wrapper.classList.add("active");
    } else {
      wrapper.classList.remove("active");
    }

  });

});