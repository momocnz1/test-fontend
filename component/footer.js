class Footer extends HTMLElement {
  connectedCallback() {
    this.render()
  }

  render() {
    this.innerHTML = `
      <div class="footer">
      <div class="footer-content">
        <div class="about">
          <p style="font-size:13px;">ABOUT</p>
          <div class="about-content">
            <p>Women</p>
            <p>Collections<p>
            <p>Editorial</p>
            <p>Stories</p>
          </div>
        </div>

        <div class="help">
          <p style="font-size:13px;">HELP</p>
          <div class="help-content">
            <p>Payment Notification</p>
            <p>Customer Service</p>
            <p>FAQ</p>
          </div>
        </div>

        <div class="social">
          <p style="font-size:13px;">SOCAIL</p>
          <div class="social-content">
            <p>Instagram</p>
            <p>Facebook</p>
          </div>
        </div>

        <div class="legal">
          <p style="font-size:13px;">LEGAL</p>
          <div class="legal-content">
            <p>Terms & Conditions</p>
            <p>Privacy Policy</p>
            <p>Cookies Policy</p>
          </div>
        </div>

        <div class="newsletter">
          <p style="font-size:13px;"s>NEWSLETTER</p>
          <div class="form-group">
            <input type="email" placeholder="Email*"/>
          </div>
          <button class="subscribe-btn">SUBSCRIBE</button>
        </div>
      </div>
        <div class="copyright">
          <p>©PLAIMANAS</p>
          <p>Web by ::*</p>
        </div>
     </div>
    `
  }
}

customElements.define("footer-section", Footer)