seedDataIfEmpty();

const employees = getEmployees();
const departments = getDepartments();

const activeCount = employees.filter(e => e.status === "Active").length;
const inactiveCount = employees.length - activeCount;

document.getElementById("statGrid").innerHTML = `
  <div class="stat-card">
    <div class="stat-label">Total Employees</div>
    <div class="stat-value">${employees.length}</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">Active</div>
    <div class="stat-value">${activeCount}</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">Inactive</div>
    <div class="stat-value">${inactiveCount}</div>
  </div>
  <div class="stat-card">
    <div class="stat-label">Departments</div>
    <div class="stat-value">${departments.length}</div>
  </div>
`;
// Chart 1: Employees per department (bar chart)
const deptLabels = departments.map(d => d.name);
const deptCounts = departments.map(d => employees.filter(e => e.department === d.name).length);

new Chart(document.getElementById("deptChart"), {
  type: "bar",
  data: {
    labels: deptLabels,
    datasets: [{ label: "Employees", data: deptCounts, backgroundColor: "#6C8CFF" }],
  },
  options: { plugins: { legend: { display: false } } },
});

// Chart 2: Attendance breakdown (doughnut chart)
const totalPresent = employees.reduce((sum, e) => sum + (e.presentDays || 0), 0);
const totalAbsent = employees.reduce((sum, e) => sum + (e.absentDays || 0), 0);
const totalLeave = employees.reduce((sum, e) => sum + (e.leaveDays || 0), 0);

new Chart(document.getElementById("attendanceChart"), {
  type: "doughnut",
  data: {
    labels: ["Present", "Absent", "Leave"],
    datasets: [{ data: [totalPresent, totalAbsent, totalLeave], backgroundColor: ["#2FAE7A", "#E5484D", "#E5A100"] }],
  },
});