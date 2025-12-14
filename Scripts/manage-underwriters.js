// SAMPLE DYNAMIC DATA
let underwriters = [
    { id: "UW-2025-001", name: "John Doe", dob: "1990-05-15", joining: "2023-01-10" },
    { id: "UW-2025-002", name: "Chrisiphants", dob: "1993-06-27", joining: "2023-01-10" },
    { id: "UW-2025-003", name: "Barry Lans", dob: "1994-05-07", joining: "2023-01-10" },
    { id: "UW-2025-004", name: "Marica Pretta", dob: "1997-02-12", joining: "2023-01-10" },
    { id: "UW-2025-005", name: "Carrol Doe", dob: "1990-05-15", joining: "2023-01-10" },
];

// Render Table
function renderTable(list) {
    const tbody = document.getElementById("uwTableBody");
    tbody.innerHTML = "";

    list.forEach(u => {
        tbody.innerHTML += `
            <tr>
                <td>${u.id}</td>
                <td>${u.name}</td>
                <td>${u.dob}</td>
                <td>${u.joining}</td>
                <td>
                    <div class="action-btns">
                        <button class="icon-btn" title="Update Password">🔑</button>
                        <button class="icon-btn" title="Delete">🗑️</button>
                    </div>
                </td>
            </tr>
        `;
    });
}

renderTable(underwriters);


// Search Function
document.getElementById("uwSearch").addEventListener("input", function () {
    const q = this.value.toLowerCase();

    const filtered = underwriters.filter(u =>
        u.id.toLowerCase().includes(q)
    );

    renderTable(filtered);
});
