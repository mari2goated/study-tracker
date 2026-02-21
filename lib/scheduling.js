const UNIVERSITY_DAYS = ["Monday", "Tuesday", "Wednesday", "Friday"];
const STUDY_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export { UNIVERSITY_DAYS, STUDY_DAYS };

export function getWeeklyStudyDistribution(courses) {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const courseHours = courses.map((c) => ({
    id: c._id.toString(),
    name: c.name,
    colorTag: c.colorTag,
    hours: getHoursForCredits(c.weeklyCreditHours),
  }));

  const dailyPlan = {};
  days.forEach((d) => (dailyPlan[d] = []));

  courseHours.forEach((c) => {
    let remaining = c.hours;
    let dayIdx = 0;
    while (remaining > 0) {
      const day = days[dayIdx % days.length];
      const slot = Math.min(remaining, 1.5);
      dailyPlan[day].push({ courseId: c.id, courseName: c.name, colorTag: c.colorTag, hours: slot });
      remaining -= slot;
      dayIdx++;
    }
  });

  return days.map((day) => {
    const total = dailyPlan[day].reduce((s, i) => s + i.hours, 0);
    return {
      day,
      isUniversityDay: UNIVERSITY_DAYS.includes(day),
      slots: dailyPlan[day],
      totalHours: Math.round(total * 10) / 10,
    };
  });
}

function getHoursForCredits(credits) {
  if (credits <= 3) return 3.5;
  return 5.5;
}
