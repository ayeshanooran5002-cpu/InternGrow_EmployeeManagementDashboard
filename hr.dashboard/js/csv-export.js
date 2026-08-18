function exportEmployeesToCSV(employees) {
  if (employees.length === 0) {
    alert("No employees to export.");
    return;
  }

  const headers = ["Name", "Email", "Department", "Role", "Status"];
  const rows = employees.map(emp => [emp.name, emp.email, emp.department, emp.role, emp.status]);

  const csvContent = [headers, ...rows]
    .map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "employees.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}