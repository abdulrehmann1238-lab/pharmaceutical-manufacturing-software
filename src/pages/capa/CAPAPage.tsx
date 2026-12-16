import React, { useState } from 'react';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import type { CAPARecord } from '../../types';

const CAPA_STAGES: CAPARecord['status'][] = [
  'Open',
  'Investigation',
  'Action Planning',
  'Implementation',
  'Effectiveness Verification',
  'QA Approval',
  'Closed',
];

export const CAPAPage: React.FC = () => {
  const { capas, updateCAPAStatus } = usePharma();
  const [selected, setSelected] = useState<CAPARecord | null>(null);
  const [comment, setComment] = useState('');

  const advance = (c: CAPARecord) => {
    const idx = CAPA_STAGES.indexOf(c.status);
    if (idx < CAPA_STAGES.length - 1) {
      const next = CAPA_STAGES[idx + 1];
      updateCAPAStatus(c.id, next, comment || `Moved to ${next}`);
      setSelected({ ...c, status: next });
      setComment('');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#23473F]">CAPA & Investigations</h1>
        <p className="text-xs text-[#718079] mt-0.5">
          Corrective and Preventive Actions linked to deviations, root cause analysis, and effectiveness checks.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase">
                <th className="py-3 px-5">CAPA ID</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Source Deviation</th>
                <th className="py-3 px-4">Owner</th>
                <th className="py-3 px-4">Target Date</th>
                <th className="py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5]">
              {capas.map((c) => (
                <tr key={c.id} onClick={() => setSelected(c)} className="hover:bg-[#F5F7F5] cursor-pointer">
                  <td className="py-3.5 px-5 font-mono font-semibold text-[#315F55]">{c.id}</td>
                  <td className="py-3.5 px-4 font-medium text-[#26342F]">{c.title}</td>
                  <td className="py-3.5 px-4 font-mono text-[#718079]">{c.sourceDeviationId}</td>
                  <td className="py-3.5 px-4 text-[#26342F]">{c.owner}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{c.targetDate}</td>
                  <td className="py-3.5 px-5"><StatusBadge label={c.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={`${selected?.id ?? ''} — ${selected?.title ?? ''}`}
        subtitle={`Source: ${selected?.sourceDeviationId ?? ''} • Owner: ${selected?.owner ?? ''}`}
        size="lg"
      >
        {selected && (
          <div className="space-y-4 text-xs">
            <div className="flex flex-wrap gap-1.5">
              {CAPA_STAGES.map((st) => (
                <span
                  key={st}
                  className={`px-2 py-1 rounded text-[11px] font-medium border ${
                    selected.status === st
                      ? 'bg-[#315F55] text-white border-[#315F55]'
                      : 'bg-[#F5F7F5] text-[#718079] border-[#E4EAE5]'
                  }`}
                >
                  {st}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-3 bg-[#F5F7F5] p-3.5 rounded-lg border border-[#E4EAE5]">
              <div><strong className="text-[#26342F]">Root Cause:</strong> <span className="text-[#718079]">{selected.rootCause}</span></div>
              <div><strong className="text-[#26342F]">Corrective Action:</strong> <span className="text-[#718079]">{selected.correctiveAction}</span></div>
              <div><strong className="text-[#26342F]">Preventive Action:</strong> <span className="text-[#718079]">{selected.preventiveAction}</span></div>
            </div>
            {selected.status !== 'Closed' && (
              <div className="pt-2 space-y-2">
                <input
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Add implementation or verification comment..."
                  className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg"
                />
                <button
                  onClick={() => advance(selected)}
                  className="px-4 py-2 bg-[#315F55] text-white rounded-lg font-medium"
                >
                  Advance CAPA Stage
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
