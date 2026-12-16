import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ChevronRight, ChevronLeft, Compass, CheckCircle2 } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';

const DEMO_STEPS = [
  {
    title: '1. Production Initiation',
    description: 'Open Production Planning to view scheduled orders for Paracetamol 500mg Tablets or create a new manufacturing order.',
    path: '/app/production',
    actionLabel: 'Go to Production Planning',
  },
  {
    title: '2. Batch Manufacturing',
    description: 'Open Batch BTH-2026-1042, inspect the Formula, Materials, and Equipment, and complete the active Compression step.',
    path: '/app/batches/BTH-2026-1042',
    actionLabel: 'Open BTH-2026-1042',
  },
  {
    title: '3. QC Sample Collection',
    description: 'Open Sample Management to inspect SMP-2026-0218 linked to BTH-2026-1042 or log a new sample.',
    path: '/app/samples',
    actionLabel: 'Open Sample Management',
  },
  {
    title: '4. Laboratory Testing',
    description: 'Open Quality Control, select Assay test QC-2026-0084, enter a mock result (e.g., 99.2%), and submit for review.',
    path: '/app/quality-control',
    actionLabel: 'Open Quality Control',
  },
  {
    title: '5. QA Review (Switch Role)',
    description: 'Switch to the Quality Assurance Manager role, open Quality Assurance, and approve the submitted QC test result.',
    path: '/app/quality-assurance',
    actionLabel: 'Open Quality Assurance',
  },
  {
    title: '6. Batch QA Review',
    description: 'Return to Batch BTH-2026-1042 and click "Submit for QA Review" once manufacturing steps are complete.',
    path: '/app/batches/BTH-2026-1042',
    actionLabel: 'Return to Batch Record',
  },
  {
    title: '7. Final Batch Approval',
    description: 'In Quality Assurance, approve the Batch Production Record using the simulated electronic approval modal.',
    path: '/app/quality-assurance',
    actionLabel: 'Open Approval Queue',
  },
  {
    title: '8. Audit Verification',
    description: 'Open the Audit Trail to inspect the chronological history of every action you just performed.',
    path: '/app/audit',
    actionLabel: 'View Audit Trail',
  },
];

export const GuidedDemoDrawer: React.FC = () => {
  const { guidedDemoOpen, setGuidedDemoOpen, guidedDemoStep, setGuidedDemoStep } = usePharma();
  const navigate = useNavigate();

  if (!guidedDemoOpen) return null;

  const step = DEMO_STEPS[guidedDemoStep];

  return (
    <div className="fixed bottom-5 right-5 z-50 w-96 max-w-[calc(100vw-2.5rem)] bg-white rounded-xl border border-[#315F55]/30 shadow-xl overflow-hidden animate-page-enter">
      <div className="px-4 py-3 bg-[#315F55] text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-[#DDE9E2]" />
          <span className="text-xs font-semibold">Guided Demo Scenario</span>
        </div>
        <button
          onClick={() => setGuidedDemoOpen(false)}
          className="p-1 rounded hover:bg-white/10 transition-colors"
          aria-label="Close guided demo"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between text-[11px] text-[#718079]">
          <span>Step {guidedDemoStep + 1} of {DEMO_STEPS.length}</span>
          <span>Paracetamol 500mg • BTH-2026-1042</span>
        </div>

        <div className="w-full h-1.5 bg-[#EDF4EF] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#315F55] transition-all duration-300"
            style={{ width: `${((guidedDemoStep + 1) / DEMO_STEPS.length) * 100}%` }}
          />
        </div>

        <div>
          <h4 className="text-sm font-semibold text-[#26342F] flex items-center gap-1.5">
            {guidedDemoStep === DEMO_STEPS.length - 1 && <CheckCircle2 className="w-4 h-4 text-[#3D8064]" />}
            {step.title}
          </h4>
          <p className="text-xs text-[#718079] mt-1 leading-relaxed">{step.description}</p>
        </div>

        <button
          onClick={() => navigate(step.path)}
          className="w-full py-2 px-3 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg transition-colors"
        >
          {step.actionLabel}
        </button>

        <div className="flex items-center justify-between pt-2 border-t border-[#E4EAE5]">
          <button
            disabled={guidedDemoStep === 0}
            onClick={() => setGuidedDemoStep(Math.max(0, guidedDemoStep - 1))}
            className="text-xs font-medium text-[#718079] hover:text-[#26342F] disabled:opacity-40 inline-flex items-center gap-1"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Previous
          </button>
          <button
            disabled={guidedDemoStep === DEMO_STEPS.length - 1}
            onClick={() => setGuidedDemoStep(Math.min(DEMO_STEPS.length - 1, guidedDemoStep + 1))}
            className="text-xs font-medium text-[#315F55] hover:text-[#23473F] disabled:opacity-40 inline-flex items-center gap-1"
          >
            Next <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
