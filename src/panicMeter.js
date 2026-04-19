// Calculates the Panic Score: Weight / DaysRemaining
// Uses Math.max(1, days) so we never divide by zero or a negative
export function calculatePanicScore(weight, dueDate) {
  if (!dueDate || weight === null || weight === undefined) return 0;

  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const due = new Date(dueDate + 'T00:00:00');
  due.setHours(0, 0, 0, 0);

  let daysRemaining = Math.ceil((due - now) / (1000 * 60 * 60 * 24));
  daysRemaining = Math.max(1, daysRemaining);

  const safeWeight = parseFloat(weight) || 0;
  const score = safeWeight / daysRemaining;

  return Math.round(score * 100) / 100;
}

export function getUrgencyLevel(score) {
  if (score >= 5) return 'high';
  if (score >= 1) return 'medium';
  return 'low';
}

export function getUrgencyLabel(level) {
  switch (level) {
    case 'high': return 'High Priority';
    case 'medium': return 'Medium';
    case 'low': return 'Low';
    default: return 'Low';
  }
}

// Client-side sorting using .sort() instead of database queries
export function sortTasksByPanic(tasks) {
  return [...tasks].sort((a, b) => {
    const scoreA = calculatePanicScore(a.weight, a.dueDate);
    const scoreB = calculatePanicScore(b.weight, b.dueDate);
    return scoreB - scoreA;
  });
}