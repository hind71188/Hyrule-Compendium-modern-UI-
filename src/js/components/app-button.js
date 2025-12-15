class AppButton extends HTMLElement {
  static get observedAttributes() {
    return ["href"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  render() {
    const href = this.getAttribute("href");
    const tag = href ? `a` : `button`;
    const hrefAttr = href ? `href="${href}"` : "";

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
        }
        a, button {
          background: var(--app-button-bg, #21262d);
          color: var(--app-button-color, #c9d1d9);
          padding: 0.75rem 1.5rem;
          border: 1px solid rgba(240, 246, 252, 0.1);
          border-radius: 6px;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          transition: all 0.2s cubic-bezier(0.3, 0, 0.5, 1);
          box-shadow: 0 1px 0 rgba(27, 31, 35, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.05);
        }
        a:hover, button:hover {
          background: var(--app-button-bg-hover, #30363d);
          color: var(--app-button-color-hover, #ffffff);
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          border-color: #8b949e;
        }
        a:active, button:active {
            transform: translateY(0);
        }
      </style>
      <${tag} ${hrefAttr}>
        <slot name="label">Click Me</slot>
      </${tag}>
    `;
  }
}

customElements.define("app-button", AppButton);
