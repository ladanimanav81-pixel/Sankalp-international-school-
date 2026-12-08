// Daily Attendance & Parent Notification Trigger
export function collectAbsenteeAlerts(students, language = 'hinglish') {
  return students
    .filter(s => s.attendance === 'Absent')
    .map(s => ({
      studentName: s.name,
      parentName: s.parent,
      whatsapp: s.whatsapp,
      language
    }));
}
