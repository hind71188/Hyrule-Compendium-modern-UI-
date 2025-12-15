class AppHeader extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
        }
        nav {
          background: rgba(22, 27, 34, 0.8);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(48, 54, 61, 0.5);
          color: #fff;
          padding: 1rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        a {
          color: #fff;
          text-decoration: none;
          font-weight: 700;
          font-size: 1.25rem;
          font-family: 'Inter', sans-serif;
          letter-spacing: -0.02em;
          transition: opacity 0.2s;
        }
        a:hover {
          opacity: 0.8;
          text-decoration: none;
        }
      </style>
      <nav>
        <a href="index.html">
            <slot name="home-text">Home Text</slot>
        </a>
      </nav>
    `;
  }
}

customElements.define("app-header", AppHeader);
