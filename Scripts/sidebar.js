document.addEventListener("click", (e) => {

  /* ---------- HAMBURGER ---------- */
  const hamburger = e.target.closest("#hamburgerBtn");
  if (hamburger) {

    const sidebarFrame = document.getElementById("sidebar-frame");
    const sidebar = document.querySelector(".sidebar");

    if (!sidebarFrame || !sidebar) return;

    sidebarFrame.classList.toggle("collapsed");
    sidebar.classList.toggle("collapsed");

    return;
  }

  /* ---------- MENU CLICK ---------- */
  const item = e.target.closest(".menu-item");
  if (!item) return;

  e.preventDefault();

  document.querySelectorAll(".menu-item").forEach(el =>
    el.classList.remove("active")
  );
  item.classList.add("active");

  loadPage(item.dataset.page);
});
