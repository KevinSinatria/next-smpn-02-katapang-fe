export function getAcademicYear(date: Date = new Date()) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const tahunAwal = month >= 7 ? year : year - 1;
  const tahunAkhir = tahunAwal + 1;
  return { tahunAwal, tahunAkhir };
}
