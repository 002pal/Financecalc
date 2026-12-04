document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const searchInput = document.getElementById("calculatorSearch");
  const categoryButtons = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".calc-card");
  const noResults = document.getElementById("noResults");
  const year = document.getElementById("currentYear");

  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation
  menuToggle?.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  mainNav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Search and category filtering
  let selectedCategory = "all";
  function updateCards() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let count = 0;
    cards.forEach(card => {
      const categoryMatch = selectedCategory === "all" || card.dataset.category === selectedCategory;
      const text = `${card.dataset.name || ""} ${card.textContent}`.toLowerCase();
      const searchMatch = !query || text.includes(query);
      const visible = categoryMatch && searchMatch;
      card.hidden = !visible;
      if (visible) count++;
    });
    if (noResults) noResults.hidden = count !== 0;
  }

  categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
      categoryButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      selectedCategory = button.dataset.category || "all";
      updateCards();
    });
  });
  searchInput?.addEventListener("input", updateCards);
});
