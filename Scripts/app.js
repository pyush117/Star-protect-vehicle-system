const contentArea = document.getElementById("content-area");
const USER_ROLE = localStorage.getItem("role"); // "admin" | "underwriter"

/* ------------------------------------------------------------------
   LOAD A PAGE → INJECT HTML → RUN ANY JS INSIDE THAT PAGE
-------------------------------------------------------------------*/
function loadPage(pageFile) {
  fetch(`pages/${pageFile}`)
    .then((res) => res.text())
    .then((html) => {
      contentArea.innerHTML = html;

      document.querySelectorAll(".menu-item").forEach((item) => {
        item.classList.toggle("active", item.dataset.page === pageFile);
      });

      if (pageFile === "manage-underwriters.html") {
        initUnderwritersPage();
      }
      if (pageFile === "new-policy.html") {
        initNewPolicyPage();
        initPolicyStepper();
      }
    })
    .catch((err) => {
      contentArea.innerHTML = `<p style="color:red;padding:2rem;">Error loading ${pageFile}</p>`;
      console.error(err);
    });
}

/* ------------------------------------------------------------------
   CLICK HANDLER FOR SIDEBAR
-------------------------------------------------------------------*/
document.addEventListener("click", (e) => {
  const item = e.target.closest(".menu-item");
  if (!item) return;

  e.preventDefault();

  const page = item.dataset.page;

  // 🔒 BLOCK unauthorized access
  if (USER_ROLE === "underwriter" && page !== "new-policy.html") {
    alert("Access denied");
    return;
  }
  if (!page) return;

  loadPage(page);
});

/* ------------------------------------------------------------------
   DEFAULT PAGE LOAD (Dashboard or Manage UW)
-------------------------------------------------------------------*/
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    if (USER_ROLE === "underwriter") {
      loadPage("new-policy.html"); // ✅ Underwriter default
    } else {
      loadPage("dashboard.html"); // ✅ Admin default
    }
  }, 150);
});

/* ------------------------------------------------------------------
   INIT FUNCTION FOR UNDERWRITERS PAGE (THIS IS CRITICAL)
-------------------------------------------------------------------*/

function initUnderwritersPage() {
  console.log("Underwriter Page Loaded");

  // your sample data
  let underwriters = [
    {
      id: "UW-2025-001",
      name: "John Doe",
      dob: "1990-05-15",
      joining: "2023-01-10",
    },
    {
      id: "UW-2025-002",
      name: "Chrisiphants",
      dob: "1993-06-27",
      joining: "2023-01-10",
    },
    {
      id: "UW-2025-003",
      name: "Barry Lans",
      dob: "1994-05-07",
      joining: "2023-01-10",
    },
    {
      id: "UW-2025-004",
      name: "Marica Pretta",
      dob: "1997-02-12",
      joining: "2023-01-10",
    },
    {
      id: "UW-2025-005",
      name: "Carrol Doe",
      dob: "1990-05-15",
      joining: "2023-01-10",
    },
    {
      id: "UW-2025-001",
      name: "John Doe",
      dob: "1990-05-15",
      joining: "2023-01-10",
    },
    {
      id: "UW-2025-002",
      name: "Chrisiphants",
      dob: "1993-06-27",
      joining: "2023-01-10",
    },
    {
      id: "UW-2025-003",
      name: "Barry Lans",
      dob: "1994-05-07",
      joining: "2023-01-10",
    },
    {
      id: "UW-2025-004",
      name: "Marica Pretta",
      dob: "1997-02-12",
      joining: "2023-01-10",
    },
    {
      id: "UW-2025-005",
      name: "Carrol Doe",
      dob: "1990-05-15",
      joining: "2023-01-10",
    },
  ];

  // table body
  const tbody = document.getElementById("uwTableBody");

  // render function
  function renderTable(list) {
    tbody.innerHTML = list
      .map(
        (u) => `
        <tr>
          <td>${u.id}</td>
          <td>${u.name}</td>
          <td>${u.dob}</td>
          <td>${u.joining}</td>
          <td>
             <button class="icon-btn edit-btn" data-id="${u.id}">✏️</button>
          <button class="icon-btn delete-btn" data-id="${u.id}">🗑️</button>
          </td>
        </tr>
      `
      )
      .join("");
  }

  renderTable(underwriters);

  // search
  const searchBox = document.getElementById("uwSearch");
  searchBox.addEventListener("input", () => {
    const q = searchBox.value.toLowerCase();
    const filtered = underwriters.filter((u) => u.id.toLowerCase().includes(q));
    renderTable(filtered);
  });

  let selectedIndex = null;

  // OPEN MODAL
  document.addEventListener("click", (e) => {
    if (e.target.textContent === "✏️") {
      const row = e.target.closest("tr");
      selectedIndex = [...row.parentNode.children].indexOf(row);

      document.getElementById("updName").value =
        underwriters[selectedIndex].name;

      document.getElementById("modalBackdrop").classList.remove("hidden");
      document.getElementById("updateModal").classList.remove("hidden");
    }
  });

  // CANCEL
  document.getElementById("cancelModal").addEventListener("click", closeModal);

  function closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
    document.getElementById("updateModal").classList.add("hidden");
    selectedIndex = null;
  }

  // SAVE / UPDATE
  document.getElementById("saveModal").addEventListener("click", () => {
    const name = document.getElementById("updName").value.trim();
    const oldPw = document.getElementById("oldPassword").value;
    const newPw = document.getElementById("newPassword").value;

    // demo old password check
    if (oldPw !== "admin123") {
      alert("Old password incorrect");
      return;
    }

    // UPDATE DATA SOURCE (IMPORTANT)
    underwriters[selectedIndex].name = name;

    // password update simulation
    underwriters[selectedIndex].password = newPw;

    renderTable(underwriters); // UI auto-update
    closeModal();
  });

  let deleteId = null;

  // OPEN DELETE MODAL
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".delete-btn");
    if (!btn) return;

    deleteId = btn.dataset.id;

    document.getElementById("deleteBackdrop").classList.remove("hidden");
    document.getElementById("deleteModal").classList.remove("hidden");
  });

  // CANCEL
  document.getElementById("cancelDelete").addEventListener("click", () => {
    closeDeleteModal();
  });

  // CONFIRM DELETE
  document.getElementById("confirmDelete").addEventListener("click", () => {
    if (!deleteId) return;

    // 🔥 SOURCE DATA SE DELETE
    underwriters = underwriters.filter((u) => u.id !== deleteId);

    // RE-RENDER TABLE (UI auto update)
    renderTable(underwriters);

    closeDeleteModal();
  });

  // CLOSE FUNCTION
  function closeDeleteModal() {
    deleteId = null;
    document.getElementById("deleteBackdrop").classList.add("hidden");
    document.getElementById("deleteModal").classList.add("hidden");
  }
}

function initNewPolicyPage() {
  console.log("New Policy Page Loaded");

  const policyCards = document.querySelectorAll(".policy-card");
  const stepperSteps = document.querySelectorAll(".step");

  // initial state
  policyCards.forEach((card, i) => {
    card.style.display = i === 0 ? "block" : "none";
  });

  stepperSteps.forEach((step, i) => {
    step.classList.toggle("active", i === 0);
  });

  // 🔥 ROLE BASED SIDEBAR FILTER
  if (USER_ROLE === "underwriter") {
    setTimeout(() => {
      document.querySelectorAll(".menu-item").forEach((item) => {
        if (item.dataset.page !== "new-policy.html") {
          item.style.display = "none";
        }
      });
    }, 300);
  }
}
