seedDataIfEmpty();

// Read which employee we're editing from the URL, e.g. edit-employee.html?id=e123
const editId = new URLSearchParams(window.location.search).get("id");
const existing = getEmployeeById(editId);

if (!existing) {
  alert("Employee not found.");
  window.location.href = "employees.html";
}

// Fill the department dropdown, same as add-employee.js
const departmentSelect = document.getElementById("department");
getDepartments().forEach(dept => {
  const option = document.createElement("option");
  option.value = dept.name;
  option.textContent = dept.name;
  departmentSelect.appendChild(option);
});

// Pre-fill the form with this employee's current data
document.getElementById("name").value = existing.name;
document.getElementById("email").value = existing.email;
document.getElementById("role").value = existing.role;
departmentSelect.value = existing.department;
document.getElementById("status").value = existing.status;

document.getElementById("addForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const role = document.getElementById("role").value.trim();
  const department = departmentSelect.value;
  const status = document.getElementById("status").value;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const nameError = name ? "" : "Full name is required.";
  const emailError = !email ? "Email is required." : (!emailRegex.test(email) ? "Enter a valid email." : "");

  document.getElementById("nameError").textContent = nameError;
  document.getElementById("emailError").textContent = emailError;
  if (nameError || emailError) return;

  updateEmployee(editId, { name, email, role, department, status });

  window.location.href = "employees.html";
});