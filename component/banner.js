class Banner extends HTMLElement{
  static get observedAttributes(){
    return ["tpye","src","title"];
  }
  connectedCallback(){
    this.render();
  }

  attributeChangCallback(){
    this.render();
  }

  render(){
    const type = this.getAttribute("type");
    const src = this.getAttribute("src");
    const title = this.getAttribute("title") || "";

    if (!type || !src) return;

    let mediaContent = ""

    if (type == "image") {
      mediaContent = `<img src"${src}" alt="Banner Image">`; 
    }

    if (type == "video"){
      mediaContent = `
        <video src="${src}" autoplay muted loop playsinline></video>
      `;
    }
    this.innerHTML = `
    <div>
      ${mediaContent}
      <div>
        <h1>${title}</h1>
      </div>
    </div>
    `;
  }
}

customElements.define("hero-banner", Banner);