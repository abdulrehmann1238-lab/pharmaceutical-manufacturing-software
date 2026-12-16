import React from 'react';
import { Award, CheckCircle2, AlertTriangle } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';

export const CompliancePage: React.FC = () => {
  const { qaApprovals, deviations, capas, documents, equipment } = usePharma();

  const domains = [
    { title: 'Electronic Records', status: 'Monitored', detail: 'Structured eBMR & QC records' },
    { title: 'Electronic Approvals', status: 'Simulated', detail: `${qaApprovals.filter((a) => a.status === 'Pending').length} pending QA sign-offs` },
    { title: 'Audit Trail', status: 'Active', detail: 'Chronological event logging' },
    { title: 'Document Control', status: 'Controlled', detail: `${documents.length} controlled documents` },
    { title: 'Training & Responsibilities', status: 'Role-Based', detail: '6 demo operational roles' },
    { title: 'Equipment Qualification', status: 'Tracked', detail: `${equipment.filter((e) => e.status === 'Calibration Due').length} calibration due` },
    { title: 'Quality Events', status: 'Active', detail: `${deviations.length} deviations, ${capas.length} CAPAs` },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#23473F]">Compliance Overview</h1>
        <p className="text-xs text-[#718079] mt-0.5">
          Executive summary of quality systems, electronic record controls, and regulatory awareness.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {domains.map((d) => (
          <div key={d.title} className="bg-white p-4 rounded-xl border border-[#E4EAE5] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#26342F]">{d.title}</span>
              <CheckCircle2 className="w-4 h-4 text-[#3D8064]" />
            </div>
            <p className="text-xs text-[#315F55] font-medium">{d.status}</p>
            <p className="text-[11px] text-[#718079]">{d.detail}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-[#E4EAE5] p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-[#315F55]" />
          <h2 className="text-sm font-semibold text-[#26342F]">Regulatory Awareness Panel</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#718079]">
          <div className="p-4 rounded-lg bg-[#F5F7F5] border border-[#E4EAE5]">
            <h3 className="font-semibold text-[#26342F] mb-1">FDA 21 CFR Part 11 & EU GMP Annex 11</h3>
            <p>Demonstrates concepts for electronic approvals, role-based access, and chronological audit trails.</p>
          </div>
          <div className="p-4 rounded-lg bg-[#F5F7F5] border border-[#E4EAE5]">
            <h3 className="font-semibold text-[#26342F] mb-1">ALCOA+ Data Integrity Principles</h3>
            <p>Attributable, Legible, Contemporaneous, Original, and Accurate record-keeping workflows.</p>
          </div>
        </div>
        <div className="p-3.5 rounded-lg bg-[#FAF3E6] border border-[#EBD6B3] text-xs text-[#8F682B] flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Compliance-related interface concepts are demonstrated for illustrative purposes. Actual regulatory suitability requires appropriate system validation, documented procedures, security controls, and organizational qualification.
          </span>
        </div>
      </div>
    </div>
  );
};
