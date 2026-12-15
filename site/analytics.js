// Analytics with consent. Nothing from Google loads until the visitor presses
// "Accept cookies". The choice is kept in this browser, so the bar shows once.
const GOOGLE_TAG = "GTM-M86GRJXH"; // Google tag for the "anicca" Analytics property
const KEY = "cookie-consent"; // "accepted" or "rejected"

function loadGoogleTag() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtm.js?id=" + GOOGLE_TAG;
  document.head.append(s);
}

function readChoice() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
function saveChoice(value) {
  try { localStorage.setItem(KEY, value); } catch { /* private mode: ask again next visit */ }
}

const bar = document.querySelector("[data-cookie-bar]");
const choice = readChoice();

if (choice === "accepted") {
  loadGoogleTag();
} else if (!choice && bar) {
  bar.hidden = false;
  bar.querySelector("[data-accept]").addEventListener("click", () => {
    saveChoice("accepted");
    bar.hidden = true;
    loadGoogleTag();
  });
  bar.querySelector("[data-reject]").addEventListener("click", () => {
    saveChoice("rejected");
    bar.hidden = true;
  });
}
