const links = [
  { route: "/", label: "Home" },
  { route: "/dashboard/", label: "Dashboard" },
  { route: "/login/", label: "Login" },
  { route: "/register/", label: "Register" },
  { route: "/forgot-password/", label: "Forgot Password" }
];

function normalizePath(pathname) {
  if (!pathname || pathname === "/") {
    return "/";
  }

  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

function createRelativeHref(currentPath, targetPath) {
  const normalizedPath = normalizePath(currentPath);

  if (normalizedPath === "/") {
    return targetPath === "/" ? "./" : `.${targetPath}`;
  }

  return targetPath === "/" ? "../" : `..${targetPath}`;
}

export function createNavbar(currentPath = window.location.pathname) {
  const normalizedPath = normalizePath(currentPath);

  return `
    <header class="navbar">
      <div class="container navbar__inner">
        <a class="brand" href="${createRelativeHref(normalizedPath, "/")}">
          <span class="brand__mark">L</span>
          <span>Learner MS</span>
        </a>
        <nav class="nav-links" aria-label="Primary">
          ${links
            .map(
              (link) => `
                <a
                  class="nav-link ${normalizedPath === link.route ? "is-active" : ""}"
                  href="${createRelativeHref(normalizedPath, link.route)}"
                >
                  ${link.label}
                </a>
              `
            )
            .join("")}
        </nav>
      </div>
    </header>
  `;
}
