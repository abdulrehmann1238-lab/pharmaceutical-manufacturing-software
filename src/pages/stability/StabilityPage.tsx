import React, { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';

export const StabilityPage: React.FC = () => {
  const { stabilityStudies } = usePharma();
  const [selectedId, setSelectedId] = useState(stabilityStudies[0]?.id ?? '');
  const study = stabilityStudies.find((s) => s.id === selectedId) ?? stabilityStudies[0];

  const chartData = study?.timePoints
    .filter((tp) => tp.assayResult !== undefined)
    .map((tp) => ({
      name: tp.label,
      assay: tp.assayResult,
      dissolution: tp.dissolutionResult,
    })) ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#23473F]">Stability Study Management</h1>
        <p className="text-xs text-[#718079] mt-0.5">
          Monitor illustrative stability schedules, storage conditions, and analytical trend data.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-3">
          {stabilityStudies.map((st) => (
            <button
              key={st.id}
              onClick={() => setSelectedId(st.id)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                st.id === study?.id
                  ? 'bg-[#EDF4EF]/60 border-[#315F55]'
                  : 'bg-white border-[#E4EAE5] hover:border-[#54796E]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-xs font-semibold text-[#315F55]">{st.id}</span>
                <StatusBadge label={st.status} />
              </div>
              <h3 className="text-sm font-semibold text-[#26342F]">{st.productName}</h3>
              <p className="text-xs text-[#718079] mt-1">{st.storageCondition}</p>
              <p className="text-[11px] text-[#54796E] mt-1">Batch: {st.batchId} • Next Pull: {st.nextTestingDate}</p>
            </button>
          ))}
        </div>

        {study && (
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#E4EAE5] p-5 space-y-5">
            <div>
              <h2 className="text-sm font-semibold text-[#26342F]">{study.id} — {study.productName}</h2>
              <p className="text-xs text-[#718079]">{study.storageCondition} • {study.containerClosure}</p>
            </div>

            {chartData.length > 0 && (
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E4EAE5" />
                    <XAxis dataKey="name" fontSize={11} stroke="#718079" />
                    <YAxis domain={[85, 105]} fontSize={11} stroke="#718079" />
                    <Tooltip />
                    <Line type="monotone" dataKey="assay" stroke="#315F55" strokeWidth={2} name="Assay (%)" />
                    <Line type="monotone" dataKey="dissolution" stroke="#54796E" strokeWidth={2} name="Dissolution (%)" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase">
                    <th className="py-2.5 px-3">Time Point</th>
                    <th className="py-2.5 px-3">Scheduled</th>
                    <th className="py-2.5 px-3">Assay</th>
                    <th className="py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4EAE5]">
                  {study.timePoints.map((tp) => (
                    <tr key={tp.label}>
                      <td className="py-2.5 px-3 font-medium text-[#26342F]">{tp.label}</td>
                      <td className="py-2.5 px-3 text-[#718079]">{tp.scheduledDate}</td>
                      <td className="py-2.5 px-3 font-mono">{tp.assayResult ? `${tp.assayResult}%` : '—'}</td>
                      <td className="py-2.5 px-3"><StatusBadge label={tp.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
