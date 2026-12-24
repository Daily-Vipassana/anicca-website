// Waitlist: sends the email and phone (Android or iPhone) to a Google Form, so every
// signup lands in a Google Sheet and Google emails the owner. Visitors never leave this page.
//
// To connect a form: open the form's "pre-filled link", fill in every question, and copy
//   - the form id:    https://docs.google.com/forms/d/e/<FORM_ID>/viewform
//   - the field ids:  ...&entry.<NUMBER>=...
// The radio values in index.html must match the form's choices exactly ("IPhone").
const WAITLIST = {
  formId: "1FAIpQLScVWrf9AfAHy9X4Esl0uVHkCX2ROxpZrLT9o7O--UstPvYeQQ",
  entryId: "entry.1998757039", // the "Email" question
  deviceEntryId: "entry.1373344732", // the "Your device" question
};

// On a phone we know the answer, so the choice is hidden. On a laptop we guess
// (Mac: iPhone, anything else: Android) and the visitor can change it.
const UA = navigator.userAgent;
const PHONE = /Android/.test(UA) ? "Android" : /iPhone/.test(UA) ? "IPhone" : null;
const GUESS = PHONE || (/Macintosh/.test(UA) ? "IPhone" : "Android");

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TICK =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#22A35A"/>' +
  '<path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// One short line in a soft pill under the form; fades away after 3 seconds.
function show(status, text, ok) {
  status.innerHTML = "";
  const pill = document.createElement("span");
  pill.className = ok ? "ok" : "";
  pill.innerHTML = ok ? TICK : "";
  pill.append(text);
  status.append(pill);
  requestAnimationFrame(() => pill.classList.add("show"));
  clearTimeout(status.timer);
  status.timer = setTimeout(() => pill.classList.remove("show"), 3000);
}

for (const form of document.querySelectorAll("[data-waitlist]")) {
  const status = form.nextElementSibling;
  const input = form.querySelector("input[type=email]");
  const button = form.querySelector("button[type=submit]");
  form.querySelector(`[name=device][value=${GUESS}]`).defaultChecked = true;
  form.querySelector(".device").hidden = Boolean(PHONE);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = input.value.trim();
    if (!EMAIL.test(email)) {
      show(status, "Please enter a valid email address", false);
      input.focus();
      return;
    }
    button.disabled = true;
    try {
      const body = new URLSearchParams({
        [WAITLIST.entryId]: email,
        [WAITLIST.deviceEntryId]: form.elements.device.value,
      });
      // Google Forms does not send CORS headers; no-cors still delivers the response.
      // Only the live site sends. Anywhere else nothing is sent, so test signups never reach the sheet.
      if (["dailyvipassana.org", "www.dailyvipassana.org"].includes(location.hostname)) {
        await fetch(`https://docs.google.com/forms/d/e/${WAITLIST.formId}/formResponse`, {
          method: "POST",
          mode: "no-cors",
          body,
        });
      }
      form.reset();
      show(status, "You're on the list", true);
    } catch {
      show(status, "Something went wrong, please try again", false);
    } finally {
      button.disabled = false;
    }
  });
}

// On laptops, put the cursor in the top email box when the page opens.
// Not on phones: it would open the keyboard and cover the page.
if (matchMedia("(min-width: 641px) and (pointer: fine)").matches) {
  document.querySelector("[data-waitlist] input[type=email]")?.focus({ preventScroll: true });
}
