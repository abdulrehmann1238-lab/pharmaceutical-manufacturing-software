import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FlaskConical, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import type { QCTest } from '../../types';

export const QualityControlPage: React.FC = () => {
  const { qcTests, submitQCTestResult, reviewQCTest, createDeviation, currentUser } = usePharma();
  const navigate = useNavigate();

  const [selectedTest, setSelectedTest] = useState<QCTest | null>(null);
  const [observedInput, setObservedInput] = useState('');
  const [analystNotes, setAnalystNotes] = useState('');

  const openTest = (t: QCTest) => {
    setSelectedTest(t);
    setObservedInput(t.observedValue || (t.id === 'QC-2026-0084' ? '99.2' : ''));
    setAnalystNotes(t.notes || '');
  };

  const numericVal = parseFloat(observedInput);
  const hasRange = selectedTest?.minVal !== undefined && selectedTest?.maxVal !== undefined && !isNaN(numericVal);
  const isWithinSpec = hasRange
    ? numericVal >= (selectedTest!.minVal ?? 0) && numericVal <= (selectedTest!.maxVal ?? 999)
    : true;

  const handleSubmitResult = () => {
    if (!selectedTest || !observedInput.trim()) return;
    submitQCTestResult(selectedTest.id, observedInput, analystNotes, isWithinSpec);
    setSelectedTest(null);
  };

  const handleTriggerDeviation = () => {
    if (!selectedTest) return;
    createDeviation({
      title: `OOS Result on ${selectedTest.id} (${selectedTest.testType})`,
      description: `Observed value ${observedInput}${selectedTest.unit} outside illustrative specification (${selectedTest.specRange}).`,
      category: 'Laboratory',
      severity: 'Major',
      detectionDate: '2026-12-17',
      relatedBatch: selectedTest.batchId,
      relatedProduct: selectedTest.productName,
      equipmentId: selectedTest.equipmentId,
      immediateAction: 'Sample retained for OOS Phase I laboratory investigation.',
      reportedBy: currentUser.name,
      assignedInvestigator: 'Sarah Jenkins',
      dueDate: '2026-12-24',
    });
    setSelectedTest(null);
    navigate('/app/deviations');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#23473F]">Quality Control Laboratory</h1>
        <p className="text-xs text-[#718079] mt-0.5">
          Execute analytical tests, evaluate illustrative specifications, and review dissolution profiles.
        </p>
      </div>

      {/* QC Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Tests in Progress', val: qcTests.filter((t) => t.status === 'In Progress').length },
          { label: 'Submitted for Review', val: qcTests.filter((t) => t.status === 'Submitted for Review').length },
          { label: 'Approved Tests', val: qcTests.filter((t) => t.status === 'Approved').length },
          { label: 'Failed / OOS', val: qcTests.filter((t) => t.status === 'Failed').length },
        ].map((c) => (
          <div key={c.label} className="bg-white p-4 rounded-xl border border-[#E4EAE5]">
            <span className="text-xs text-[#718079] block">{c.label}</span>
            <span className="text-2xl font-semibold text-[#26342F]">{c.val}</span>
          </div>
        ))}
      </div>

      {/* Test Records Table */}
      <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase">
                <th className="py-3 px-5">Test ID</th>
                <th className="py-3 px-4">Sample / Batch</th>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">Test Type</th>
                <th className="py-3 px-4">Spec (Illustrative)</th>
                <th className="py-3 px-4">Observed</th>
                <th className="py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5]">
              {qcTests.map((t) => (
                <tr key={t.id} onClick={() => openTest(t)} className="hover:bg-[#F5F7F5] cursor-pointer">
                  <td className="py-3.5 px-5 font-mono font-semibold text-[#315F55]">{t.id}</td>
                  <td className="py-3.5 px-4">
                    <span className="font-mono text-[#26342F] block">{t.sampleId}</span>
                    <span className="text-[11px] text-[#718079]">{t.batchId}</span>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-[#26342F]">{t.productName}</td>
                  <td className="py-3.5 px-4 text-[#26342F]">{t.testType}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{t.specRange}</td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-[#26342F]">
                    {t.observedValue ? `${t.observedValue}${t.unit}` : '—'}
                  </td>
                  <td className="py-3.5 px-5"><StatusBadge label={t.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Test Detail & Execution Modal */}
      <Modal
        isOpen={!!selectedTest}
        onClose={() => setSelectedTest(null)}
        title={`${selectedTest?.id ?? ''} — ${selectedTest?.testType ?? ''}`}
        subtitle={`${selectedTest?.productName ?? ''} • Batch ${selectedTest?.batchId ?? ''} • ${selectedTest?.method ?? ''}`}
        size="lg"
      >
        {selectedTest && (
          <div className="space-y-5 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-lg bg-[#F5F7F5] border border-[#E4EAE5]">
              <div><span className="text-[#718079] block">Sample ID</span><span className="font-mono font-semibold">{selectedTest.sampleId}</span></div>
              <div><span className="text-[#718079] block">Instrument</span><span className="font-mono font-semibold">{selectedTest.equipmentId}</span></div>
              <div><span className="text-[#718079] block">Illustrative Spec</span><span className="font-semibold text-[#315F55]">{selectedTest.specRange}</span></div>
            </div>

            {selectedTest.dissolutionPoints && (
              <div className="border border-[#E4EAE5] rounded-xl p-4">
                <h4 className="font-semibold text-[#26342F] mb-3">Dissolution Profile (% Released vs Time)</h4>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={selectedTest.dissolutionPoints}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E4EAE5" />
                      <XAxis dataKey="timeMin" unit="m" fontSize={11} stroke="#718079" />
                      <YAxis domain={[0, 105]} unit="%" fontSize={11} stroke="#718079" />
                      <Tooltip />
                      <Line type="monotone" dataKey="vesselAvg" stroke="#315F55" strokeWidth={2} name="Mean % Released" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="font-semibold text-[#26342F] flex items-center gap-1.5">
                  <FlaskConical className="w-4 h-4 text-[#315F55]" /> Observed Result ({selectedTest.unit})
                </label>
                {hasRange && (
                  <span className={`inline-flex items-center gap-1 font-medium ${isWithinSpec ? 'text-[#3D8064]' : 'text-[#B85E59]'}`}>
                    {isWithinSpec ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                    {isWithinSpec ? 'Within Illustrative Specification' : 'Outside Illustrative Specification (OOS)'}
                  </span>
                )}
              </div>
              <input
                type="text"
                value={observedInput}
                onChange={(e) => setObservedInput(e.target.value)}
                placeholder="e.g., 99.2"
                className="w-full px-3 py-2 text-sm border border-[#E4EAE5] rounded-lg font-mono"
              />
              <textarea
                rows={2}
                value={analystNotes}
                onChange={(e) => setAnalystNotes(e.target.value)}
                placeholder="Analyst observations & instrument run notes..."
                className="w-full px-3 py-2 text-sm border border-[#E4EAE5] rounded-lg"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E4EAE5]">
              {!isWithinSpec && hasRange ? (
                <button
                  onClick={handleTriggerDeviation}
                  className="px-3.5 py-2 text-xs font-medium text-white bg-[#B85E59] hover:bg-[#994642] rounded-lg inline-flex items-center gap-1.5"
                >
                  <AlertTriangle className="w-3.5 h-3.5" /> Initiate OOS Deviation
                </button>
              ) : (
                <div />
              )}

              <div className="flex gap-2">
                {selectedTest.status === 'Submitted for Review' && (
                  <button
                    onClick={() => {
                      reviewQCTest(selectedTest.id, 'Approved', 'QC review completed.');
                      setSelectedTest(null);
                    }}
                    className="px-4 py-2 text-xs font-medium text-white bg-[#3D8064] hover:bg-[#2C634B] rounded-lg"
                  >
                    Accept & Approve (QC Reviewer)
                  </button>
                )}
                <button
                  onClick={handleSubmitResult}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg"
                >
                  Submit Results
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
