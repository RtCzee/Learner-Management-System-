export function createProgressCard(progress) {
  return `
    <article class="dashboard-card progress-card">
      <div class="dashboard-card__header">
        <h2>Overall Progress</h2>
        <span class="pill">${progress.streakDays}-day streak</span>
      </div>

      <div class="progress-card__ring" style="--progress: ${progress.percentage}">
        <div class="progress-card__ring-inner">
          <strong>${progress.percentage}%</strong>
          <span class="muted">Complete</span>
        </div>
      </div>

      <div class="progress-card__stats">
        <div>
          <strong>${progress.completedCourses}/${progress.totalCourses}</strong>
          <span class="muted">Courses completed</span>
        </div>
        <div>
          <strong>${progress.hoursLearned}h</strong>
          <span class="muted">Hours learned</span>
        </div>
      </div>
    </article>
  `;
}
