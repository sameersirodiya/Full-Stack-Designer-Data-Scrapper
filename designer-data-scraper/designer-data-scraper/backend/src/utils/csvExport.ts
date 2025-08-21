export function resultsToCSV(results: any[]): string {
  if (!results.length) return '';
  const fields = Array.from(new Set(results.flatMap(r => Object.keys(r))));
  const csvRows = [
    fields.join(','),
    ...results.map(r => fields.map(f => {
      const v = r[f] === undefined || r[f] === null ? '' : String(r[f]);
      return '"' + v.replace(/"/g,'""') + '"';
    }).join(','))
  ];
  return csvRows.join('\n');
}
