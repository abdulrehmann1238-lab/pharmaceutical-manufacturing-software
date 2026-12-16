import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Download } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';

export const BatchRecordsPage: React.FC = () => {
  const { batches, addToast } = usePharma();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    return batches.filter((b) => {
      const matchSearch =
        b.id.toLowerCase().includes(search.toLowerCase()) ||
        b.productName.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'All' || b.qaStatus === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [batches, search, statusFilter]);

  const handleExportCSV = () => {
    addToast('CSV Export Simulated', `Exported ${filtered.length} batch records to PharmaCore_Batches.csv`, 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-[#23473F]">Batch Production Records</h1>
          <p className="text-xs text-[#718079] mt-0.5">
            Electronic Batch Manufacturing Records (eBMR), in-process controls, and QA release status.
          </p>
        </div>
        <button
          onClick={handleExportCSV}
          className="px-3.5 py-2 text-xs font-medium text-[#26342F] bg-white hover:bg-[#EDF4EF] border border-[#E4EAE5] rounded-lg inline-flex items-center gap-1.5 self-start"
        >
          <Download className="w-3.5 h-3.5" /> Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-[#E4EAE5] flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#718079] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Batch ID or Product..."
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-[#E4EAE5] rounded-lg focus:outline-none focus:border-[#315F55]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-1.5 text-xs border border-[#E4EAE5] rounded-lg bg-white"
        >
          <option value="All">All QA Statuses</option>
          <option value="In Progress">In Progress</option>
          <option value="In Review">In Review</option>
          <option value="Pending Approval">Pending Approval</option>
          <option value="Approved">Approved</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase tracking-wider">
                <th className="py-3 px-5">Batch ID</th>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">Batch Size</th>
                <th className="py-3 px-4">Mfg Date</th>
                <th className="py-3 px-4">Current Stage</th>
                <th className="py-3 px-4">Progress</th>
                <th className="py-3 px-5">QA Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5] text-xs">
              {filtered.map((b) => (
                <tr
                  key={b.id}
                  onClick={() => navigate(`/app/batches/${b.id}`)}
                  className="hover:bg-[#F5F7F5] cursor-pointer transition-colors"
                >
                  <td className="py-3.5 px-5 font-mono font-semibold text-[#315F55]">{b.id}</td>
                  <td className="py-3.5 px-4 font-medium text-[#26342F]">{b.productName}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{b.batchSize}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{b.mfgDate}</td>
                  <td className="py-3.5 px-4 text-[#26342F]">{b.currentStage}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[#EDF4EF] rounded-full overflow-hidden">
                        <div className="h-full bg-[#315F55]" style={{ width: `${b.progress}%` }} />
                      </div>
                      <span className="text-[11px] font-medium">{b.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-5">
                    <StatusBadge label={b.qaStatus} />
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
