(function (root) {
  'use strict';

  function dateKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  function summarize(hours, tasks, now = new Date()) {
    const dates = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (6 - index));
      return { date, key: dateKey(date), minutes: 0 };
    });
    const recentTotals = new Map(dates.map(day => [day.key, day]));
    const sessions = Array.isArray(hours) ? hours : [];

    sessions.forEach(session => {
      const day = recentTotals.get(session.date);
      if (day) day.minutes += Math.max(0, Number(session.minutes) || 0);
    });

    const studyDates = new Set(sessions.map(session => session.date));
    let streak = 0;
    const streakDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (!studyDates.has(dateKey(streakDate))) streakDate.setDate(streakDate.getDate() - 1);
    while (studyDates.has(dateKey(streakDate))) {
      streak++;
      streakDate.setDate(streakDate.getDate() - 1);
    }

    const taskList = Array.isArray(tasks) ? tasks : [];
    return {
      days: dates,
      weeklyMinutes: dates.reduce((total, day) => total + day.minutes, 0),
      streak,
      completedTasks: taskList.filter(task => task.done).length,
      totalTasks: taskList.length,
    };
  }

  const api = { dateKey, summarize };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.DashboardUtils = api;
})(globalThis);
