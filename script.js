const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".navigation");

function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.getElementById("year").textContent = new Date().getFullYear();

const booking = document.getElementById("booking");
const guardian = document.getElementById("guardian");
booking.elements["Age"].addEventListener("change", e => {
  guardian.hidden = guardian.disabled = e.target.value !== "Under 18";
});
booking.addEventListener("submit", e => {
  e.preventDefault();
  const body = [...new FormData(booking)].map(([k, v]) => k + ": " + v).join("\n");
  location.href = "mailto:azmattanveer409@gmail.com?subject=Booking%20request&body=" + encodeURIComponent(body);
  document.getElementById("formStatus").textContent =
    "Now press Send in your email app. If nothing opened, email azmattanveer409@gmail.com with your details.";
});
