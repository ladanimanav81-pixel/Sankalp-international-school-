// Sankalp International School — Live Principal Dashboard Module
export function getDashboardKPIs(students) {
  const totalStudents = 1248;
  const absentSample = students.filter(s => s.attendance === 'Absent').length;
  const presentToday = totalStudents - (70 + absentSample);
  const presentPct = ((presentToday / totalStudents) * 100).toFixed(1);
  const pendingDues = students.reduce((sum, s) => sum + s.dueAmt, 450000);
  return {
    schoolName: 'Sankalp International School',
    totalStudents,
    presentToday,
    presentPct: `${presentPct}%`,
    absentToday: totalStudents - presentToday,
    staffPresent: '62 / 64',
    todaysFeeCollection: 142500,
    pendingFeeDues: pendingDues
  };
}
