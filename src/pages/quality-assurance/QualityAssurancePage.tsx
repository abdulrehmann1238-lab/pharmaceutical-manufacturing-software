import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ElectronicApprovalModal } from '../../components/common/ElectronicApprovalModal';
import type { QAApprovalItem } from '../../types';

export const QualityAssurancePage: React.FC = () => {
  const { qaApprovals, processQAApproval, currentUser } = usePharma();
  const [selectedItem, setSelectedItem] = useState<QAApprovalItem | null>(null);

  const pendingCount = qaApprovals.filter((a) => a.status === 'Pending').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#23473F]">Quality Assurance Control Center</h1>
        <p className="text-xs text-[#718079] mt-0.5">
          Review pending batch records, QC test results, SOP revisions, and execute simulated electronic approvals.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-[#E4EAE5]">
          <span className="text-xs text-[#718079] block">Pending Approvals</span>
          <span className="text-2xl font-semibold text-[#B68A48]">{pendingCount}</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#E4EAE5]">
          <span className="text-xs text-[#718079] block">Approved This Cycle</span>
          <span className="text-2xl font-semibold text-[#3D8064]">
            {qaApprovals.filter((a) => a.status === 'Approved').length}
          </span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#E4EAE5]">
          <span className="text-xs text-[#718079] block">Signing Role</span>
          <span className="text-sm font-semibold text-[#26342F] mt-1 block">{currentUser.roleTitle}</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-[#E4EAE5]">
          <span className="text-xs text-[#718079] block">Approval Mode</span>
          <span className="text-sm font-semibold text-[#315F55] mt-1 block">Simulated e-Signature</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase">
                <th className="py-3 px-5">Record ID</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Title / Product</th>
                <th className="py-3 px-4">Submitted By</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5]">
              {qaApprovals.map((item) => (
                <tr key={item.id} className="hover:bg-[#F5F7F5]">
                  <td className="py-3.5 px-5 font-mono font-semibold text-[#315F55]">{item.recordId}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{item.recordType}</td>
                  <td className="py-3.5 px-4 font-medium text-[#26342F]">{item.title}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{item.submittedBy}</td>
                  <td className="py-3.5 px-4"><StatusBadge label={item.priority} /></td>
                  <td className="py-3.5 px-4"><StatusBadge label={item.status} /></td>
                  <td className="py-3.5 px-5">
                    {item.status === 'Pending' ? (
                      <button
                        onClick={() => setSelectedItem(item)}
                        className="px-3 py-1.5 text-[11px] font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg inline-flex items-center gap-1"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" /> Review & Approve
                      </button>
                    ) : (
                      <span className="text-[11px] text-[#718079]">
                        Signed by {item.approvedBy}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ElectronicApprovalModal
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        onConfirm={(comment) => {
          if (selectedItem) {
            processQAApproval(selectedItem.id, 'Approved', comment);
          }
        }}
        user={currentUser}
        recordId={selectedItem?.recordId ?? ''}
        recordTitle={selectedItem?.title ?? ''}
        meaning={`QA Electronic Approval — ${selectedItem?.recordType ?? ''}`}
      />
    </div>
  );
};
