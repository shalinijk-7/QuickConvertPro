const rows = [
  { name: 'Quarterly-report.pdf', type: 'PDF → Word', status: 'Completed', time: '2 mins ago' },
  { name: 'Invoice-2024.png', type: 'Image → PDF', status: 'Processing', time: '10 mins ago' },
  { name: 'Financials.xlsx', type: 'Spreadsheet', status: 'Completed', time: '1 hour ago' },
  { name: 'Briefing-notes.docx', type: 'Word → PDF', status: 'Completed', time: '3 hours ago' },
];

export default function HistoryTable() {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 shadow-2xl shadow-slate-950/30">
      <div className="border-b border-white/10 px-5 py-4">
        <h3 className="text-lg font-semibold text-white">Recent conversions</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-white/5 text-slate-400">
            <tr>
              <th className="px-5 py-3 font-medium">File</th>
              <th className="px-5 py-3 font-medium">Type</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Time</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name} className="border-t border-white/10 text-slate-300 transition hover:bg-white/5">
                <td className="px-5 py-3">{row.name}</td>
                <td className="px-5 py-3">{row.type}</td>
                <td className="px-5 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${row.status === 'Completed' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'}`}>
                    {row.status}
                  </span>
                </td>
                <td className="px-5 py-3">{row.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
