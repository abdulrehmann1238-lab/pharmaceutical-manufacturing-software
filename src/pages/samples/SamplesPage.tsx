import React, { useState } from 'react';
import { Plus, UserCheck } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';

export const SamplesPage: React.FC = () => {
  const { samples, batches, createSample, assignSampleAnalyst } = usePharma();
  const [modalOpen, setModalOpen] = useState(false);

  const [batchId, setBatchId] = useState(batches[0]?.id ?? 'BTH-2026-1042');
  const [sampleType, setSampleType] = useState<'Raw Material' | 'In-Process' | 'Finished Product' | 'Stability' | 'Packaging Material'>('In-Process');
  const [quantity, setQuantity] = useState('60 Tablets');
  const [storageLocation, setStorageLocation] = useState('QC-CAB-04 (20–25°C)');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const batch = batches.find((b) => b.id === batchId);
    createSample({
      productId: batch?.productId ?? 'PRD-001',
      productName: batch?.productName ?? 'Paracetamol 500mg Tablets',
      batchId,
      sampleType,
      collectionDate: '2026-12-17',
      receivedDate: '2026-12-17',
      storageLocation,
      storageConditions: 'Ambient Controlled',
      quantity,
      assignedAnalyst: 'Unassigned',
      status: 'Awaiting Testing',
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-[#23473F]">Sample Management</h1>
          <p className="text-xs text-[#718079] mt-0.5">
            Track laboratory sample receipt, chain of custody, storage conditions, and analyst assignment.
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg inline-flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" /> Receive Sample
        </button>
      </div>

      <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase">
                <th className="py-3 px-5">Sample ID</th>
                <th className="py-3 px-4">Product / Batch</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Storage</th>
                <th className="py-3 px-4">Analyst</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5]">
              {samples.map((s) => (
                <tr key={s.id} className="hover:bg-[#F5F7F5]">
                  <td className="py-3.5 px-5 font-mono font-semibold text-[#315F55]">{s.id}</td>
                  <td className="py-3.5 px-4">
                    <span className="font-medium text-[#26342F] block">{s.productName}</span>
                    <span className="font-mono text-[11px] text-[#718079]">{s.batchId}</span>
                  </td>
                  <td className="py-3.5 px-4 text-[#26342F]">{s.sampleType}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{s.storageLocation}</td>
                  <td className="py-3.5 px-4 text-[#26342F]">{s.assignedAnalyst}</td>
                  <td className="py-3.5 px-4"><StatusBadge label={s.status} /></td>
                  <td className="py-3.5 px-5">
                    {s.assignedAnalyst === 'Unassigned' || s.status === 'Awaiting Testing' ? (
                      <button
                        onClick={() => assignSampleAnalyst(s.id, 'Dr. Marcus Chen')}
                        className="px-2.5 py-1 text-[11px] font-medium text-[#315F55] bg-[#EDF4EF] hover:bg-[#DDE9E2] rounded inline-flex items-center gap-1"
                      >
                        <UserCheck className="w-3 h-3" /> Assign Analyst
                      </button>
                    ) : (
                      <span className="text-[#718079]">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Receive Laboratory Sample">
        <form onSubmit={handleCreate} className="space-y-3 text-xs">
          <div>
            <label className="block font-medium text-[#26342F] mb-1">Source Batch</label>
            <select value={batchId} onChange={(e) => setBatchId(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg bg-white">
              {batches.map((b) => <option key={b.id} value={b.id}>{b.id} — {b.productName}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-[#26342F] mb-1">Sample Type</label>
              <select value={sampleType} onChange={(e) => setSampleType(e.target.value as any)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg bg-white">
                <option>In-Process</option>
                <option>Finished Product</option>
                <option>Raw Material</option>
                <option>Stability</option>
                <option>Packaging Material</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-[#26342F] mb-1">Quantity</label>
              <input value={quantity} onChange={(e) => setQuantity(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" />
            </div>
          </div>
          <div>
            <label className="block font-medium text-[#26342F] mb-1">Storage Location</label>
            <input value={storageLocation} onChange={(e) => setStorageLocation(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" />
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border border-[#E4EAE5] rounded-lg text-[#718079]">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-[#315F55] text-white rounded-lg font-medium">Log Sample</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
