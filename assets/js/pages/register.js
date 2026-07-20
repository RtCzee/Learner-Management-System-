import { createNavbar } from "../components/navbar.js";
import { createAuthLayout } from "../components/auth-layout.js";
import { createRegisterForm } from "../components/auth-forms.js";
import { attachAuthHandlers } from "./shared-auth.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <div class="site-shell">
    ${createNavbar("/register/")}
    ${createAuthLayout({
      eyebrow: "Create Account",
      title: "Start building your LMS control center.",
      description:
        "Create the first admin account and prepare the platform for learner onboarding, tracking, and reporting.",
      highlights: [
        "Create admin users with email and password.",
        "Capture a profile name now so learner-facing features have ownership context later.",
        "Switch on Supabase auth when you are ready for real account storage."
      ],
      formMarkup: `
        <h1>Register</h1>
        ${createRegisterForm()}
      `
    })}
  </div>
`;

attachAuthHandlers();
