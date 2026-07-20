import { createNavbar } from "../components/navbar.js";
import { createAuthLayout } from "../components/auth-layout.js";
import { createForgotPasswordForm } from "../components/auth-forms.js";
import { attachAuthHandlers } from "./shared-auth.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <div class="site-shell">
    ${createNavbar("/forgot-password/")}
    ${createAuthLayout({
      eyebrow: "Password Recovery",
      title: "Reset access without losing learner data.",
      description:
        "Give admins a simple recovery path so they can get back into the LMS quickly and securely.",
      highlights: [
        "Ready for Supabase reset-password email flow.",
        "Keeps the auth journey complete from day one.",
        "Uses the same component structure as login and register."
      ],
      formMarkup: `
        <h1>Forgot Password</h1>
        ${createForgotPasswordForm()}
      `
    })}
  </div>
`;

attachAuthHandlers();
