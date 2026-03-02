class Faqsection extends HTMLElement {
  connectedCallback() {
    this.render();
    this.cacheDom();
    this.bindEvents();

    const shippingSection = this.querySelector(".shippingque");
    const shippingBtn = this.querySelector(".shippingbtn");

    shippingSection.classList.add("active");
    shippingBtn.classList.add("active");
  }

  render() {
    this.innerHTML = `
      <div class="faq">
        <h1>FREQUENTLY ASKED QUESTIONS</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ornare, nisl non rhoncus commodo</p>

        <div class="btnfaq">
          <button data-target="ORDERS">ORDERS</button>
          <button class="shippingbtn" data-target="shippingque">SHIPPING</button>
          <button class="returnbtn" data-target="Return">RETURN & EXCHANGES</button>
          <button data-target="sizing">SIZING & PRODUCTS</button>
        </div>

        <div class='shippingque'>
          <div class="question">
            <div class="question-content">
              <b>DO YOU OFFER INTERNATIONAL SHIPPING?</b>
              <img class="chevronicon" src="assets/Vector 1 (1).svg" alt="icon"/>
            </div>
            <div class="drop-more">
              <span>Items can be returned within 14 days of receipt, provided they are unworn, unwashed, and in original condition with tags attached.</span>
            </div>
          </div>
          <hr>
          <div class="question">
            <div class="question-content">
              <b>HOW LONG DOES DELIVERY TAKE?</b>
              <img class="chevronicon" src="assets/Vector 1 (1).svg" alt="icon"/>
            </div>
          </div>
          <hr>
          <div class="question">
            <div class="question-content">
              <b>HOW CAN I TRACK MY ORDER?</b>
              <img class="chevronicon" src="assets/Vector 1 (1).svg" alt="icon"/>
            </div>
          </div>
          <hr>
        </div>

        <div class="Return">
          <div class="question">
            <div class="question-content">
              <b>WHAT IS YOUR RETURN POLICY?</b>
              <img class="chevronicon" src="assets/Vector 1 (1).svg" alt="icon"/>
            </div>
            <div class="drop-more">
              <span>Items can be returned within 14 days of receipt, provided they are unworn, unwashed, and in original condition with tags attached.</spsn>
            </div>
          </div>
          <hr>
          <div class="question">
            <div class="question-content">
              <b>CAN I EXCHANGE FOR A DIFFERENT SIZE?</b>
              <img class="chevronicon" src="assets/Vector 1 (1).svg" alt="icon"/>
            </div>
          </div>
          <hr>
          <div class="question">
            <div class="question-content">
              <b>ARE SALE ITEMS REFUNDABLE?</b>
              <img class="chevronicon" src="assets/Vector 1 (1).svg" alt="icon"/>
            </div>
          </div>
          <hr>
        </div>
        
      </div>
  `;
  }

  cacheDom() {
    this.shippingbtn = this.querySelector(".shippingbtn");
    this.returnbtn = this.querySelector(".returnbtn");
    this.question = this.querySelectorAll(".question")
    this.returnsection = this.querySelector(".Return")
  }

  bindEvents() {
    this.question.forEach(q => {
      const icon = q.querySelector(".chevronicon");

      q.addEventListener("click", () => {
        this.querySelectorAll(".question").forEach(item => {
          if (item !== q) {
            item.classList.remove("active");
            const otherIcon = item.querySelector(".chevronicon");
            if (otherIcon) otherIcon.src = "assets/Vector 1 (1).svg";
          }
        });
        const isActive = q.classList.toggle("active");

        icon.src = isActive
          ? "assets/Vector 1.svg"
          : "assets/Vector 1 (1).svg";
      });
    });

    const buttons = this.querySelectorAll("button[data-target]");

    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const targetClass = btn.dataset.target;

        this.querySelectorAll(".shippingque, .Return")
          .forEach(sec => sec.classList.remove("active"));

        const target = this.querySelector(`.${targetClass}`);
        if (target) target.classList.add("active");


      });
    });
  };
}
customElements.define("faq-section", Faqsection)