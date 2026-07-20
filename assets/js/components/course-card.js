export function createCourseCard(course) {
  return `
    <article class="course-card">
      <div class="course-card__header">
        <h3>${course.title}</h3>
        <span class="pill">${course.status}</span>
      </div>
      <p class="muted">${course.instructor}</p>
      <div class="course-card__progress">
        <div class="course-card__progress-bar" style="width: ${course.progress}%"></div>
      </div>
      <div class="course-card__meta">
        <span>${course.progress}% complete</span>
        <span class="muted">${course.lessonsCompleted}/${course.totalLessons} lessons</span>
      </div>
      <button class="button button--ghost course-card__action" type="button">Continue</button>
    </article>
  `;
}
