import React, { useState } from 'react';
import { Plus, CheckCircle2 } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';

export const MaterialsPage: React.FC = () => {
  const { materials, receiveMaterial, releaseMaterial } = usePharma();
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<'Raw Material' | 'Excipient' | 'Packaging Material'>('Raw Material');
  const [supplier, setSupplier] = useState('');
  const [lotNumber, setLotNumber] = useState('');
  const [quantity, setQuantity] = useState('100');
  const [unit, setUnit] = useState('kg');
  const [location, setLocation] = useState('WH-Q1-02 (Quarantine)');

  const handleReceive = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !supplier.trim() || !lotNumber.trim()) return;
    receiveMaterial({
      name,
      category,
      supplier,
      lotNumber,
      quantity: Number(quantity) || 100,
      unit,
      reorderLevel: 50,
      receiptDate: '2026-12-17',
      expiryDate: '2028-12-17',
      location,
      coaRef: `COA-2026-${Math.floor(990 + Math.random() * 90)}`,
    });
    setModalOpen(false);
    setName('');
    setSupplier('');
    setLotNumber('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-[#23473F]">Material & Warehouse Management</h1>
          <p className="text-xs text-[#718079] mt-0.5">
            Raw material inventory, lot traceability, quarantine control, and quality release.
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg inline-flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" /> Receive Material
        </button>
      </div>

      {/* Inventory KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Material Lots', val: materials.length },
          { label: 'Released Inventory', val: materials.filter((m) => m.status === 'Released').length },
          { label: 'Quarantined Lots', val: materials.filter((m) => m.status === 'Quarantine').length },
          { label: 'Low Stock Alerts', val: materials.filter((m) => m.quantity <= m.reorderLevel).length },
        ].map((s) => (
          <div key={s.label} className="bg-white p-4 rounded-xl border border-[#E4EAE5]">
            <span className="text-xs text-[#718079] block">{s.label}</span>
            <span className="text-2xl font-semibold text-[#26342F]">{s.val}</span>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase">
                <th className="py-3 px-5">Material ID</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Supplier</th>
                <th className="py-3 px-4">Lot Number</th>
                <th className="py-3 px-4">Quantity</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5]">
              {materials.map((m) => (
                <tr key={m.id} className="hover:bg-[#F5F7F5]">
                  <td className="py-3.5 px-5 font-mono font-semibold text-[#315F55]">{m.id}</td>
                  <td className="py-3.5 px-4 font-medium text-[#26342F]">{m.name}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{m.supplier}</td>
                  <td className="py-3.5 px-4 font-mono text-[#26342F]">{m.lotNumber}</td>
                  <td className="py-3.5 px-4 text-[#26342F]">{m.quantity} {m.unit}</td>
                  <td className="py-3.5 px-4"><StatusBadge label={m.status} /></td>
                  <td className="py-3.5 px-5">
                    {m.status === 'Quarantine' ? (
                      <button
                        onClick={() => releaseMaterial(m.id)}
                        className="px-2.5 py-1 text-[11px] font-medium text-[#315F55] bg-[#EDF4EF] hover:bg-[#DDE9E2] rounded inline-flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3 h-3" /> Release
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

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Receive Material into Quarantine"
        subtitle="New materials enter Quarantine status until QC sampling and COA verification."
      >
        <form onSubmit={handleReceive} className="space-y-3 text-xs">
          <div>
            <label className="block font-medium text-[#26342F] mb-1">Material Name *</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" placeholder="e.g., Lactose Monohydrate" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-[#26342F] mb-1">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value as any)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg bg-white">
                <option>Raw Material</option>
                <option>Excipient</option>
                <option>Packaging Material</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-[#26342F] mb-1">Supplier *</label>
              <input required value={supplier} onChange={(e) => setSupplier(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" placeholder="Supplier name" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-medium text-[#26342F] mb-1">Lot Number *</label>
              <input required value={lotNumber} onChange={(e) => setLotNumber(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" placeholder="LOT-2612" />
            </div>
            <div>
              <label className="block font-medium text-[#26342F] mb-1">Quantity</label>
              <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" />
            </div>
            <div>
              <label className="block font-medium text-[#26342F] mb-1">Unit</label>
              <input value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" />
            </div>
          </div>
          <div>
            <label className="block font-medium text-[#26342F] mb-1">Storage Location</label>
            <input value={location} onChange={(e) => setLocation(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" />
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border border-[#E4EAE5] rounded-lg text-[#718079]">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-[#315F55] text-white rounded-lg font-medium">Confirm Receipt</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
