class MediaItem extends HTMLElement {
  static get observedAttributes() {
    return ["type", "src", "variant"];
  }

  connectedCallback(){
    this.render()
  }
  attributeChangedCallback() {
    this.render();
  }
  render() {
    const type = this.getAttribute("type");
    const src = this.getAttribute("src");
    const variant = this.getAttribute("variant")

    let content = "";

    if (type == "image") {
      content = `<img src="${src}" class="${variant || ""}" alt="Image" loading="lazy">`;
    }

    if (type == "video") {
      content = `
        <video src="${src}" muted autoplay loop playsinline></video>
      `;
    }

    this.innerHTML = content;
  }
}

customElements.define("media-item", MediaItem);