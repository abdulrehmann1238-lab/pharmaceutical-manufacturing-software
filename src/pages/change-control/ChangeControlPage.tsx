import React from 'react';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import type { ChangeControlRecord } from '../../types';

const CC_STAGES: ChangeControlRecord['status'][] = [
  'Initiated',
  'Impact Assessment',
  'Department Review',
  'QA Approval',
  'Implementation',
  'Verification',
  'Closed',
];

export const ChangeControlPage: React.FC = () => {
  const { changeControls, updateChangeControlStatus } = usePharma();

  const advance = (cc: ChangeControlRecord) => {
    const idx = CC_STAGES.indexOf(cc.status);
    if (idx < CC_STAGES.length - 1) {
      updateChangeControlStatus(cc.id, CC_STAGES[idx + 1]);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#23473F]">Change Control Management</h1>
        <p className="text-xs text-[#718079] mt-0.5">
          Evaluate impact, route department reviews, and control equipment, formula, or SOP changes.
        </p>
      </div>

      <div className="space-y-4">
        {changeControls.map((cc) => (
          <div key={cc.id} className="bg-white rounded-xl border border-[#E4EAE5] p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[#315F55]">{cc.id}</span>
                  <StatusBadge label={cc.status} />
                  <StatusBadge label={`Risk: ${cc.riskAssessment}`} />
                </div>
                <h3 className="text-sm font-semibold text-[#26342F] mt-1">{cc.title}</h3>
              </div>
              {cc.status !== 'Closed' && (
                <button
                  onClick={() => advance(cc)}
                  className="px-3.5 py-1.5 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg self-start"
                >
                  Advance Stage
                </button>
              )}
            </div>
            <p className="text-xs text-[#718079]">{cc.description}</p>
            <div className="text-[11px] text-[#54796E] flex flex-wrap gap-4">
              <span>Owner: {cc.owner}</span>
              <span>Affected Products: {cc.affectedProducts.join(', ')}</span>
              <span>Affected SOPs: {cc.affectedSOPs.join(', ')}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
