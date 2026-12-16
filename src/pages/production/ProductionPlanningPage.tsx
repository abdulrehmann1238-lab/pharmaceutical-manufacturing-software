import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Calendar, List, ArrowRight, CheckCircle2 } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';

export const ProductionPlanningPage: React.FC = () => {
  const { productionOrders, products, materials, createProductionOrder, currentUser } = usePharma();
  const navigate = useNavigate();

  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [modalOpen, setModalOpen] = useState(false);
  const [step, setStep] = useState(1);

  const [selectedProductId, setSelectedProductId] = useState(products[0].id);
  const [batchSize, setBatchSize] = useState('500,000 Tablets');
  const [line, setLine] = useState('OSD Line A');
  const [plannedDate, setPlannedDate] = useState('2026-12-20');
  const [priority, setPriority] = useState<'High' | 'Normal' | 'Low'>('Normal');

  const selectedProduct = products.find((p) => p.id === selectedProductId) ?? products[0];

  const handleConfirm = () => {
    createProductionOrder({
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      formulaVersion: selectedProduct.formulaVersion,
      batchSize,
      plannedStartDate: plannedDate,
      line,
      manager: currentUser.name,
      priority,
      equipmentIds: ['MIX-006'],
    });
    setModalOpen(false);
    setStep(1);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-[#23473F]">Production Planning</h1>
          <p className="text-xs text-[#718079] mt-0.5">
            Schedule manufacturing orders, allocate materials, and assign production lines.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="inline-flex rounded-lg bg-white p-0.5 border border-[#E4EAE5]">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md inline-flex items-center gap-1.5 ${
                viewMode === 'list' ? 'bg-[#EDF4EF] text-[#23473F]' : 'text-[#718079]'
              }`}
            >
              <List className="w-3.5 h-3.5" /> List
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md inline-flex items-center gap-1.5 ${
                viewMode === 'calendar' ? 'bg-[#EDF4EF] text-[#23473F]' : 'text-[#718079]'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" /> Schedule
            </button>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg inline-flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" /> Create Production Order
          </button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase tracking-wider">
                  <th className="py-3 px-5">Order ID</th>
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4">Batch Size</th>
                  <th className="py-3 px-4">Line</th>
                  <th className="py-3 px-4">Planned Start</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-5">Batch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4EAE5] text-xs">
                {productionOrders.map((po) => (
                  <tr key={po.id} className="hover:bg-[#F5F7F5] transition-colors">
                    <td className="py-3.5 px-5 font-mono font-semibold text-[#315F55]">{po.id}</td>
                    <td className="py-3.5 px-4 font-medium text-[#26342F]">
                      {po.productName}
                      <span className="ml-1.5 text-[11px] text-[#718079]">({po.formulaVersion})</span>
                    </td>
                    <td className="py-3.5 px-4 text-[#718079]">{po.batchSize}</td>
                    <td className="py-3.5 px-4 text-[#26342F]">{po.line}</td>
                    <td className="py-3.5 px-4 text-[#718079]">{po.plannedStartDate}</td>
                    <td className="py-3.5 px-4">
                      <StatusBadge label={po.priority} />
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge label={po.status} />
                    </td>
                    <td className="py-3.5 px-5">
                      {po.batchId ? (
                        <button
                          onClick={() => navigate(`/app/batches/${po.batchId}`)}
                          className="font-mono text-[#315F55] hover:underline inline-flex items-center gap-1"
                        >
                          {po.batchId} <ArrowRight className="w-3 h-3" />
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
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['OSD Line A', 'OSD Line B', 'Beta-Lactam Line 1'].map((lineName) => (
            <div key={lineName} className="bg-white rounded-xl border border-[#E4EAE5] p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[#E4EAE5] pb-2.5">
                <h3 className="text-sm font-semibold text-[#26342F]">{lineName}</h3>
                <span className="text-[11px] text-[#718079]">Active Suite</span>
              </div>
              {productionOrders
                .filter((o) => o.line === lineName)
                .map((o) => (
                  <div key={o.id} className="p-3 rounded-lg bg-[#F5F7F5] border border-[#E4EAE5] space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-semibold text-[#315F55]">{o.id}</span>
                      <StatusBadge label={o.status} />
                    </div>
                    <p className="text-xs font-medium text-[#26342F]">{o.productName}</p>
                    <p className="text-[11px] text-[#718079]">Start: {o.plannedStartDate} • {o.batchSize}</p>
                  </div>
                ))}
            </div>
          ))}
        </div>
      )}

      {/* Multi-Step Create Production Order Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create Production Order"
        subtitle={`Step ${step} of 4 — ${
          step === 1
            ? 'Product Selection'
            : step === 2
            ? 'Material Allocation'
            : step === 3
            ? 'Production Planning'
            : 'Review & Confirm'
        }`}
        size="lg"
        footer={
          <>
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 text-xs font-medium text-[#718079] bg-white border border-[#E4EAE5] rounded-lg"
              >
                Back
              </button>
            )}
            {step < 4 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg"
              >
                Continue
              </button>
            ) : (
              <button
                onClick={handleConfirm}
                className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg inline-flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Confirm Production Order
              </button>
            )}
          </>
        }
      >
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#26342F] mb-1.5">Select Product</label>
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#E4EAE5] rounded-lg bg-white"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.formulaVersion})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#26342F] mb-1.5">Batch Size</label>
              <input
                type="text"
                value={batchSize}
                onChange={(e) => setBatchSize(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#E4EAE5] rounded-lg"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <p className="text-xs text-[#718079]">
              Required raw materials for <strong>{selectedProduct.name}</strong> ({selectedProduct.formulaVersion}):
            </p>
            <div className="border border-[#E4EAE5] rounded-lg divide-y divide-[#E4EAE5]">
              {selectedProduct.composition.map((comp) => {
                const inv = materials.find((m) => m.id === comp.materialId);
                return (
                  <div key={comp.materialId} className="p-3 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-medium text-[#26342F]">{comp.name}</span>
                      <span className="block text-[#718079]">{comp.role}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-semibold text-[#315F55] block">Req: {comp.qtyPerBatch}</span>
                      <span className="text-[#718079]">
                        Avail: {inv ? `${inv.quantity} ${inv.unit} (${inv.status})` : 'In Stock'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#26342F] mb-1.5">Manufacturing Line</label>
              <select
                value={line}
                onChange={(e) => setLine(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#E4EAE5] rounded-lg bg-white"
              >
                <option>OSD Line A</option>
                <option>OSD Line B</option>
                <option>Beta-Lactam Line 1</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#26342F] mb-1.5">Planned Start Date</label>
              <input
                type="date"
                value={plannedDate}
                onChange={(e) => setPlannedDate(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#E4EAE5] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#26342F] mb-1.5">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'High' | 'Normal' | 'Low')}
                className="w-full px-3 py-2 text-sm border border-[#E4EAE5] rounded-lg bg-white"
              >
                <option value="High">High</option>
                <option value="Normal">Normal</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#26342F] mb-1.5">Production Manager</label>
              <input
                type="text"
                readOnly
                value={currentUser.name}
                className="w-full px-3 py-2 text-sm border border-[#E4EAE5] rounded-lg bg-[#F5F7F5] text-[#718079]"
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="bg-[#F5F7F5] p-4 rounded-xl border border-[#E4EAE5] space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-[#718079]">Product:</span>
              <span className="font-semibold text-[#26342F]">{selectedProduct.name} ({selectedProduct.formulaVersion})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#718079]">Batch Size:</span>
              <span className="font-medium text-[#26342F]">{batchSize}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#718079]">Manufacturing Line:</span>
              <span className="font-medium text-[#26342F]">{line}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#718079]">Planned Start:</span>
              <span className="font-medium text-[#26342F]">{plannedDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#718079]">Priority:</span>
              <StatusBadge label={priority} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
