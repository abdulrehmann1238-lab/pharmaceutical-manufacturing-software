import React, { useState, useMemo } from 'react';
import { Search, Download, Info } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';

export const AuditTrailPage: React.FC = () => {
  const { auditEvents, addToast } = usePharma();
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('All');

  const filtered = useMemo(() => {
    return auditEvents.filter((ev) => {
      const q = search.toLowerCase();
      const matchSearch =
        ev.recordId.toLowerCase().includes(q) ||
        ev.action.toLowerCase().includes(q) ||
        ev.user.toLowerCase().includes(q);
      const matchMod = moduleFilter === 'All' || ev.module === moduleFilter;
      return matchSearch && matchMod;
    });
  }, [auditEvents, search, moduleFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-[#23473F]">Audit Trail</h1>
          <p className="text-xs text-[#718079] mt-0.5">
            Chronological record of manufacturing, laboratory, quality, and documentation events.
          </p>
        </div>
        <button
          onClick={() => addToast('Audit Report Exported', `Exported ${filtered.length} audit events (Simulated).`, 'info')}
          className="px-3.5 py-2 text-xs font-medium text-[#26342F] bg-white hover:bg-[#EDF4EF] border border-[#E4EAE5] rounded-lg inline-flex items-center gap-1.5 self-start"
        >
          <Download className="w-3.5 h-3.5" /> Export Audit Report
        </button>
      </div>

      <div className="p-3.5 rounded-xl bg-[#EEF3F6] border border-[#CBD8E0] text-xs text-[#48687A] flex items-center gap-2.5">
        <Info className="w-4 h-4 shrink-0" />
        <span>
          <strong>Demonstration Notice:</strong> This is a simulated, read-only audit trail for demonstration purposes and does not claim cryptographic integrity or tamper-proof regulatory compliance.
        </span>
      </div>

      <div className="bg-white p-4 rounded-xl border border-[#E4EAE5] flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#718079] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by Record ID, User, or Action..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-[#E4EAE5] rounded-lg"
          />
        </div>
        <select
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
          className="px-3 py-1.5 text-xs border border-[#E4EAE5] rounded-lg bg-white"
        >
          <option value="All">All Modules</option>
          <option value="Batch Records">Batch Records</option>
          <option value="Quality Control">Quality Control</option>
          <option value="Quality Assurance">Quality Assurance</option>
          <option value="Deviations">Deviations</option>
          <option value="Document Control">Document Control</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase">
                <th className="py-3 px-5">Timestamp</th>
                <th className="py-3 px-4">User / Role</th>
                <th className="py-3 px-4">Module</th>
                <th className="py-3 px-4">Record ID</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-5">Change / Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5]">
              {filtered.map((ev) => (
                <tr key={ev.id} className="hover:bg-[#F5F7F5]">
                  <td className="py-3 px-5 font-mono text-[11px] text-[#718079] whitespace-nowrap">{ev.timestamp}</td>
                  <td className="py-3 px-4">
                    <span className="font-medium text-[#26342F] block">{ev.user}</span>
                    <span className="text-[11px] text-[#718079]">{ev.role}</span>
                  </td>
                  <td className="py-3 px-4 text-[#718079]">{ev.module}</td>
                  <td className="py-3 px-4 font-mono font-semibold text-[#315F55]">{ev.recordId}</td>
                  <td className="py-3 px-4 font-medium text-[#26342F]">{ev.action}</td>
                  <td className="py-3 px-5 text-[#718079]">
                    <span className="text-[#26342F] block">{ev.previousValue} → {ev.newValue}</span>
                    <span className="text-[11px]">{ev.reason}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
