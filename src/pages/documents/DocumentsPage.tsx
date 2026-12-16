import React, { useState } from 'react';
import { FileText, Plus, ShieldCheck } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import { ElectronicApprovalModal } from '../../components/common/ElectronicApprovalModal';
import type { ControlledDocument } from '../../types';

export const DocumentsPage: React.FC = () => {
  const { documents, approveDocument, createDocumentDraft, currentUser } = usePharma();
  const [selectedDoc, setSelectedDoc] = useState<ControlledDocument | null>(null);
  const [approvalDoc, setApprovalDoc] = useState<ControlledDocument | null>(null);
  const [draftOpen, setDraftOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [type, setType] = useState<ControlledDocument['type']>('Standard Operating Procedure');
  const [summary, setSummary] = useState('');

  const handleCreateDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createDocumentDraft({
      title,
      type,
      version: '1.0',
      department: currentUser.department,
      owner: currentUser.name,
      lastUpdated: '2026-12-17',
      effectiveDate: 'Pending',
      reviewDate: '2027-12-17',
      status: 'Draft',
      contentSummary: summary || 'Controlled draft document.',
    });
    setDraftOpen(false);
    setTitle('');
    setSummary('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-[#23473F]">Document Control & Controlled SOPs</h1>
          <p className="text-xs text-[#718079] mt-0.5">
            Electronic document library, strict version control, formatted previews, and QA approval workflows.
          </p>
        </div>
        <button
          onClick={() => setDraftOpen(true)}
          className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg inline-flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" /> New Document Draft
        </button>
      </div>

      <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase">
                <th className="py-3 px-5">Document ID</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Version</th>
                <th className="py-3 px-4">Owner</th>
                <th className="py-3 px-4">Review Date</th>
                <th className="py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5]">
              {documents.map((doc) => (
                <tr key={doc.id} onClick={() => setSelectedDoc(doc)} className="hover:bg-[#F5F7F5] cursor-pointer">
                  <td className="py-3.5 px-5 font-mono font-semibold text-[#315F55]">{doc.id}</td>
                  <td className="py-3.5 px-4 font-medium text-[#26342F]">{doc.title}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{doc.type}</td>
                  <td className="py-3.5 px-4 font-mono">v{doc.version}</td>
                  <td className="py-3.5 px-4 text-[#26342F]">{doc.owner}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{doc.reviewDate}</td>
                  <td className="py-3.5 px-5"><StatusBadge label={doc.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Controlled Document Preview Modal */}
      <Modal
        isOpen={!!selectedDoc}
        onClose={() => setSelectedDoc(null)}
        title={selectedDoc?.id ?? ''}
        subtitle={`${selectedDoc?.type ?? ''} • Version ${selectedDoc?.version ?? ''}`}
        size="xl"
        footer={
          selectedDoc && selectedDoc.status !== 'Effective' ? (
            <button
              onClick={() => {
                setApprovalDoc(selectedDoc);
                setSelectedDoc(null);
              }}
              className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg inline-flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" /> Approve Document
            </button>
          ) : undefined
        }
      >
        {selectedDoc && (
          <div className="border border-[#E4EAE5] rounded-xl p-6 bg-[#FAFBFA] space-y-5 text-xs">
            <div className="border-b border-[#E4EAE5] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 text-[#315F55] font-semibold">
                  <FileText className="w-4 h-4" /> CONTROLLED PHARMACEUTICAL DOCUMENT
                </div>
                <h3 className="text-base font-semibold text-[#26342F] mt-1">{selectedDoc.title}</h3>
              </div>
              <div className="text-right">
                <span className="font-mono font-semibold text-[#26342F] block">{selectedDoc.id} • v{selectedDoc.version}</span>
                <span className="text-[#718079]">Effective: {selectedDoc.effectiveDate}</span>
              </div>
            </div>

            <div className="space-y-4 bg-white p-5 rounded-lg border border-[#E4EAE5]">
              {selectedDoc.sections.map((sec) => (
                <div key={sec.heading}>
                  <h4 className="font-semibold text-[#23473F] mb-1">{sec.heading}</h4>
                  <p className="text-[#26342F] leading-relaxed">{sec.body}</p>
                </div>
              ))}
            </div>

            <div>
              <h4 className="font-semibold text-[#26342F] mb-2">Revision History</h4>
              <div className="bg-white border border-[#E4EAE5] rounded-lg divide-y divide-[#E4EAE5]">
                {selectedDoc.revisionHistory.map((rev) => (
                  <div key={rev.version} className="p-2.5 flex justify-between">
                    <span><strong className="font-mono text-[#315F55]">v{rev.version}</strong> — {rev.summary}</span>
                    <span className="text-[#718079]">{rev.author} ({rev.date})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={draftOpen} onClose={() => setDraftOpen(false)} title="Create Controlled Document Draft">
        <form onSubmit={handleCreateDraft} className="space-y-3 text-xs">
          <div>
            <label className="block font-medium text-[#26342F] mb-1">Document Title *</label>
            <input required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" placeholder="e.g., Cleaning Validation Protocol" />
          </div>
          <div>
            <label className="block font-medium text-[#26342F] mb-1">Document Type</label>
            <select value={type} onChange={(e) => setType(e.target.value as any)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg bg-white">
              <option>Standard Operating Procedure</option>
              <option>Batch Manufacturing Record</option>
              <option>Specification</option>
              <option>Work Instruction</option>
              <option>Analytical Method</option>
            </select>
          </div>
          <div>
            <label className="block font-medium text-[#26342F] mb-1">Purpose & Scope Summary</label>
            <textarea rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} className="w-full px-3 py-2 border border-[#E4EAE5] rounded-lg" />
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button type="button" onClick={() => setDraftOpen(false)} className="px-4 py-2 border border-[#E4EAE5] rounded-lg text-[#718079]">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-[#315F55] text-white rounded-lg font-medium">Create Draft</button>
          </div>
        </form>
      </Modal>

      <ElectronicApprovalModal
        isOpen={!!approvalDoc}
        onClose={() => setApprovalDoc(null)}
        onConfirm={(comment) => {
          if (approvalDoc) approveDocument(approvalDoc.id, comment);
        }}
        user={currentUser}
        recordId={approvalDoc?.id ?? ''}
        recordTitle={approvalDoc?.title ?? ''}
        meaning="Controlled Document Electronic Approval"
      />
    </div>
  );
};
