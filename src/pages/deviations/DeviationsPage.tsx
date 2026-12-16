import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import type { DeviationRecord } from '../../types';

const DEV_STAGES: DeviationRecord['status'][] = [
  'Deviation Reported',
  'Initial Assessment',
  'Investigation Assigned',
  'Root Cause Analysis',
  'CAPA Initiated',
  'QA Review',
  'Closed',
];

export const DeviationsPage: React.FC = () => {
  const { deviations, batches, createDeviation, updateDeviationStatus, currentUser } = usePharma();
  const [createOpen, setCreateOpen] = useState(false);
  const [selected, setSelected] = useState<DeviationRecord | null>(null);
  const [noteInput, setNoteInput] = useState('');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<DeviationRecord['category']>('Manufacturing');
  const [severity, setSeverity] = useState<DeviationRecord['severity']>('Minor');
  const [relatedBatch, setRelatedBatch] = useState(batches[0]?.id ?? 'BTH-2026-1042');
  const [immediateAction, setImmediateAction] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createDeviation({
      title,
      description,
      category,
      severity,
      detectionDate: '2026-12-17',
      relatedBatch,
      immediateAction: immediateAction || 'Immediate containment applied.',
      reportedBy: currentUser.name,
      assignedInvestigator: 'Sarah Jenkins',
      dueDate: '2026-12-24',
    });
    setCreateOpen(false);
    setTitle('');
    setDescription('');
    setImmediateAction('');
  };

  const advanceStage = (dev: DeviationRecord) => {
    const idx = DEV_STAGES.indexOf(dev.status);
    if (idx < DEV_STAGES.length - 1) {
      const next = DEV_STAGES[idx + 1];
      updateDeviationStatus(dev.id, next, noteInput || `Advanced to ${next}`);
      setSelected({ ...dev, status: next });
      setNoteInput('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-[#23473F]">Deviations & Non-Conformance</h1>
          <p className="text-xs text-[#718079] mt-0.5">
            Log manufacturing or laboratory deviations, assign investigators, and track root cause closure.
          </p>
        </div>
        <button
          onClick={() => setCreateOpen(true)}
          className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg inline-flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" /> Log Deviation
        </button>
      </div>

      <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase">
                <th className="py-3 px-5">Deviation ID</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Severity</th>
                <th className="py-3 px-4">Batch</th>
                <th className="py-3 px-4">Investigator</th>
                <th className="py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5]">
              {deviations.map((d) => (
                <tr key={d.id} onClick={() => setSelected(d)} className="hover:bg-[#F5F7F5] cursor-pointer">
                  <td className="py-3.5 px-5 font-mono font-semibold text-[#315F55]">{d.id}</td>
                  <td className="py-3.5 px-4 font-medium text-[#26342F]">{d.title}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{d.category}</td>
                  <td className="py-3.5 px-4"><StatusBadge label={d.severity} /></td>
                  <td className="py-3.5 px-4 font-mono text-[#26342F]">{d.relatedBatch || '—'}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{d.assignedInvestigator}</td>
                  <td className="py-3.5 px-5"><StatusBadge label={d.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Log New Deviation">
        <form onSubmit={handleCreate} className="space-y-3 text-xs">
          <div>
            <label className="block font-medium text-[#26342F] mb-1">Deviation Title *</label>
            <input required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" placeholder="Brief summary of event" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-[#26342F] mb-1">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value as any)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg bg-white">
                <option>Manufacturing</option>
                <option>Laboratory</option>
                <option>Equipment</option>
                <option>Material</option>
                <option>Documentation</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-[#26342F] mb-1">Severity</label>
              <select value={severity} onChange={(e) => setSeverity(e.target.value as any)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg bg-white">
                <option>Minor</option>
                <option>Major</option>
                <option>Critical</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block font-medium text-[#26342F] mb-1">Related Batch</label>
            <select value={relatedBatch} onChange={(e) => setRelatedBatch(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg bg-white">
              {batches.map((b) => <option key={b.id} value={b.id}>{b.id} — {b.productName}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-medium text-[#26342F] mb-1">Description</label>
            <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" />
          </div>
          <div>
            <label className="block font-medium text-[#26342F] mb-1">Immediate Containment Action</label>
            <input value={immediateAction} onChange={(e) => setImmediateAction(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" />
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 border border-[#E4EAE5] rounded-lg text-[#718079]">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-[#315F55] text-white rounded-lg font-medium">Submit Deviation</button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={`${selected?.id ?? ''} — ${selected?.title ?? ''}`}
        subtitle={`Severity: ${selected?.severity ?? ''} • Batch: ${selected?.relatedBatch ?? 'N/A'}`}
        size="lg"
      >
        {selected && (
          <div className="space-y-4 text-xs">
            <div className="flex flex-wrap gap-1.5">
              {DEV_STAGES.map((st) => (
                <span
                  key={st}
                  className={`px-2.5 py-1 rounded text-[11px] font-medium border ${
                    selected.status === st
                      ? 'bg-[#315F55] text-white border-[#315F55]'
                      : 'bg-[#F5F7F5] text-[#718079] border-[#E4EAE5]'
                  }`}
                >
                  {st}
                </span>
              ))}
            </div>
            <p className="text-[#26342F] bg-[#F5F7F5] p-3 rounded-lg border border-[#E4EAE5]">{selected.description}</p>
            <div>
              <span className="font-semibold text-[#26342F] block mb-1">Immediate Containment</span>
              <p className="text-[#718079]">{selected.immediateAction}</p>
            </div>
            {selected.status !== 'Closed' && (
              <div className="pt-3 border-t border-[#E4EAE5] space-y-2">
                <input
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Add investigation note..."
                  className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg"
                />
                <button
                  onClick={() => advanceStage(selected)}
                  className="px-4 py-2 bg-[#315F55] text-white rounded-lg font-medium"
                >
                  Advance Workflow Stage
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
