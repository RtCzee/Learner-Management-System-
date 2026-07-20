export function createTopbar(user) {
  return `
    <header class="topbar">
      <div class="topbar__search">
        <label class="sr-only" for="dashboard-search">Search courses and assignments</label>
        <input
          id="dashboard-search"
          type="search"
          placeholder="Search courses, assignments..."
          autocomplete="off"
        />
      </div>

      <div class="topbar__actions">
        <button class="topbar__icon-btn" type="button" aria-label="Notifications">
          <span aria-hidden="true">🔔</span>
          <span class="topbar__badge">3</span>
        </button>
        <div class="topbar__profile">
          <span class="topbar__avatar" aria-hidden="true">${user.avatarInitials}</span>
          <div class="topbar__profile-text">
            <strong>${user.name}</strong>
            <span class="muted">${user.role}</span>
          </div>
        </div>
      </div>
    </header>
  `;
}
