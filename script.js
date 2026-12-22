// Edit these. Everything here is PUBLIC: never put account numbers here.
const CONFIG = {
  endpoint: "",  // Apps Script web app URL (ends in /exec)
  email: "",     // public contact email
  socials: {},   // e.g. { LinkedIn: "https://..." }
  paymentText: "After your request is approved, the account manager will privately send you Easypaisa or JazzCash instructions. Payments are checked manually."
};
const $ = id => document.getElementById(id);
const form = $("form"), status = $("status"), button = form.querySelector("button");
$("payText").textContent = CONFIG.paymentText;

$("menu").onclick = e => e.target.setAttribute("aria-expanded", $("nav").classList.toggle("open"));
$("nav").onclick = e => { if (e.target.tagName === "A") { $("nav").classList.remove("open"); $("menu").setAttribute("aria-expanded", false); } };

const links = Object.entries(CONFIG.socials);
if (CONFIG.email) links.unshift(["Email", "mailto:" + CONFIG.email]);
if (links.length) $("links").replaceChildren(...links.flatMap(([text, href]) =>
  [Object.assign(document.createElement("a"), { textContent: text, href }), " \u00a0 "]));

form.date.min = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" });
function guardian() {
  const on = $("minor").value === "Yes";
  $("guardian").hidden = $("guardian").disabled = !on;
}
$("minor").onchange = guardian;
form.age.onchange = () => { if (form.age.value) { $("minor").value = form.age.value === "Under 18" ? "Yes" : "No"; guardian(); } };

if (!CONFIG.endpoint) { button.disabled = true; status.textContent = "Online booking is not open yet. Please check back soon."; }

form.onsubmit = async e => {
  e.preventDefault();
  button.disabled = true; status.textContent = "Sending…";
  try {
    const res = await fetch(CONFIG.endpoint, { method: "POST", body: new URLSearchParams(new FormData(form)) });
    const out = await res.json();
    if (!out.ok) throw new Error(out.error);
    form.reset(); guardian();
    status.textContent = "Request received. It is not confirmed yet; wait for our email.";
  } catch (err) {
    status.textContent = "We couldn’t confirm your request was saved. Check your connection and try again, or contact us.";
  }
  button.disabled = false;
};
