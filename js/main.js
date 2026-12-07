
// AI use: ChatGPT helped draft this project using the CCT360 Week 8–11 course materials. The student reviewed and adapted the code for Gaming Gear.

// Toggle the light and dark page theme.
const themeBtn = document.querySelector("#themeBtn");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";

    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
  });
}

// Create the HTML for one product card from an object.
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-3">
      <article class="card product-card h-100">
        <img src="${item.image}"
          alt="${item.title} gaming ${item.category.toLowerCase()}"
          class="card-img-top">

        <div class="card-body d-flex flex-column">
          <p class="product-category">${item.category.toUpperCase()}</p>
          <h3 class="card-title">${item.title}</h3>
          <p class="product-description">${item.description}</p>

          <div class="card-actions">
            <a class="btn-solid theme-primary" href="detail.html">
              Details
            </a>

            <button type="button"
              class="btn-solid theme-primary save-btn"
              data-id="${item.id}"
              aria-pressed="false">Save</button>
          </div>
        </div>
      </article>
    </div>`;
}

// Draw all products and handle Save clicks from one parent.
const itemList = document.querySelector("#itemList");
const savedCount = document.querySelector("#savedCount");
let saved = 0;

if (itemList) {
  itemList.innerHTML = items.map(cardHTML).join("");

  itemList.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");

    if (!btn) return;

    const isSaved = btn.classList.toggle("is-saved");

    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);

    saved = isSaved ? saved + 1 : saved - 1;
    savedCount.textContent = saved;
  });
}

// Show or hide the extra details on the Details page.
const readMoreBtn = document.querySelector("#readMoreBtn");
const extraText = document.querySelector("#extraText");

if (readMoreBtn && extraText) {
  readMoreBtn.addEventListener("click", () => {
    const isHidden = extraText.classList.toggle("d-none");

    readMoreBtn.textContent = isHidden ? "Read more" : "Show less";
    readMoreBtn.setAttribute("aria-expanded", !isHidden);
  });
}

// Update the character count as the visitor types a message.
const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

if (message && charCount) {
  message.addEventListener("input", () => {
    charCount.textContent = `${message.value.length} / 500 characters`;
  });
}

// Check the contact form and show a local confirmation message.
const contactForm = document.querySelector("#contactForm");
const confirmation = document.querySelector("#confirmation");

if (contactForm && confirmation) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!contactForm.checkValidity()) return;

    confirmation.classList.remove("d-none");
    contactForm.reset();
    charCount.textContent = "0 / 500 characters";
  });
}
