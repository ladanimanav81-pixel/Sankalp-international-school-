// Unpaid Student Filtering & Fee Tracker
export function filterDefaulters(students, { classSec = 'ALL', period = 'ALL', minDue = 0, minOverdueDays = 0 }) {
  return students.filter(s => {
    if (s.dueAmt <= 0) return false;
    if (classSec !== 'ALL' && s.classSec !== classSec) return false;
    if (period !== 'ALL' && s.period !== period) return false;
    if (s.dueAmt < minDue) return false;
    if (s.overdueDays < minOverdueDays) return false;
    return true;
  });
}
