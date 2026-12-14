// Waitlist: sends the email to a Google Form, so every signup lands in a Google Sheet
// and Google emails the owner. Visitors never leave this page.
//
// To connect a form: open the form's "pre-filled link", type any email, and copy
//   - the form id:   https://docs.google.com/forms/d/e/<FORM_ID>/viewform
//   - the field id:  ...&entry.<NUMBER>=...
const WAITLIST = {
  formId: "1FAIpQLScVWrf9AfAHy9X4Esl0uVHkCX2ROxpZrLT9o7O--UstPvYeQQ",
  entryId: "entry.1998757039", // the "Email" question
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

for (const form of document.querySelectorAll("[data-waitlist]")) {
  const status = form.nextElementSibling;
  const input = form.querySelector("input");
  const button = form.querySelector("button");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = input.value.trim();
    if (!EMAIL.test(email)) {
      status.textContent = "Please enter a valid email address";
      input.focus();
      return;
    }
    if (!WAITLIST.formId || !WAITLIST.entryId) {
      status.textContent = "The waitlist opens soon";
      return;
    }
    button.disabled = true;
    try {
      const body = new URLSearchParams({ [WAITLIST.entryId]: email });
      // Google Forms does not send CORS headers; no-cors still delivers the response.
      await fetch(`https://docs.google.com/forms/d/e/${WAITLIST.formId}/formResponse`, {
        method: "POST",
        mode: "no-cors",
        body,
      });
      form.reset();
      status.textContent = "Thank you. You are on the list";
    } catch {
      status.textContent = "Something went wrong. Please try again";
    } finally {
      button.disabled = false;
    }
  });
}
