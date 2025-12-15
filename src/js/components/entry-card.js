import "./app-button.js";

class EntryCard extends HTMLElement {
  #data = {};
  #expanded = false;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  get data() {
    return this.#data;
  }

  set data(value) {
    this.#data = value;
    this.render();
  }

  get expanded() {
    return this.#expanded;
  }

  set expanded(value) {
    this.#expanded = value;
    this.updateExpandedState();
  }

  toggleExpanded() {
    this.expanded = !this.expanded;
  }

  updateExpandedState() {
    const details = this.shadowRoot.getElementById("details");
    if (details) {
      if (this.expanded) {
        details.classList.remove("extra-hidden");
      } else {
        details.classList.add("extra-hidden");
      }
    }
  }

  render() {
    // If we have data, we can pre-populate slots if needed, or rely on user providing slots.
    // The prompt says "Assign slot values dynamically based on incoming entry data".
    // However, slots are usually provided by the parent. 
    // "Slot named name for NAME" -> means the parent puts <span slot="name">Name</span> etc.
    // "When the data property is set, assign the incoming data value to the internal #data state. Be sure to render the component when the data is set."
    // "Assign slot values dynamically based on incoming entry data." -> This implies the component might NOT just rely on externally provided slots, 
    // OR the usage in category.js will be to create elements with slots.
    // Let's look at Step 3: "Render <entry-card> Components... Create a new <entry-card> element. Assign the entry data property."
    // This implies the component logic might act as if it's templating content into its own Light DOM slots? 
    // Standard Web Components usually don't populate their own Light DOM.
    // "Make use of slots for all output values... Assign slot values dynamically based on incoming entry data."
    // This phrase is a bit ambiguous. It likely means "The render method should generate the Light DOM children that fill these slots based on #data".

    // Let's implement logic to populate light DOM based on #data if #data is present.

    if (this.#data && Object.keys(this.#data).length > 0) {
      // Name
      let nameSlot = this.querySelector('[slot="name"]');
      if (!nameSlot) { nameSlot = document.createElement('span'); nameSlot.slot = "name"; this.appendChild(nameSlot); }
      nameSlot.textContent = this.#data.name || "Unknown";

      // Image
      let imgSlot = this.querySelector('[slot="image"]');
      if (!imgSlot) { imgSlot = document.createElement('img'); imgSlot.slot = "image"; this.appendChild(imgSlot); }
      imgSlot.src = this.#data.image;
      imgSlot.alt = this.#data.name;

      // Category
      let catSlot = this.querySelector('[slot="category"]');
      if (!catSlot) { catSlot = document.createElement('span'); catSlot.slot = "category"; this.appendChild(catSlot); }
      catSlot.textContent = this.#data.category;

      // Description
      let descSlot = this.querySelector('[slot="description"]');
      if (!descSlot) { descSlot = document.createElement('span'); descSlot.slot = "description"; this.appendChild(descSlot); }
      descSlot.textContent = this.#data.description;

      // Common Locations
      let locSlot = this.querySelector('[slot="locations"]');
      if (!locSlot) { locSlot = document.createElement('span'); locSlot.slot = "locations"; this.appendChild(locSlot); }
      locSlot.textContent = (this.#data.common_locations && this.#data.common_locations.length) ? this.#data.common_locations.join(", ") : "None";

      // Drops
      let dropSlot = this.querySelector('[slot="drops"]');
      if (!dropSlot) { dropSlot = document.createElement('span'); dropSlot.slot = "drops"; this.appendChild(dropSlot); }
      dropSlot.textContent = (this.#data.drops && this.#data.drops.length) ? this.#data.drops.join(", ") : "None";
    }

    this.shadowRoot.innerHTML = `
      <style>
        .card {
          border: 1px solid #30363d;
          padding: 1.5rem;
          margin: 0;
          border-radius: 12px;
          background-color: #161b22;
          height: 100%;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 20px rgba(0, 0, 0, 0.3);
            border-color: #58a6ff;
        }
        .card h3 {
            margin-top: 0;
            margin-bottom: 1rem;
            color: #58a6ff;
            font-size: 1.25rem;
            border-bottom: 1px solid #30363d;
            padding-bottom: 0.5rem;
        }
        .card img {
          width: 100%;
          height: 200px;
          object-fit: contain;
          margin-bottom: 1rem;
          background-color: #0d1117;
          border-radius: 8px;
          border: 1px solid #30363d;
          padding: 0.5rem;
          box-sizing: border-box;
        }
        p {
            margin: 0.5rem 0;
            color: #8b949e;
            font-size: 0.95rem;
        }
        strong {
            color: #c9d1d9;
        }
        .extra {
          display: block;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid #30363d;
        }
        .extra.extra-hidden {
          display: none;
        }
        button {
            margin-top: auto;
        }
        #toggle-btn {
            align-self: flex-start;
        }
      </style>
      <div class="card">
        <h3><slot name="name">NAME</slot></h3>
        <slot name="image"><img src="" alt="IMAGE_ALT"></slot>
        <p><strong>Category:</strong> <slot name="category">CATEGORY</slot></p>
        
        <app-button id="toggle-btn"><span slot="label">Toggle Details</span></app-button>

        <div id="details" class="extra ${this.#expanded ? '' : 'extra-hidden'}">
          <p><strong>Description:</strong> <slot name="description">DESCRIPTION</slot></p>
          <p><strong>Common Locations:</strong> <slot name="locations">LOCATIONS</slot></p>
          <p><strong>Drops:</strong> <slot name="drops">DROPS</slot></p>
        </div>
      </div>
    `;

    this.shadowRoot.getElementById("toggle-btn").addEventListener("click", () => this.toggleExpanded());
  }
}

customElements.define("entry-card", EntryCard);
