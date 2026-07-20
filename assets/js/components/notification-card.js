const toneMap = {
  info: "info",
  success: "success",
  warning: "warning"
};

export function createNotificationCard(notification) {
  const tone = toneMap[notification.type] || "info";

  return `
    <article class="notification-card" data-tone="${tone}">
      <div class="notification-card__dot" aria-hidden="true"></div>
      <div class="notification-card__content">
        <h3>${notification.title}</h3>
        <p class="muted">${notification.message}</p>
        <time class="notification-card__time">${notification.time}</time>
      </div>
    </article>
  `;
}
