import React, { useState } from 'react';
import { ShieldCheck, Lock } from 'lucide-react';
import { Modal } from './Modal';
import type { DemoUser } from '../../types';

interface ElectronicApprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (comment: string) => void;
  user: DemoUser;
  recordId: string;
  recordTitle: string;
  meaning?: string;
  actionLabel?: string;
}

export const ElectronicApprovalModal: React.FC<ElectronicApprovalModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  user,
  recordId,
  recordTitle,
  meaning = 'Quality Assurance Electronic Approval',
  actionLabel = 'Acknowledge & Confirm',
}) => {
  const [comment, setComment] = useState('');
  const [acknowledged, setAcknowledged] = useState(true);

  const handleConfirm = () => {
    onConfirm(comment || 'Approved following review of supporting documentation and test results.');
    setComment('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Electronic Approval Confirmation"
      subtitle="Simulated electronic signature workflow for demonstration purposes"
      size="md"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#718079] hover:text-[#26342F] bg-white border border-[#E4EAE5] rounded-lg hover:bg-[#F5F7F5] transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!acknowledged}
            onClick={handleConfirm}
            className="px-4 py-2 text-sm font-medium text-white bg-[#315F55] hover:bg-[#23473F] disabled:opacity-50 rounded-lg transition-colors inline-flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            {actionLabel}
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="p-3.5 rounded-lg bg-[#EDF4EF] border border-[#DDE9E2] flex items-start gap-3">
          <Lock className="w-4 h-4 text-[#315F55] mt-0.5 shrink-0" />
          <div className="text-xs text-[#23473F] leading-relaxed">
            <strong>Demo Notice:</strong> This is a simulated electronic approval interface for demonstration purposes, not a legally binding or validated 21 CFR Part 11 signature system.
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm bg-[#F5F7F5] p-4 rounded-lg border border-[#E4EAE5]">
          <div>
            <span className="text-xs text-[#718079] block">Signing User</span>
            <span className="font-medium text-[#26342F]">{user.name}</span>
          </div>
          <div>
            <span className="text-xs text-[#718079] block">Role / Department</span>
            <span className="font-medium text-[#26342F]">{user.roleTitle}</span>
          </div>
          <div>
            <span className="text-xs text-[#718079] block">Record Identifier</span>
            <span className="font-mono font-medium text-[#315F55]">{recordId}</span>
          </div>
          <div>
            <span className="text-xs text-[#718079] block">Approval Meaning</span>
            <span className="font-medium text-[#26342F]">{meaning}</span>
          </div>
          <div className="col-span-2">
            <span className="text-xs text-[#718079] block">Record Title</span>
            <span className="font-medium text-[#26342F]">{recordTitle}</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#26342F] mb-1.5">
            Review Comment / Reason for Approval
          </label>
          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Enter review observations or approval rationale..."
            className="w-full px-3 py-2 text-sm border border-[#E4EAE5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#315F55]/20 focus:border-[#315F55] bg-white"
          />
        </div>

        <label className="flex items-start gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={acknowledged}
            onChange={(e) => setAcknowledged(e.target.checked)}
            className="mt-0.5 rounded border-[#CBD5CF] text-[#315F55] focus:ring-[#315F55]"
          />
          <span className="text-xs text-[#718079]">
            I confirm that I have reviewed the associated record data and authorize this simulated electronic approval under my current demo role ({user.roleTitle}).
          </span>
        </label>
      </div>
    </Modal>
  );
};
