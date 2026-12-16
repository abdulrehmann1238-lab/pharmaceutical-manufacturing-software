import React, { useState } from 'react';
import { PackageCheck, Layers } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import type { Product } from '../../types';

export const ProductsPage: React.FC = () => {
  const { products, addToast } = usePharma();
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#23473F]">Product & Formula Management</h1>
        <p className="text-xs text-[#718079] mt-0.5">
          Master product catalog, approved bill of materials, and controlled formula version history.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase">
                <th className="py-3 px-5">Product ID</th>
                <th className="py-3 px-4">Product Name</th>
                <th className="py-3 px-4">Dosage Form</th>
                <th className="py-3 px-4">Strength</th>
                <th className="py-3 px-4">Formula</th>
                <th className="py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5]">
              {products.map((p) => (
                <tr
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className="hover:bg-[#F5F7F5] cursor-pointer transition-colors"
                >
                  <td className="py-3.5 px-5 font-mono font-semibold text-[#315F55]">{p.id}</td>
                  <td className="py-3.5 px-4 font-medium text-[#26342F]">{p.name}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{p.dosageForm}</td>
                  <td className="py-3.5 px-4 text-[#26342F]">{p.strength}</td>
                  <td className="py-3.5 px-4 font-mono text-[#315F55]">{p.formulaVersion}</td>
                  <td className="py-3.5 px-5"><StatusBadge label={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ''}
        subtitle={`${selected?.id} • ${selected?.dosageForm} • Formula ${selected?.formulaVersion}`}
        size="lg"
        footer={
          <button
            onClick={() => {
              addToast('Draft Formula Created', `New draft version initiated for ${selected?.name} (pending QA approval).`, 'info');
              setSelected(null);
            }}
            className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg inline-flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5" /> Create Draft Formula Version
          </button>
        }
      >
        {selected && (
          <div className="space-y-5 text-xs">
            <p className="text-[#718079]">{selected.description}</p>
            <div>
              <h4 className="font-semibold text-[#26342F] mb-2 flex items-center gap-1.5">
                <PackageCheck className="w-4 h-4 text-[#315F55]" /> Master Formula Composition
              </h4>
              <div className="border border-[#E4EAE5] rounded-lg divide-y divide-[#E4EAE5]">
                {selected.composition.map((c) => (
                  <div key={c.materialId} className="p-2.5 flex justify-between">
                    <span><strong className="text-[#26342F]">{c.name}</strong> <span className="text-[#718079]">({c.role})</span></span>
                    <span className="font-mono font-semibold text-[#315F55]">{c.qtyPerBatch}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-[#26342F] mb-2">Formula Version History</h4>
              <div className="border border-[#E4EAE5] rounded-lg divide-y divide-[#E4EAE5]">
                {selected.formulaHistory.map((h) => (
                  <div key={h.version} className="p-2.5 flex items-center justify-between">
                    <div>
                      <span className="font-mono font-semibold text-[#315F55] mr-2">{h.version}</span>
                      <span className="text-[#26342F]">{h.notes}</span>
                      <span className="block text-[11px] text-[#718079]">{h.author} • {h.date}</span>
                    </div>
                    <StatusBadge label={h.status} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
