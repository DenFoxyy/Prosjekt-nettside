const searchInput = document.querySelector("#game-search");
const suggestions = document.querySelector("#search-suggestions");
const posterPreview = document.querySelector("#poster-preview");
const productList = document.querySelector("#product-list");
const noResults = document.querySelector("#no-results");
const catalogLink = document.querySelector(".catalog-link");
const filterYear = document.querySelector("#filter-year");
const filterGenre = document.querySelector("#filter-genre");
const sortRating = document.querySelector("#sort-rating");


if (filterYear && filterGenre) {
    const years = [...new Set(produkter.map((p) => p.year))].sort((a, b) => a - b);
    years.forEach((year) => {
        const opt = document.createElement("option");
        opt.value = year;
        opt.textContent = year;
        filterYear.append(opt);
    });

    const genres = [...new Set(produkter.map((p) => p.genre))].sort();
    genres.forEach((genre) => {
        const opt = document.createElement("option");
        opt.value = genre;
        opt.textContent = genre;
        filterGenre.append(opt);
    });
}

function getActiveFilters() {
    return {
        search: searchInput ? searchInput.value.trim() : "",
        year: filterYear ? filterYear.value : "",
        genre: filterGenre ? filterGenre.value : "",
        sortRating: sortRating ? sortRating.value : "",
    };
}

function applyFilters(filters) {
    return produkter.filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(filters.search.toLowerCase());
        const matchesYear = !filters.year || product.year === Number(filters.year);
        const matchesGenre = !filters.genre || product.genre === filters.genre;
        return matchesSearch && matchesYear && matchesGenre;
    });
}

function showPoster(product, x, y) {
    const image = posterPreview.querySelector("img");
    image.src = product.poster;
    image.alt = `${product.name} poster`;
    posterPreview.style.left = `${Math.min(x + 12, window.innerWidth - 132)}px`;
    posterPreview.style.top = `${Math.min(y + 12, window.innerHeight - 182)}px`;
    posterPreview.classList.add("visible");
}

function hidePoster() {
    posterPreview.classList.remove("visible");
}

function renderCatalog() {
    if (!productList) return;

    const filters = getActiveFilters();
    let matches = applyFilters(filters);

   
    if (filters.sortRating === "desc") {
        matches = matches.sort((a, b) => b.rating - a.rating);
    } else if (filters.sortRating === "asc") {
        matches = matches.sort((a, b) => a.rating - b.rating);
    }

    productList.replaceChildren();

    matches.forEach((product) => {
        const card = document.createElement("a");
        card.className = "Produkt1";
        card.href = product.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";

        const poster = document.createElement("img");
        poster.src = product.poster;
        poster.alt = `${product.name} poster`;

        const name = document.createElement("span");
        name.className = "product-name";
        name.textContent = product.name;

        const stars = document.createElement("span");
        stars.className = "product-rating";
        stars.setAttribute("aria-label", `Rating: ${product.rating} out of 5`);
        stars.textContent = "★".repeat(product.rating) + "☆".repeat(5 - product.rating);

        const meta = document.createElement("span");
        meta.className = "product-meta";
        meta.textContent = `${product.genre} · ${product.year}`;

        card.append(poster, name, stars, meta);
        productList.append(card);
    });

    noResults.hidden = matches.length > 0;
}

function renderSuggestions(searchText) {
    suggestions.replaceChildren();
    hidePoster();

    if (!searchText) {
        suggestions.classList.remove("visible");
        return;
    }

    const matches = produkter
        .filter((product) => product.name.toLowerCase().includes(searchText.toLowerCase()))
        .slice(0, 5);

    matches.forEach((product) => {
        const suggestion = document.createElement("button");
        suggestion.className = "suggestion";
        suggestion.type = "button";
        suggestion.textContent = product.name;
        suggestion.setAttribute("role", "option");

        suggestion.addEventListener("pointerenter", (event) => {
            showPoster(product, event.clientX, event.clientY);
        });
        suggestion.addEventListener("pointermove", (event) => {
            showPoster(product, event.clientX, event.clientY);
        });
        suggestion.addEventListener("pointerleave", hidePoster);
        suggestion.addEventListener("click", () => {
            searchInput.value = product.name;
            renderCatalog();
            suggestions.classList.remove("visible");

            if (!productList) {
                window.location.href = `index.html?search=${encodeURIComponent(product.name)}`;
            }
        });

        suggestions.append(suggestion);
    });

    suggestions.classList.toggle("visible", matches.length > 0);
}


const params = new URLSearchParams(window.location.search);
const initialSearch = params.get("search") || "";
if (searchInput) searchInput.value = initialSearch;
renderCatalog();
if (searchInput) renderSuggestions(initialSearch);


if (searchInput) {
    searchInput.addEventListener("input", () => {
        renderCatalog();
        renderSuggestions(searchInput.value.trim());

        if (catalogLink) {
            const text = searchInput.value.trim();
            catalogLink.href = text
                ? `index.html?search=${encodeURIComponent(text)}`
                : "index.html";
        }
    });

    searchInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !productList && searchInput.value.trim()) {
            window.location.href = `index.html?search=${encodeURIComponent(searchInput.value.trim())}`;
        }
    });

    searchInput.addEventListener("blur", () => {
        window.setTimeout(() => suggestions.classList.remove("visible"), 150);
    });

    searchInput.addEventListener("focus", () => {
        renderSuggestions(searchInput.value.trim());
    });
}


if (filterYear) filterYear.addEventListener("change", renderCatalog);
if (filterGenre) filterGenre.addEventListener("change", renderCatalog);
if (sortRating) sortRating.addEventListener("change", renderCatalog);
