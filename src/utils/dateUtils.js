export function formatDate(date) {
  return new Date(date).toLocaleDateString('ru-RU');
}

export function isOverdue(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(date) < today;
}

export function isThisWeek(date) {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 вс, 1 пн...
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
  startOfWeek.setHours(0, 0, 0, 0);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);
  const target = new Date(date);
  return target >= startOfWeek && target <= endOfWeek;
}