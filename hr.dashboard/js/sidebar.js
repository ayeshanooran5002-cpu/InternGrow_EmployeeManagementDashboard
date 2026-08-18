document.getElementById("hamburgerBtn").addEventListener("click", function () {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebarOverlay").classList.add("visible");
});

document.getElementById("sidebarOverlay").addEventListener("click", function () {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("visible");
});