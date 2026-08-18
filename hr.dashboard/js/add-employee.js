seedDataIfEmpty();

// Fill the department dropdown with real department names
const departmentSelect = document.getElementById("department");
getDepartments().forEach(dept => {
  const option = document.createElement("option");
  option.value = dept.name;
  option.textContent = dept.name;
  departmentSelect.appendChild(option);
});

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

  addEmployee({ name, email, role, department, status });

  window.location.href = "employees.html";
});