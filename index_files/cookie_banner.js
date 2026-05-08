const modal = document.getElementById("cookie-modal-backdrop");

const hasAccepted = localStorage.getItem("bannerAccepted");

if (!hasAccepted) {
  modal.style.display = "flex";
}
document.getElementById("acceptCookies").addEventListener("click", () => {
  modal.style.display = "none";
  localStorage.setItem("bannerAccepted", true);
});
