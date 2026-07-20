const navItems = [
  { route: "/dashboard/", label: "Dashboard", icon: "▦" },
  { route: "/dashboard/", label: "Courses", icon: "◫" },
  { route: "/dashboard/", label: "Assignments", icon: "✎" },
  { route: "/dashboard/", label: "Progress", icon: "◎" },
  { route: "/dashboard/", label: "Settings", icon: "⚙" }
];

function normalizePath(pathname) {
  if (!pathname || pathname === "/") {
    return "/";
  }

  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

function createRelativeHref(currentPath, targetPath) {
  const normalizedPath = normalizePath(currentPath);

  if (normalizedPath === "/dashboard/") {
    return targetPath === "/" ? "../" : `..${targetPath}`;
  }

  if (normalizedPath === "/") {
    return targetPath === "/" ? "./" : `.${targetPath}`;
  }

  return targetPath === "/" ? "../" : `..${targetPath}`;
}

export function createSidebar(currentPath = window.location.pathname) {
  const normalizedPath = normalizePath(currentPath);

  return `
    <aside class="sidebar" aria-label="Dashboard navigation">
      <a class="sidebar__brand" href="${createRelativeHref(normalizedPath, "/")}">
        <span class="brand__mark">L</span>
        <span>Learner MS</span>
      </a>

      <nav class="sidebar__nav">
        ${navItems
          .map(
            (item, index) => `
              <a
                class="sidebar__link ${index === 0 && normalizedPath === "/dashboard/" ? "is-active" : ""}"
                href="${createRelativeHref(normalizedPath, item.route)}"
              >
                <span class="sidebar__icon" aria-hidden="true">${item.icon}</span>
                <span>${item.label}</span>
              </a>
            `
          )
          .join("")}
      </nav>

      <div class="sidebar__footer">
        <a class="sidebar__link" href="${createRelativeHref(normalizedPath, "/login/")}">
          <span class="sidebar__icon" aria-hidden="true">↩</span>
          <span>Sign Out</span>
        </a>
      </div>
    </aside>
  `;
}
