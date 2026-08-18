const EMPLOYEES_KEY = "hr_employees";
const DEPARTMENTS_KEY = "hr_departments";

// Runs once — fills localStorage with sample data if it's empty
function seedDataIfEmpty() {
  if (!localStorage.getItem(DEPARTMENTS_KEY)) {
    const departments = [
      { id: "d1", name: "Engineering", description: "Builds our products." },
      { id: "d2", name: "Design", description: "Product and UX design." },
      { id: "d3", name: "Marketing", description: "Growth and campaigns." },
    ];
    localStorage.setItem(DEPARTMENTS_KEY, JSON.stringify(departments));
  }

  if (!localStorage.getItem(EMPLOYEES_KEY)) {
    const employees = [
      { id: "e1", name: "Ayesha Noor", email: "ayesha@company.com", department: "Engineering", role: "Frontend Developer", status: "Active", joinDate: "2024-02-10", salary: 95000, presentDays: 21, absentDays: 1, leaveDays: 2 },
      { id: "e2", name: "Hamza Khan", email: "hamza@company.com", department: "Design", role: "UI Designer", status: "Active", joinDate: "2023-11-05", salary: 88000, presentDays: 22, absentDays: 0, leaveDays: 2 },
      { id: "e3", name: "Sara Ahmed", email: "sara@company.com", department: "Marketing", role: "Content Strategist", status: "Inactive", joinDate: "2022-08-15", salary: 72000, presentDays: 15, absentDays: 6, leaveDays: 3 },
    ];
    localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
  }
}


function getEmployees() {
  return JSON.parse(localStorage.getItem(EMPLOYEES_KEY) || "[]");
}

function getDepartments() {
  return JSON.parse(localStorage.getItem(DEPARTMENTS_KEY) || "[]");
}

// Two letters for a round avatar badge, e.g. "Ayesha Noor" -> "AN"
function initialsFor(name) {
  return name.split(" ").map(part => part[0]).join("").slice(0, 2).toUpperCase();
}
seedDataIfEmpty();
function deleteEmployee(id) {
  const employees = getEmployees().filter(emp => emp.id !== id);
  localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
}
function addEmployee(data) {
  const employees = getEmployees();
  const id = "e" + Date.now();
  employees.push({ id, presentDays: 0, absentDays: 0, leaveDays: 0, ...data });
  localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
}
function getEmployeeById(id) {
  return getEmployees().find(emp => emp.id === id) || null;
}

function updateEmployee(id, updates) {
  const employees = getEmployees();
  const index = employees.findIndex(emp => emp.id === id);
  if (index !== -1) {
    employees[index] = { ...employees[index], ...updates };
    localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
  }
}
function addDepartment(data) {
  const departments = getDepartments();
  const id = "d" + Date.now();
  departments.push({ id, ...data });
  localStorage.setItem(DEPARTMENTS_KEY, JSON.stringify(departments));
}
function attendancePercentage(emp) {
  const total = emp.presentDays + emp.absentDays + emp.leaveDays;
  if (total === 0) return 0;
  return Math.round((emp.presentDays / total) * 100);
}
