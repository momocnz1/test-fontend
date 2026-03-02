class ContactSection extends HTMLElement {
  connectedCallback() {
    this.render()
  }

  render() {
    this.innerHTML = `
    <div class="contact">
      <div class="hand-contact">
        <h1>MAKE AN INQUIRY</h1> 
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ornare, nisl non rhoncus commodo.</p>
      </div>
      <div class="form-contact">
        <div class="radio-group">
          <label>
            <input type="radio" name="workType" value="onsite" checked>
            Onsite
          </label>
          <label>
            <input type="radio" name="workType" value="hybrid">
            HYbrid
          <label>
        </div>

        <div class="form-row">
          <div class="form-group">
            <input type="text" placeholder="Full name*" required/>
            <label>Full name*</label>
          </div>

         <div class="form-group">
            <input type="email" placeholder="Email*" value="Plaimanas@gmail.com" required />
            <label>Email*</label>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <input type="text" placeholder="Phone Number*" required/>
            <label>Phone Number*</label>
          </div>

          <div class="form-group">
            <div class="custom-select">
              <div class="select-selected">
                Select Subject*
                <span class="arrow"><img src="assets/Vector 1-2.svg" alt="" /></span>
              </div>

              <div class="select-options">
                <div class="option">General inquiry</div>
                <div class="option">Job Application</div>
                <div class="option">Media & Press</div>
              </div>
            </div>
          </div>
        </div>

        <label class="checkbox-wrapper">
          <input type="checkbox">
          I agree to all terms & conditions
        </label>

        <button class="send-btn">SEND</button>
      </div>
    </div>
    `;
    document.querySelectorAll(".custom-select").forEach(select => {

      const selected = select.querySelector(".select-selected");
      const options = select.querySelector(".select-options");

      selected.addEventListener("click", () => {
        select.classList.toggle("active");
      });

      select.querySelectorAll(".option").forEach(option => {
        option.addEventListener("click", () => {
          selected.childNodes[0].textContent = option.textContent;
          select.classList.add("filled");
          select.classList.remove("active");
        });
      });

    });
    document.addEventListener("click", e => {
      document.querySelectorAll(".custom-select").forEach(select => {
        if (!select.contains(e.target)) {
          select.classList.remove("active");
        }
      });
    });
  }


}

customElements.define("contact-section", ContactSection)