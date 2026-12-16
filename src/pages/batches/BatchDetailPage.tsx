import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';

const TABS = [
  'Overview',
  'Production Steps',
  'Materials',
  'Equipment',
  'QC Results',
  'QA Review',
  'Documents',
  'Audit Trail',
] as const;

export const BatchDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    batches,
    equipment,
    qcTests,
    documents,
    auditEvents,
    completeBatchStep,
    submitBatchForQA,
  } = usePharma();

  const batch = batches.find((b) => b.id === id) ?? batches[0];
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Production Steps');
  const [stepModalId, setStepModalId] = useState<string | null>(null);
  const [recordedVal, setRecordedVal] = useState('615.8 mg, 10.4 kp (Within IPC limits)');
  const [stepNotes, setStepNotes] = useState('');

  const batchQC = qcTests.filter((t) => t.batchId === batch.id);
  const batchEq = equipment.filter((e) => batch.equipmentIds.includes(e.id));
  const batchDocs = documents.filter((d) => batch.documentIds.includes(d.id));
  const batchAudit = auditEvents.filter((a) => a.recordId === batch.id);

  const selectedStep = batch.steps.find((s) => s.id === stepModalId);

  const handleCompleteStep = () => {
    if (!stepModalId) return;
    completeBatchStep(batch.id, stepModalId, recordedVal, stepNotes);
    setStepModalId(null);
    setStepNotes('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <button
            onClick={() => navigate('/app/batches')}
            className="p-2 rounded-lg bg-white border border-[#E4EAE5] text-[#718079] hover:text-[#26342F]"
            aria-label="Back to Batch Records"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-semibold font-mono text-[#23473F]">{batch.id}</h1>
              <StatusBadge label={batch.qaStatus} />
            </div>
            <p className="text-xs text-[#718079] mt-0.5">
              {batch.productName} • Formula {batch.formulaVersion} • Stage: <strong className="text-[#26342F]">{batch.currentStage}</strong> ({batch.progress}%)
            </p>
          </div>
        </div>

        {batch.qaStatus === 'In Progress' && (
          <button
            onClick={() => submitBatchForQA(batch.id)}
            className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg inline-flex items-center gap-1.5 self-start"
          >
            <ShieldCheck className="w-4 h-4" /> Submit for QA Review
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-[#E4EAE5] flex overflow-x-auto gap-1">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-[#315F55] text-[#23473F]'
                : 'border-transparent text-[#718079] hover:text-[#26342F]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'Overview' && (
        <div className="bg-white rounded-xl border border-[#E4EAE5] p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          <div><span className="text-[#718079] block">Product</span><span className="font-semibold text-[#26342F]">{batch.productName}</span></div>
          <div><span className="text-[#718079] block">Formula Version</span><span className="font-medium text-[#26342F]">{batch.formulaVersion}</span></div>
          <div><span className="text-[#718079] block">Batch Size</span><span className="font-medium text-[#26342F]">{batch.batchSize}</span></div>
          <div><span className="text-[#718079] block">Production Location</span><span className="font-medium text-[#26342F]">{batch.location}</span></div>
          <div><span className="text-[#718079] block">Manufacturing Date</span><span className="font-medium text-[#26342F]">{batch.mfgDate}</span></div>
          <div><span className="text-[#718079] block">Expiry Date</span><span className="font-medium text-[#26342F]">{batch.expiryDate}</span></div>
          <div><span className="text-[#718079] block">Assigned Supervisor</span><span className="font-medium text-[#26342F]">{batch.supervisor}</span></div>
          <div><span className="text-[#718079] block">Lead Operator</span><span className="font-medium text-[#26342F]">{batch.assignedOperator}</span></div>
        </div>
      )}

      {activeTab === 'Production Steps' && (
        <div className="space-y-3">
          {batch.steps.map((step) => (
            <div
              key={step.id}
              className="bg-white rounded-xl border border-[#E4EAE5] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {step.status === 'Completed' ? (
                    <CheckCircle2 className="w-5 h-5 text-[#3D8064]" />
                  ) : (
                    <Clock className={`w-5 h-5 ${step.status === 'In Progress' ? 'text-[#B68A48]' : 'text-[#CBD5CF]'}`} />
                  )}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[#718079]">0{step.order}</span>
                    <h3 className="text-sm font-semibold text-[#26342F]">{step.name}</h3>
                    <StatusBadge label={step.status} />
                  </div>
                  <p className="text-xs text-[#718079]">{step.instructions}</p>
                  <div className="text-[11px] text-[#54796E]">
                    Expected: {step.expectedRange}
                    {step.recordedValue && <span className="ml-3 text-[#26342F] font-medium">Recorded: {step.recordedValue}</span>}
                  </div>
                </div>
              </div>
              {step.status !== 'Completed' && (
                <button
                  onClick={() => setStepModalId(step.id)}
                  className="px-3.5 py-1.5 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg shrink-0 self-start sm:self-center"
                >
                  Complete Step
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Materials' && (
        <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase">
                <th className="py-3 px-5">Material ID</th>
                <th className="py-3 px-4">Material Name</th>
                <th className="py-3 px-4">Supplier</th>
                <th className="py-3 px-4">Lot Number</th>
                <th className="py-3 px-4">Required / Issued</th>
                <th className="py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5]">
              {batch.materials.length === 0 ? (
                <tr><td colSpan={6} className="py-8 text-center text-[#718079]">Material dispensing records pending.</td></tr>
              ) : (
                batch.materials.map((m) => (
                  <tr key={m.materialId}>
                    <td className="py-3 px-5 font-mono font-semibold text-[#315F55]">{m.materialId}</td>
                    <td className="py-3 px-4 font-medium text-[#26342F]">{m.materialName}</td>
                    <td className="py-3 px-4 text-[#718079]">{m.supplier}</td>
                    <td className="py-3 px-4 font-mono text-[#26342F]">{m.lotNumber}</td>
                    <td className="py-3 px-4 text-[#26342F]">{m.requiredQty} / {m.issuedQty}</td>
                    <td className="py-3 px-5"><StatusBadge label={m.status} /></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'Equipment' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {batchEq.map((eq) => (
            <div key={eq.id} className="bg-white rounded-xl border border-[#E4EAE5] p-4 flex items-center justify-between text-xs">
              <div>
                <span className="font-mono font-semibold text-[#315F55]">{eq.id}</span>
                <h4 className="font-semibold text-[#26342F] text-sm mt-0.5">{eq.name}</h4>
                <p className="text-[#718079] mt-1">{eq.qualificationStatus} • Cal Due: {eq.calibrationDue}</p>
              </div>
              <StatusBadge label={eq.status} />
            </div>
          ))}
        </div>
      )}

      {activeTab === 'QC Results' && (
        <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase">
                <th className="py-3 px-5">Test ID</th>
                <th className="py-3 px-4">Test Type</th>
                <th className="py-3 px-4">Specification</th>
                <th className="py-3 px-4">Observed</th>
                <th className="py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5]">
              {batchQC.length === 0 ? (
                <tr><td colSpan={5} className="py-8 text-center text-[#718079]">No QC tests linked to this batch yet.</td></tr>
              ) : (
                batchQC.map((t) => (
                  <tr key={t.id} onClick={() => navigate('/app/quality-control')} className="hover:bg-[#F5F7F5] cursor-pointer">
                    <td className="py-3 px-5 font-mono font-semibold text-[#315F55]">{t.id}</td>
                    <td className="py-3 px-4 font-medium text-[#26342F]">{t.testType}</td>
                    <td className="py-3 px-4 text-[#718079]">{t.specRange}</td>
                    <td className="py-3 px-4 font-medium text-[#26342F]">{t.observedValue ? `${t.observedValue}${t.unit}` : 'Pending'}</td>
                    <td className="py-3 px-5"><StatusBadge label={t.status} /></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'QA Review' && (
        <div className="bg-white rounded-xl border border-[#E4EAE5] p-6 space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#26342F]">Batch Record Completeness</h3>
              <p className="text-[#718079] mt-0.5">All manufacturing steps, material verifications, and QC results must be complete prior to release.</p>
            </div>
            <StatusBadge label={batch.qaStatus} />
          </div>
          <div className="p-4 rounded-lg bg-[#F5F7F5] border border-[#E4EAE5] space-y-2">
            <div className="flex justify-between"><span>Production Steps Completed:</span><span className="font-semibold">{batch.progress}%</span></div>
            <div className="flex justify-between"><span>Linked QC Tests:</span><span className="font-semibold">{batchQC.length} tests</span></div>
          </div>
          {batch.qaStatus === 'In Progress' && (
            <button
              onClick={() => submitBatchForQA(batch.id)}
              className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg"
            >
              Submit Batch for QA Review
            </button>
          )}
        </div>
      )}

      {activeTab === 'Documents' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {batchDocs.map((doc) => (
            <div key={doc.id} onClick={() => navigate('/app/documents')} className="bg-white rounded-xl border border-[#E4EAE5] p-4 cursor-pointer hover:border-[#54796E]">
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-xs font-semibold text-[#315F55]">{doc.id} (v{doc.version})</span>
                <StatusBadge label={doc.status} />
              </div>
              <h4 className="text-sm font-medium text-[#26342F]">{doc.title}</h4>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Audit Trail' && (
        <div className="bg-white rounded-xl border border-[#E4EAE5] divide-y divide-[#E4EAE5] text-xs">
          {batchAudit.length === 0 ? (
            <div className="p-8 text-center text-[#718079]">No audit events recorded for this batch yet.</div>
          ) : (
            batchAudit.map((ev) => (
              <div key={ev.id} className="p-4 flex items-start justify-between gap-4">
                <div>
                  <span className="font-semibold text-[#26342F]">{ev.action}</span>
                  <p className="text-[#718079] mt-0.5">{ev.previousValue} → {ev.newValue}</p>
                  <p className="text-[#718079] mt-0.5">Reason: {ev.reason}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-medium text-[#26342F] block">{ev.user}</span>
                  <span className="text-[#718079]">{ev.timestamp}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <Modal
        isOpen={!!stepModalId}
        onClose={() => setStepModalId(null)}
        title={`Complete Step: ${selectedStep?.name ?? ''}`}
        subtitle={`Batch ${batch.id} • Expected: ${selectedStep?.expectedRange ?? ''}`}
        footer={
          <>
            <button onClick={() => setStepModalId(null)} className="px-4 py-2 text-xs font-medium text-[#718079] border border-[#E4EAE5] rounded-lg">Cancel</button>
            <button onClick={handleCompleteStep} className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg">Confirm & Sign Step</button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#26342F] mb-1.5">Recorded Value / IPC Result</label>
            <input
              type="text"
              value={recordedVal}
              onChange={(e) => setRecordedVal(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#E4EAE5] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#26342F] mb-1.5">Operator Notes</label>
            <textarea
              rows={2}
              value={stepNotes}
              onChange={(e) => setStepNotes(e.target.value)}
              placeholder="Optional observations..."
              className="w-full px-3 py-2 text-sm border border-[#E4EAE5] rounded-lg"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
