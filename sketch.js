const searchInput = document.getElementById("search");
const linkList = document.getElementById("link-list");
const links = Array.from(linkList.querySelectorAll("li"));
const noResults = document.getElementById("no-results");

function filterLinks(query) {
  const normalizedQuery = query.trim().toLowerCase();
  let visibleCount = 0;

  links.forEach(li => {
    const text =
      li.dataset.title?.toLowerCase() ||
      li.textContent.toLowerCase();

    if (text.includes(normalizedQuery)) {
      li.style.display = "";
      visibleCount++;
    } else {
      li.style.display = "none";
    }
  });

  if (normalizedQuery && visibleCount === 0) {
    noResults.classList.remove("hidden");
  } else {
    noResults.classList.add("hidden");
  }
}

searchInput.addEventListener("input", e => {
  filterLinks(e.target.value);
});

// Optional: focus search on load
searchInput.focus();
