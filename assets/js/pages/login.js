import { createNavbar } from "../components/navbar.js";
import { createAuthLayout } from "../components/auth-layout.js";
import { createLoginForm } from "../components/auth-forms.js";
import { attachAuthHandlers } from "./shared-auth.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <div class="site-shell">
    ${createNavbar("/login/")}
    ${createAuthLayout({
      eyebrow: "Sign In",
      title: "Access your LMS workspace.",
      description:
        "Manage learner profiles, course progress, and admin actions from one secure place.",
      highlights: [
        "Track learners, classes, and upcoming deadlines in one flow.",
        "Keep the auth layer ready for Supabase email and Google sign-in.",
        "Use the same design system across every LMS page you add next."
      ],
      formMarkup: `
        <h1>Login</h1>
        ${createLoginForm()}
      `
    })}
  </div>
`;

attachAuthHandlers();
