seedDataIfEmpty();

document.getElementById("attendanceTableBody").innerHTML = getEmployees()
  .map(emp => {
    const percent = attendancePercentage(emp);
    return `
      <tr>
        <td>${emp.name}</td>
        <td>${emp.presentDays}</td>
        <td>${emp.absentDays}</td>
        <td>${emp.leaveDays}</td>
        <td style="min-width:150px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div class="progress-track" style="flex:1;">
              <div class="progress-fill" style="width:${percent}%;"></div>
            </div>
            <span style="font-size:13px; font-weight:600;">${percent}%</span>
          </div>
        </td>
      </tr>
    `;
  })
  .join("");