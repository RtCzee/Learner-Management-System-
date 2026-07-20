import { createNavbar } from "../components/navbar.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <div class="site-shell">
    ${createNavbar("/")}
    <main class="container">
      <section class="hero">
        <div class="hero__content">
          <span class="auth-panel__eyebrow">Simple LMS Starter</span>
          <h1>Launch your learner management system with clean auth flows first.</h1>
          <p>
            This HTML, CSS, and JavaScript starter gives you a polished landing page plus
            login, register, and forgot password screens that are already prepared for
            Supabase authentication.
          </p>
          <div class="hero__actions">
            <a class="button" href="./register/">Create Account</a>
            <a class="button button--ghost" href="./login/">Open Login</a>
          </div>
          <div class="hero__stats">
            <article class="stat-card">
              <strong>4</strong>
              <span class="muted">Auth-ready routes</span>
            </article>
            <article class="stat-card">
              <strong>100%</strong>
              <span class="muted">Vanilla web stack</span>
            </article>
            <article class="stat-card">
              <strong>1st step</strong>
              <span class="muted">Prepared for Supabase</span>
            </article>
          </div>
        </div>
        <aside class="showcase-card">
          <h2>What this first integration covers</h2>
          <p class="muted">
            The UI is designed to help you move into real authentication without changing
            the overall page structure later.
          </p>
          <ul class="showcase-list">
            <li>
              <span>Reusable auth forms</span>
              <span class="pill">Components</span>
            </li>
            <li>
              <span>Google login trigger</span>
              <span class="pill">OAuth-ready</span>
            </li>
            <li>
              <span>Supabase config module</span>
              <span class="pill">Plug-in point</span>
            </li>
            <li>
              <span>Clean route-based pages</span>
              <span class="pill">Static-friendly</span>
            </li>
          </ul>
        </aside>
      </section>

      <section class="section">
        <h2>Next step after UI</h2>
        <p>
          Add your Supabase project URL and anon key in the config object, then attach
          learner tables, roles, and dashboard screens on top of this auth base.
        </p>
        <div class="features-grid">
          <article class="feature-card">
            <h3>Authentication</h3>
            <p>Sign in, sign up, password reset, and Google OAuth are already mapped out.</p>
          </article>
          <article class="feature-card">
            <h3>Learner Records</h3>
            <p>Once auth works, the same setup can connect to courses, attendance, and progress data.</p>
          </article>
          <article class="feature-card">
            <h3>Scalable Structure</h3>
            <p>Shared styles and components keep future pages consistent without introducing frameworks.</p>
          </article>
        </div>
      </section>
    </main>
    <footer class="footer">
      <div class="container">Learner MS starter built with HTML, CSS, JavaScript, and Supabase-ready auth.</div>
    </footer>
  </div>
`;
