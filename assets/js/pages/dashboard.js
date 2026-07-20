import { createSidebar } from "../components/sidebar.js";
import { createTopbar } from "../components/topbar.js";
import { createDashboardCards } from "../components/dashboard-cards.js";
import { dashboardData } from "../data/dashboard-data.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <div class="dashboard-shell">
    ${createSidebar("/dashboard/")}
    <div class="dashboard-main">
      ${createTopbar(dashboardData.user)}
      <main class="dashboard-content">
        ${createDashboardCards(dashboardData)}
      </main>
    </div>
  </div>
`;
