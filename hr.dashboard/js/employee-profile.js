seedDataIfEmpty();

// Read which employee to show from the URL, e.g. employee-profile.html?id=e123
const profileId = new URLSearchParams(window.location.search).get("id");
const employee = getEmployeeById(profileId);

if (!employee) {
  alert("Employee not found.");
  window.location.href = "employees.html";
}

document.getElementById("profileAvatar").textContent = initialsFor(employee.name);
document.getElementById("profileName").textContent = employee.name;
document.getElementById("profileRole").textContent = employee.role + " · " + employee.department;
document.getElementById("detailEmail").textContent = employee.email;
document.getElementById("detailDepartment").textContent = employee.department;
document.getElementById("detailStatus").textContent = employee.status;