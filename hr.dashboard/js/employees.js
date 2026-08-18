seedDataIfEmpty();

const PAGE_SIZE = 2; // small on purpose so you can actually see pagination with just 3 employees
let currentPage = 1;

const departmentFilter = document.getElementById("departmentFilter");
getDepartments().forEach(dept => {
  const option = document.createElement("option");
  option.value = dept.name;
  option.textContent = dept.name;
  departmentFilter.appendChild(option);
});

function getFilteredEmployees() {
  const search = document.getElementById("searchInput").value.trim().toLowerCase();
  const deptValue = departmentFilter.value;
  const statusValue = document.getElementById("statusFilter").value;

  return getEmployees().filter(emp => {
    const matchesSearch =
      !search ||
      emp.name.toLowerCase().includes(search) ||
      emp.email.toLowerCase().includes(search);
    const matchesDept = !deptValue || emp.department === deptValue;
    const matchesStatus = !statusValue || emp.status === statusValue;
    return matchesSearch && matchesDept && matchesStatus;
  });
}

function renderTable() {
  const filtered = getFilteredEmployees();
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  currentPage = Math.min(currentPage, totalPages); // don't stay on a page that no longer exists

  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

 document.getElementById("employeeTableBody").innerHTML = pageItems
    .map(emp => `
      <tr>
        <td><a href="employee-profile.html?id=${emp.id}">${emp.name}</a></td>
        <td>${emp.department}</td>
        <td>${emp.role}</td>
        <td>
          <span class="badge ${emp.status === "Active" ? "badge-active" : "badge-inactive"}">
            ${emp.status}
          </span>
        </td>
        <td><a href="edit-employee.html?id=${emp.id}" class="btn-icon">Edit</a></td>
        <td><button class="btn-danger-row" data-id="${emp.id}">Delete</button></td>
      </tr>
    `)
    .join("");
  renderPagination(filtered.length, totalPages);
}

function renderPagination(totalItems, totalPages) {
  const start = totalItems === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const end = Math.min(currentPage * PAGE_SIZE, totalItems);
  document.getElementById("paginationSummary").textContent = `Showing ${start}-${end} of ${totalItems}`;

  let html = `<button id="prevBtn" ${currentPage === 1 ? "disabled" : ""}>Prev</button>`;
  for (let page = 1; page <= totalPages; page++) {
    html += `<button data-page="${page}" class="${page === currentPage ? "active" : ""}">${page}</button>`;
  }
  html += `<button id="nextBtn" ${currentPage === totalPages ? "disabled" : ""}>Next</button>`;

  const container = document.getElementById("paginationButtons");
  container.innerHTML = html;

  document.getElementById("prevBtn").addEventListener("click", () => {
    currentPage--;
    renderTable();
  });
  document.getElementById("nextBtn").addEventListener("click", () => {
    currentPage++;
    renderTable();
  });
  container.querySelectorAll("[data-page]").forEach(btn => {
    btn.addEventListener("click", () => {
      currentPage = Number(btn.dataset.page);
      renderTable();
    });
  });
}

document.getElementById("searchInput").addEventListener("input", () => { currentPage = 1; renderTable(); });
departmentFilter.addEventListener("change", () => { currentPage = 1; renderTable(); });
document.getElementById("statusFilter").addEventListener("change", () => { currentPage = 1; renderTable(); });

renderTable();
document.getElementById("exportBtn").addEventListener("click", function () {
  exportEmployeesToCSV(getFilteredEmployees());
});