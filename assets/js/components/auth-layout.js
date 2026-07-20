export function createAuthLayout(options) {
  const {
    eyebrow,
    title,
    description,
    highlights,
    formMarkup
  } = options;

  return `
    <main class="auth-page">
      <section class="auth-layout">
        <article class="auth-panel auth-panel--feature">
          <div>
            <span class="auth-panel__eyebrow">${eyebrow}</span>
            <h1 class="auth-panel__title">${title}</h1>
            <p class="muted">${description}</p>
          </div>
          <ul class="auth-panel__list">
            ${highlights.map((highlight) => `<li>${highlight}</li>`).join("")}
          </ul>
        </article>
        <article class="auth-card">
          ${formMarkup}
        </article>
      </section>
    </main>
  `;
}
