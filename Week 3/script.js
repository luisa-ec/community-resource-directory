/* =========================================
   WAYPOINT — SHARED JAVASCRIPT
   Week 3: local JSON, resource images and search
   ========================================= */


const FEATURED_IDS = [1, 4, 7, 9, 11, 5];
const CATEGORY_LETTERS = {
  "Education": "E", "Health": "H", "Employment": "J",
  "Housing": "H", "Youth Support": "Y"
};
const VALID_CATEGORIES = ["all", "Education", "Health", "Employment", "Housing", "Youth Support"];
let resources = [];
let lastProfileButton = null;
let activeCategory = "all";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

/* Mobile navigation: accessible expanded state and Escape dismissal. */
const menuButton = $(".menu-toggle");
const mainNavigation = $("#primary-navigation");
function closeMobileMenu(returnFocus = false) {
  if (!menuButton || !mainNavigation) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  mainNavigation.classList.remove("is-open");
  if (returnFocus) menuButton.focus();
}
if (menuButton && mainNavigation) {
  menuButton.addEventListener("click", () => {
    const opening = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(opening));
    menuButton.setAttribute("aria-label", opening ? "Close navigation menu" : "Open navigation menu");
    mainNavigation.classList.toggle("is-open", opening);
  });
  mainNavigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => closeMobileMenu()));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") closeMobileMenu(true);
  });
}

/* Resource cards use textContent for data fields, not unsafe HTML insertion. */
function createResourceCard(resource, isHome = false) {
  const article = createElement("article", "resource-card");
  article.dataset.category = resource.category;
  article.dataset.resourceId = String(resource.id);

  const imageWrap = createElement("div", "resource-card__image-wrap");
  const image = createElement("img", "resource-card__image");
  image.src = resource.image;
  image.alt = resource.imageAlt || `Illustrative image for ${resource.name}`;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => {
    imageWrap.classList.add("image-fallback");
    image.hidden = true;
    const fallback = createElement("span", "image-fallback-label", "Illustrative image unavailable");
    imageWrap.appendChild(fallback);
  }, { once: true });
  imageWrap.appendChild(image);

  const header = createElement("div", "resource-card__header");
  header.appendChild(createElement("span", "resource-symbol", CATEGORY_LETTERS[resource.category] || "R"));
  header.appendChild(createElement("span", "resource-tag", resource.category));

  const content = createElement("div", "resource-card__content");
  content.appendChild(createElement("h3", "", resource.name));
  content.appendChild(createElement("p", "", resource.description));
  content.appendChild(createElement("p", "resource-location", `${resource.city}, ${resource.country}`));

  const profileButton = createElement("button", "button button-outline view-profile", "View profile");
  profileButton.type = "button";
  profileButton.dataset.resourceId = String(resource.id);
  profileButton.setAttribute("aria-label", `View profile of ${resource.name}`);
  content.appendChild(profileButton);
  article.append(imageWrap, header, content);
  return article;
}

const resourceGrid = $("#resource-grid");
const isResourcePage = document.body.dataset.page === "resources";
const isHomePage = document.body.dataset.page === "home";
const resultsMessage = $("#results-message");
const loadingMessage = $("#loading-message");
const dataError = $("#data-error");
const retryButton = $("#retry-load");
const emptyMessage = $("#empty-message");
const searchInput = $("#search-input");
const categoryFilter = $("#category-filter");
const resourceSearchForm = $("#resource-search-form");
const resetButton = $("#reset-filters");
const categoryButtons = $$('[data-category-filter]');
const suggestionList = $("#resource-suggestions");

function resourceSearchText(resource) {
  return [resource.name, resource.category, resource.description, resource.location,
    resource.city, resource.country, resource.hours, resource.address, ...(resource.tags || [])]
    .join(" ").toLocaleLowerCase();
}

function updateCategoryButtons() {
  categoryButtons.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.categoryFilter === activeCategory));
  });
}

function renderResources() {
  if (!resourceGrid) return;
  resourceGrid.replaceChildren();
  const displayed = isHomePage ? resources.filter(item => FEATURED_IDS.includes(item.id)) : resources;
  displayed.forEach(resource => resourceGrid.appendChild(createResourceCard(resource, isHomePage)));
  if (isHomePage && resultsMessage) resultsMessage.textContent = `Featured resources from ${resources.length} fictional listings`;
  if (isResourcePage) filterResources();
}

function filterResources() {
  if (!resourceGrid || !isResourcePage || !resources.length) return;
  const keyword = (searchInput?.value || "").trim().toLocaleLowerCase();
  activeCategory = categoryFilter?.value || "all";
  let visibleCount = 0;
  $$(".resource-card", resourceGrid).forEach(card => {
    const resource = resources.find(item => item.id === Number(card.dataset.resourceId));
    if (!resource) return;
    const matchesKeyword = !keyword || resourceSearchText(resource).includes(keyword);
    const matchesCategory = activeCategory === "all" || resource.category === activeCategory;
    const visible = matchesKeyword && matchesCategory;
    card.hidden = !visible;
    if (visible) visibleCount++;
  });
  if (resultsMessage) resultsMessage.textContent = `Showing ${visibleCount} of ${resources.length} resources`;
  if (emptyMessage) emptyMessage.hidden = visibleCount !== 0;
  updateCategoryButtons();
}

/* Autocomplete: partial matches, maximum six suggestions, keyboard selection. */
function closeSuggestions() {
  if (!suggestionList || !searchInput) return;
  suggestionList.hidden = true;
  suggestionList.replaceChildren();
  searchInput.setAttribute("aria-expanded", "false");
  searchInput.removeAttribute("aria-activedescendant");
  activeSuggestionIndex = -1;
}
let activeSuggestionIndex = -1;
let currentSuggestions = [];
function highlightSuggestion(index) {
  const options = $$('[role="option"]', suggestionList);
  if (!options.length) return;
  activeSuggestionIndex = (index + options.length) % options.length;
  options.forEach((option, i) => {
    const selected = i === activeSuggestionIndex;
    option.setAttribute("aria-selected", String(selected));
    if (selected) {
      searchInput.setAttribute("aria-activedescendant", option.id);
      option.scrollIntoView({ block: "nearest" });
    }
  });
}
function selectSuggestion(resource) {
  searchInput.value = resource.name;
  closeSuggestions();
  filterResources();
  searchInput.focus();
}
function showSuggestions() {
  if (!suggestionList || !searchInput || !resources.length) return;
  suggestionList.replaceChildren();
  activeSuggestionIndex = -1;
  const query = searchInput.value.trim().toLocaleLowerCase();
  if (!query) { closeSuggestions(); return; }
  currentSuggestions = resources.filter(resource => resourceSearchText(resource).includes(query)).slice(0, 6);
  if (!currentSuggestions.length) {
    const message = createElement("div", "autocomplete-empty", "No matching suggestions. Try another term.");
    message.setAttribute("role", "presentation");
    suggestionList.appendChild(message);
  } else {
    currentSuggestions.forEach((resource, index) => {
      const option = createElement("button", "autocomplete-option", resource.name);
      option.type = "button";
      option.id = `resource-suggestion-${index}`;
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", "false");
      const meta = createElement("span", "autocomplete-option__meta", `${resource.category} · ${resource.city}, ${resource.country}`);
      option.appendChild(meta);
      option.addEventListener("click", () => selectSuggestion(resource));
      suggestionList.appendChild(option);
    });
  }
  suggestionList.hidden = false;
  searchInput.setAttribute("aria-expanded", "true");
}
if (isResourcePage && searchInput && suggestionList) {
  searchInput.addEventListener("input", () => { showSuggestions(); filterResources(); });
  searchInput.addEventListener("keydown", event => {
    if (event.key === "ArrowDown") {
      if (suggestionList.hidden) showSuggestions();
      const options = $$('[role="option"]', suggestionList);
      if (options.length) { event.preventDefault(); highlightSuggestion(activeSuggestionIndex + 1); }
    } else if (event.key === "ArrowUp") {
      const options = $$('[role="option"]', suggestionList);
      if (options.length) { event.preventDefault(); highlightSuggestion(activeSuggestionIndex <= 0 ? options.length - 1 : activeSuggestionIndex - 1); }
    } else if (event.key === "Enter" && activeSuggestionIndex >= 0 && currentSuggestions[activeSuggestionIndex]) {
      event.preventDefault(); selectSuggestion(currentSuggestions[activeSuggestionIndex]);
    } else if (event.key === "Escape") {
      closeSuggestions();
    }
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".autocomplete-field")) closeSuggestions();
  });
}

/* Profile dialog: uses the selected record and returns focus to its trigger. */
const profileDialog = $("#profile-dialog");
const dialogClose = $("#dialog-close");
const dialogImage = $("#dialog-image");
function openResourceProfile(resourceId, triggerButton = null) {
  const resource = resources.find(item => item.id === Number(resourceId));
  if (!resource || !profileDialog) return;
  lastProfileButton = triggerButton || document.activeElement;
  $("#dialog-category").textContent = resource.category;
  $("#dialog-title").textContent = resource.name;
  $("#dialog-description").textContent = resource.description;
  $("#dialog-location").textContent = `${resource.city}, ${resource.country} (fictional)`;
  $("#dialog-hours").textContent = resource.hours;
  $("#dialog-phone").textContent = `${resource.phone} (fictional)`;
  $("#dialog-tags").textContent = (resource.tags || []).join(", ");
  if (dialogImage) {
    dialogImage.src = resource.image;
    dialogImage.alt = resource.imageAlt || `Illustrative image for ${resource.name}`;
    dialogImage.hidden = false;
    dialogImage.onerror = () => { dialogImage.hidden = true; };
  }
  profileDialog.showModal();
}
if (resourceGrid) {
    resourceGrid.addEventListener("click", event => {
        const button = event.target.closest(".view-profile");

        if (!button) return;

        openResourceProfile(button.dataset.resourceId, button);
    });
}
if (dialogClose && profileDialog) dialogClose.addEventListener("click", () => profileDialog.close());
if (profileDialog) profileDialog.addEventListener("close", () => {
  if (lastProfileButton && typeof lastProfileButton.focus === "function") lastProfileButton.focus();
  lastProfileButton = null;
});

/* Category and reset controls. */
if (resourceSearchForm) resourceSearchForm.addEventListener("submit", event => {
  event.preventDefault();
  closeSuggestions();
  filterResources();
});
if (isResourcePage && categoryFilter) categoryFilter.addEventListener("change", () => {
  closeSuggestions();
  filterResources();
});
categoryButtons.forEach(button => button.addEventListener("click", () => {
  if (!categoryFilter) return;
  categoryFilter.value = button.dataset.categoryFilter;
  activeCategory = categoryFilter.value;
  filterResources();
}));
if (resetButton) resetButton.addEventListener("click", () => {
  if (searchInput) searchInput.value = "";
  if (categoryFilter) categoryFilter.value = "all";
  activeCategory = "all";
  closeSuggestions();
  filterResources();
  if (searchInput) searchInput.focus();
});

/* Homepage search forwards query/category to the directory. */
const homeSearchForm = $("#home-search-form");
if (homeSearchForm) homeSearchForm.addEventListener("submit", event => {
  event.preventDefault();
  const keyword = homeSearchForm.querySelector("[name='q']").value.trim();
  const category = homeSearchForm.querySelector("[name='category']").value;
  const params = new URLSearchParams();
  if (keyword) params.set("q", keyword);
  if (category !== "all") params.set("category", category);
  window.location.href = `resource.html${params.toString() ? `?${params}` : ""}`;
});

/* Load resource records from resources-data.js. No fetch or JSON request is used. */
function loadResources() {
  if (!resourceGrid) return;
  if (loadingMessage) loadingMessage.hidden = false;
  if (dataError) dataError.hidden = true;
  if (resultsMessage && isResourcePage) resultsMessage.textContent = "Loading fictional resource records…";

  try {
    const data = window.WAYPOINT_DATA;
    if (!data || !Array.isArray(data.resources)) {
      throw new Error("The resource data script did not load. Check resources-data.js and its script tag.");
    }
    resources = data.resources.filter(item =>
      item && Number.isFinite(Number(item.id)) && item.name && item.category
    );
    if (resources.length !== 50) {
      console.warn(`Waypoint expected 50 resources but loaded ${resources.length}.`);
    }
    if (!resources.length) throw new Error("No valid resource records were found.");

    if (loadingMessage) loadingMessage.hidden = true;
    renderResources();

    if (isResourcePage) {
      const params = new URLSearchParams(window.location.search);
      const q = params.get("q") || "";
      const category = params.get("category") || "all";
      if (searchInput) searchInput.value = q;
      if (categoryFilter && VALID_CATEGORIES.includes(category)) categoryFilter.value = category;
      activeCategory = categoryFilter?.value || "all";
      filterResources();
      const profileId = params.get("profile");
      if (profileId) openResourceProfile(profileId, null);
    }
  } catch (error) {
    console.error("Waypoint resource data could not be loaded:", error);
    if (loadingMessage) loadingMessage.hidden = true;
    if (dataError) {
      dataError.hidden = false;
      const errorText = dataError.querySelector("p");
      if (errorText) errorText.textContent = "Loading failed: " + error.message;
    }
    if (resultsMessage) resultsMessage.textContent = "Resource data could not be loaded.";
    if (resourceGrid) resourceGrid.replaceChildren();
  }
}
if (retryButton) retryButton.addEventListener("click", loadResources);
if (resourceGrid) loadResources();
