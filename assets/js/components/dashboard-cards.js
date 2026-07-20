import { createCourseCard } from "./course-card.js";
import { createNotificationCard } from "./notification-card.js";
import { createProgressCard } from "./progress-card.js";

export function createWelcomeCard(user) {
  return `
    <article class="dashboard-card welcome-card">
      <div>
        <span class="auth-panel__eyebrow">Dashboard Home</span>
        <h1>Welcome back, ${user.name.split(" ")[0]}!</h1>
        <p class="muted">
          You are on track this week. Keep going with your current courses and stay ahead of upcoming assignments.
        </p>
      </div>
      <div class="welcome-card__actions">
        <button class="button" type="button">Resume Learning</button>
        <button class="button button--ghost" type="button">View Schedule</button>
      </div>
    </article>
  `;
}

export function createAssignmentsSection(assignments) {
  return `
    <section class="dashboard-card dashboard-section">
      <div class="dashboard-card__header">
        <h2>Upcoming Assignments</h2>
        <a class="muted" href="#">View all</a>
      </div>
      <ul class="assignment-list">
        ${assignments
          .map(
            (assignment) => `
              <li class="assignment-item" data-priority="${assignment.priority}">
                <div>
                  <strong>${assignment.title}</strong>
                  <p class="muted">${assignment.course}</p>
                </div>
                <div class="assignment-item__meta">
                  <span class="pill">${assignment.priority}</span>
                  <time>${assignment.dueDate}</time>
                </div>
              </li>
            `
          )
          .join("")}
      </ul>
    </section>
  `;
}

export function createCoursesSection(courses) {
  return `
    <section class="dashboard-card dashboard-section">
      <div class="dashboard-card__header">
        <h2>Current Courses</h2>
        <a class="muted" href="#">Browse all</a>
      </div>
      <div class="course-grid">
        ${courses.map((course) => createCourseCard(course)).join("")}
      </div>
    </section>
  `;
}

export function createNotificationsSection(notifications) {
  return `
    <section class="dashboard-card dashboard-section">
      <div class="dashboard-card__header">
        <h2>Recent Notifications</h2>
        <a class="muted" href="#">Mark all read</a>
      </div>
      <div class="notification-list">
        ${notifications.map((notification) => createNotificationCard(notification)).join("")}
      </div>
    </section>
  `;
}

export function createDashboardCards(data) {
  return `
    ${createWelcomeCard(data.user)}
    <div class="dashboard-grid">
      ${createProgressCard(data.overallProgress)}
      ${createCoursesSection(data.courses)}
      ${createAssignmentsSection(data.assignments)}
      ${createNotificationsSection(data.notifications)}
    </div>
  `;
}
