seedDataIfEmpty();

function renderDepartments() {
  const departments = getDepartments();
  const employees = getEmployees();

  document.getElementById("deptGrid").innerHTML = departments
    .map(dept => {
      const count = employees.filter(e => e.department === dept.name).length;
      return `
        <div class="dept-card">
          <h3>${dept.name}</h3>
          <p>${dept.description || "No description yet."}</p>
          <div class="dept-count">${count} employee${count === 1 ? "" : "s"}</div>
        </div>
      `;
    })
    .join("");
}

document.getElementById("addDeptForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const nameInput = document.getElementById("deptName");
  const name = nameInput.value.trim();
  const description = document.getElementById("deptDescription").value.trim();

  const nameError = name ? "" : "Department name is required.";
  document.getElementById("deptNameError").textContent = nameError;
  if (nameError) return;

  addDepartment({ name, description });

  nameInput.value = "";
  document.getElementById("deptDescription").value = "";
  renderDepartments();
});

renderDepartments();