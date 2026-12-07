
// Gaming Gear Project 2 JavaScript

// Change between light mode and dark mode.
const themeBtn = document.querySelector("#themeBtn");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const darkMode = root.getAttribute("data-bs-theme") !== "dark";

    if (darkMode) {
      root.setAttribute("data-bs-theme", "dark");
      themeBtn.textContent = "Light mode";
      themeBtn.setAttribute("aria-pressed", "true");
    } else {
      root.setAttribute("data-bs-theme", "light");
      themeBtn.textContent = "Dark mode";
      themeBtn.setAttribute("aria-pressed", "false");
    }
  });
}

// Create one product card.
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-3">
      <article class="card product-card h-100">

        <img
          class="card-img-top"
          src="${item.image}"
          alt="${item.title} product image">

        <div class="card-body d-flex flex-column">

          <p class="product-category">
            ${item.category}
          </p>

          <h3 class="card-title">
            ${item.title}
          </h3>

          <p class="product-description">
            ${item.description}
          </p>

          <div class="card-actions">

            <a
              href="detail.html"
              class="btn-solid theme-primary details-btn">
              Details
            </a>

            <button
              type="button"
              class="btn-solid theme-primary save-btn"
              data-id="${item.id}"
              aria-pressed="false">
              Save
            </button>

          </div>

        </div>
      </article>
    </div>
  `;
}

// Display all products.
const itemList = document.querySelector("#itemList");
const savedCount = document.querySelector("#savedCount");

let saved = 0;

if (itemList) {
  itemList.innerHTML = items.map(cardHTML).join("");

  // Save or unsave a product.
  itemList.addEventListener("click", event => {
    const button = event.target.closest(".save-btn");

    if (!button) {
      return;
    }

    const isSaved = button.classList.toggle("is-saved");

    if (isSaved) {
      button.textContent = "Saved";
      button.setAttribute("aria-pressed", "true");
      saved = saved + 1;
    } else {
      button.textContent = "Save";
      button.setAttribute("aria-pressed", "false");
      saved = saved - 1;
    }

    if (savedCount) {
      savedCount.textContent = saved;
    }
  });
}

// Show or hide extra information on the detail page.
const readMoreBtn = document.querySelector("#readMoreBtn");
const extraText = document.querySelector("#extraText");

if (readMoreBtn && extraText) {
  readMoreBtn.addEventListener("click", () => {
    const isHidden = extraText.classList.toggle("d-none");

    if (isHidden) {
      readMoreBtn.textContent = "Read more";
      readMoreBtn.setAttribute("aria-expanded", "false");
    } else {
      readMoreBtn.textContent = "Show less";
      readMoreBtn.setAttribute("aria-expanded", "true");
    }
  });
}

// Count characters in the contact form.
const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

if (message && charCount) {
  message.addEventListener("input", () => {
    charCount.textContent =
      `${message.value.length} / 500 characters`;
  });
}

// Show confirmation after a valid form submission.
const contactForm = document.querySelector("#contactForm");
const confirmation = document.querySelector("#confirmation");

if (contactForm && confirmation) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    confirmation.classList.remove("d-none");

    contactForm.reset();

    if (charCount) {
      charCount.textContent = "0 / 500 characters";
    }
  });
}
