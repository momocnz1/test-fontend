function Navbar() {
  const nav = document.createElement("div");
  nav.className = "navbar";

  nav.innerHTML = `
    <div class="value-wrapper">
      <div class='value-selected'>
        <span class="selectedText">TH - THB</span> 
        <img src="assets/Polygon 1.svg" class="angle-small-down" alt="dropdown">
      </div>  
      <div class="drop-menu">
        <div class="currency-option">
          <span class="otherText">US - USD</span>
        </div>
      </div>
    </div>

    <div class="menu-toggle">
      <img class="menuIcon" src="assets/Group1.svg" alt="icon">
    </div>

    <div class="mainnav">
      <p>WOMEN</p>
      <p>COLLECTIONS</p>

      <div class="editorial-wrapper">
        <p class="menu-item has-icon">
          EDITORIAL
          <img src="assets/Polygon 1.svg" class="arrow-icon" alt="icon">
        </p>
        <div class="editorial-menu">
          <div class="editorial-content">
            <p>A.S.C</p>
            <p>BAZAAR</p>
            <p>ELLE</p>
            <p>GQ</p>
            <div class="mobile-only">
              <p>L’OFFICIAL THAILAND</p>
              <p>NUMERO</p>
              <p>VOGUE</p>
            </div>
          </div>
        </div>
      
      </div>

      <p>NEWS</p>
      <p>STORIES</p>

     <div class="logo-mobile">
      <img src="assets/PLAIMANAS.svg" class="mobile-logo" alt="" />
    </div>
    </div>

    <div class="signin">
      <p>SIGN IN</p>
      <img src="assets/meteor-icons_bag-shopping.svg" class="bag-shopping" alt="Logo">
    </div>
  `;

  const selectedText = nav.querySelector(".selectedText");
  const otherText = nav.querySelector(".otherText");
  const currencyOption = nav.querySelector(".currency-option");

  const menu = nav.querySelector(".mainnav");
  const menuIcon = nav.querySelector(".menuIcon");
  const menuToggle = nav.querySelector(".menu-toggle");

  const editorialWrapper = nav.querySelector(".editorial-wrapper");
  const editorialMenu = nav.querySelector(".editorial-menu");

  currencyOption.addEventListener("click", () => {
    const temp = selectedText.textContent;
    selectedText.textContent = otherText.textContent;
    otherText.textContent = temp;
  });

  menuToggle.addEventListener("click", () => {
    menu.classList.toggle("active");

    if (menu.classList.contains("active")) {
      menuIcon.src = "assets/Group 1-2.svg";
    } else {
      menuIcon.src = "assets/Group1.svg";
    }
  });

  editorialWrapper.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      editorialMenu.classList.toggle("active");
    }
  });

  return nav;
}