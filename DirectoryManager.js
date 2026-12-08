// Student & Teacher CRUD + Bulk CSV Parser
export function parseStudentCSV(csvText) {
  const rows = csvText.split(/\r?\n/).slice(1).filter(Boolean);
  return rows.map((row, idx) => {
    const [adm, name, classSec, parent, whatsapp, feeAmt, dueAmt] = row.split(',');
    const due = Number(dueAmt || 0);
    return {
      id: Date.now() + idx,
      adm: adm?.trim(),
      name: name?.trim(),
      classSec: classSec?.trim(),
      parent: parent?.trim(),
      whatsapp: whatsapp?.trim(),
      feeAmt: Number(feeAmt || 12000),
      dueAmt: due,
      feeStatus: due === 0 ? 'Paid' : 'Unpaid'
    };
  });
}
