import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Factory,
  ShieldCheck,
  FlaskConical,
  FileText,
  Cpu,
  History,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { Logo } from '../../components/common/Logo';
import { StatusBadge } from '../../components/common/StatusBadge';
import { RoleSelectionModal } from '../../components/modals/RoleSelectionModal';
import { usePharma } from '../../context/PharmaContext';

const WORKFLOW_STAGES = [
  {
    id: 'material',
    title: 'Material Verification',
    team: 'Warehouse & QC',
    records: 'Material Lot, COA, Quarantine Release',
    description: 'Incoming APIs and excipients are logged into quarantine, sampled for identity testing, and released with full lot traceability.',
  },
  {
    id: 'initiation',
    title: 'Production Initiation',
    team: 'Production Planning',
    records: 'Production Order, Formula v3.2, Line Clearance',
    description: 'Master formulas and manufacturing orders are scheduled onto qualified suites with automated material allocation.',
  },
  {
    id: 'manufacturing',
    title: 'Batch Manufacturing',
    team: 'Solid Dosage Operations',
    records: 'Electronic Batch Record (eBMR), Equipment Logs',
    description: 'Operators execute dispensing, granulation, drying, blending, and compression with real-time parameter capture.',
  },
  {
    id: 'ipc',
    title: 'In-Process Quality Checks',
    team: 'In-Process QC',
    records: 'Weight Variation, Hardness, Friability IPC',
    description: 'Scheduled in-process checks verify tablet weight, hardness, and thickness against target ranges.',
  },
  {
    id: 'lab',
    title: 'Laboratory Testing',
    team: 'Analytical QC Lab',
    records: 'Sample Chain of Custody, Assay & Dissolution',
    description: 'Analytical samples are logged, assigned to calibrated instruments, and evaluated against illustrative specifications.',
  },
  {
    id: 'qa',
    title: 'QA Review',
    team: 'Quality Assurance',
    records: 'Exception Review, Deviation/CAPA Check',
    description: 'QA Managers review complete batch documentation, laboratory results, and any linked deviations.',
  },
  {
    id: 'release',
    title: 'Batch Release',
    team: 'Quality Assurance',
    records: 'Electronic Approval, Audit Trail, COA',
    description: 'Final electronic approval releases the batch for distribution with a complete, chronological audit history.',
  },
];

const ANALYTICS_DATA = [
  { day: 'Mon', planned: 420, actual: 415 },
  { day: 'Tue', planned: 460, actual: 458 },
  { day: 'Wed', planned: 480, actual: 472 },
  { day: 'Thu', planned: 500, actual: 496 },
  { day: 'Fri', planned: 490, actual: 492 },
  { day: 'Sat', planned: 380, actual: 378 },
  { day: 'Sun', planned: 350, actual: 348 },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { switchRole } = usePharma();
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [activeStage, setActiveStage] = useState(WORKFLOW_STAGES[2]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleEnterApp = () => {
    navigate('/app/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F5F7F5] text-[#26342F]">
      {/* Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E4EAE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="focus:outline-none">
            <Logo size="md" />
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#718079]">
            <a href="#platform" className="hover:text-[#23473F] transition-colors">Platform</a>
            <a href="#manufacturing" className="hover:text-[#23473F] transition-colors">Manufacturing</a>
            <a href="#quality" className="hover:text-[#23473F] transition-colors">Quality Management</a>
            <a href="#analytics" className="hover:text-[#23473F] transition-colors">Laboratory</a>
            <a href="#quality" className="hover:text-[#23473F] transition-colors">Compliance</a>
            <a href="#about" className="hover:text-[#23473F] transition-colors">About</a>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setRoleModalOpen(true)}
              className="px-4 py-2 text-sm font-medium text-[#315F55] hover:bg-[#EDF4EF] rounded-lg transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={handleEnterApp}
              className="px-4 py-2 text-sm font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg transition-colors inline-flex items-center gap-1.5"
            >
              Explore Platform
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#718079] hover:bg-[#EDF4EF]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E4EAE5] bg-white px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2 text-sm font-medium text-[#718079]">
              <a href="#platform" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Platform</a>
              <a href="#manufacturing" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Manufacturing</a>
              <a href="#quality" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Quality Management</a>
              <a href="#analytics" onClick={() => setMobileMenuOpen(false)} className="py-1.5">Laboratory</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-1.5">About</a>
            </div>
            <div className="pt-2 border-t border-[#E4EAE5] flex gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setRoleModalOpen(true);
                }}
                className="flex-1 py-2 text-sm font-medium text-[#315F55] border border-[#DDE9E2] rounded-lg"
              >
                Sign In
              </button>
              <button
                onClick={handleEnterApp}
                className="flex-1 py-2 text-sm font-medium text-white bg-[#315F55] rounded-lg"
              >
                Explore Platform
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-[#E4EAE5] bg-[#F0F3F1]">
        {/* Subtle animated pharmaceutical cleanroom/equipment geometric background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="w-full h-full animate-slow-pan opacity-35">
            <svg viewBox="0 0 1440 700" fill="none" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
              <defs>
                <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#CBD5CF" strokeWidth="0.75" />
                </pattern>
              </defs>
              <rect width="1440" height="700" fill="url(#grid)" />
              {/* Stylized stainless steel reactor / cleanroom silhouettes */}
              <circle cx="1120" cy="240" r="180" stroke="#54796E" strokeWidth="1" strokeDasharray="6 6" opacity="0.4" />
              <circle cx="1120" cy="240" r="120" stroke="#315F55" strokeWidth="1.2" opacity="0.35" />
              <rect x="980" y="140" width="280" height="360" rx="16" stroke="#54796E" strokeWidth="1" opacity="0.25" />
              <path d="M120 520 L480 520 L520 460 L920 460" stroke="#54796E" strokeWidth="1.2" opacity="0.3" />
            </svg>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5F7F5] via-[#F5F7F5]/92 to-[#F5F7F5]/75" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDF4EF] border border-[#DDE9E2] text-xs font-medium text-[#315F55]">
                <span className="w-2 h-2 rounded-full bg-[#3D8064]" />
                Pharmaceutical Manufacturing & Quality Ecosystem
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#23473F] leading-[1.15]">
                Manufacturing Excellence Starts With Complete Visibility.
              </h1>

              <p className="text-base sm:text-lg text-[#718079] leading-relaxed max-w-xl">
                Connect pharmaceutical production, laboratory testing, quality assurance, and compliance through one intelligent manufacturing ecosystem.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={handleEnterApp}
                  className="px-6 py-3 text-sm font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg transition-colors inline-flex items-center gap-2 shadow-sm"
                >
                  Explore the Platform
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#platform"
                  className="px-6 py-3 text-sm font-medium text-[#26342F] bg-white hover:bg-[#EDF4EF] border border-[#E4EAE5] rounded-lg transition-colors"
                >
                  Discover Capabilities
                </a>
              </div>

              <p className="text-xs font-medium text-[#54796E] tracking-wide pt-2">
                One connected workspace. Every batch. Every test. Every approval.
              </p>
            </div>

            {/* Floating Product-Interface Preview */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-xl border border-[#E4EAE5] shadow-lg p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-[#E4EAE5] pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#3D8064]" />
                    <span className="text-xs font-semibold text-[#26342F]">Live Operations Snapshot</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#718079]">OSD Suite 02 • Active</span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-lg bg-[#F5F7F5] border border-[#E4EAE5]">
                    <span className="text-[11px] text-[#718079] block">Active Batches</span>
                    <span className="text-xl font-semibold text-[#26342F]">24</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#F5F7F5] border border-[#E4EAE5]">
                    <span className="text-[11px] text-[#718079] block">QC Pass Rate</span>
                    <span className="text-xl font-semibold text-[#3D8064]">98.4%</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#F5F7F5] border border-[#E4EAE5]">
                    <span className="text-[11px] text-[#718079] block">Pending QA</span>
                    <span className="text-xl font-semibold text-[#B68A48]">07</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="p-3 rounded-lg border border-[#E4EAE5] flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-semibold text-[#315F55]">BTH-2026-1042</span>
                        <span className="text-xs font-medium text-[#26342F]">Paracetamol 500mg</span>
                      </div>
                      <span className="text-[11px] text-[#718079]">Stage: Compression • 71% complete</span>
                    </div>
                    <StatusBadge label="In Progress" tone="warning" />
                  </div>
                  <div className="p-3 rounded-lg border border-[#E4EAE5] flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-semibold text-[#315F55]">QC-2026-0085</span>
                        <span className="text-xs font-medium text-[#26342F]">Dissolution Profile</span>
                      </div>
                      <span className="text-[11px] text-[#718079]">Mean: 91.4% (30 min) • Stage S1 Pass</span>
                    </div>
                    <StatusBadge label="QA Review" tone="info" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Overview */}
      <section id="platform" className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#23473F] tracking-tight">
            Every Critical Operation. One Connected Platform.
          </h2>
          <p className="text-sm sm:text-base text-[#718079] mt-2">
            Purpose-built modules that unify manufacturing execution, laboratory operations, and quality assurance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Factory,
              title: 'Manufacturing & Batch Records',
              items: ['Digital batch production records', 'Manufacturing execution tracking', 'Formula & material traceability', 'Production stage monitoring'],
            },
            {
              icon: ShieldCheck,
              title: 'Quality Management',
              items: ['Quality testing & QA approvals', 'Deviations & root cause analysis', 'CAPA & effectiveness checks', 'Change control workflows'],
            },
            {
              icon: FlaskConical,
              title: 'Laboratory Operations',
              items: ['Sample chain of custody', 'Analytical testing execution', 'Assay & dissolution profiles', 'Stability study schedules'],
            },
            {
              icon: FileText,
              title: 'Document Control',
              items: ['Controlled SOPs & BMRs', 'Strict version control', 'Review & approval lifecycles', 'Electronic record archiving'],
            },
            {
              icon: Cpu,
              title: 'Equipment Management',
              items: ['Equipment & instrument registers', 'Calibration due tracking', 'Laboratory scheduling', 'Maintenance status'],
            },
            {
              icon: History,
              title: 'Compliance & Audit',
              items: ['Chronological audit trails', 'Simulated electronic approvals', 'Data integrity principles', 'Inspection readiness'],
            },
          ].map((block) => {
            const Icon = block.icon;
            return (
              <div
                key={block.title}
                className="bg-white rounded-xl border border-[#E4EAE5] p-6 hover:border-[#54796E] transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EDF4EF] text-[#315F55] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-[#26342F] mb-3">{block.title}</h3>
                <ul className="space-y-2">
                  {block.items.map((item) => (
                    <li key={item} className="text-sm text-[#718079] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#54796E] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Manufacturing Workflow Section */}
      <section id="manufacturing" className="py-16 bg-white border-y border-[#E4EAE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#23473F] tracking-tight">
              From Raw Materials to Approved Product.
            </h2>
            <p className="text-sm sm:text-base text-[#718079] mt-2">
              Select any stage below to inspect the operational activities, responsible teams, and controlled records.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {WORKFLOW_STAGES.map((stage, idx) => {
              const isSelected = activeStage.id === stage.id;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStage(stage)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-all inline-flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#315F55] text-white border-[#315F55]'
                      : 'bg-[#F5F7F5] text-[#26342F] border-[#E4EAE5] hover:border-[#54796E]'
                  }`}
                >
                  <span className={`text-[11px] font-mono ${isSelected ? 'text-[#DDE9E2]' : 'text-[#718079]'}`}>
                    0{idx + 1}
                  </span>
                  {stage.title}
                </button>
              );
            })}
          </div>

          <div className="p-6 rounded-xl bg-[#F5F7F5] border border-[#E4EAE5] grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <span className="text-xs font-medium text-[#315F55] uppercase tracking-wider">Stage Details</span>
              <h3 className="text-lg font-semibold text-[#26342F] mt-1">{activeStage.title}</h3>
              <p className="text-sm text-[#718079] mt-2 leading-relaxed">{activeStage.description}</p>
            </div>
            <div className="space-y-3 border-t md:border-t-0 md:border-l border-[#E4EAE5] pt-4 md:pt-0 md:pl-6">
              <div>
                <span className="text-xs text-[#718079] block">Responsible Team</span>
                <span className="text-sm font-medium text-[#26342F]">{activeStage.team}</span>
              </div>
              <div>
                <span className="text-xs text-[#718079] block">Associated Records</span>
                <span className="text-sm font-medium text-[#315F55]">{activeStage.records}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Compliance Split Section */}
      <section id="quality" className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#23473F] tracking-tight">
              Quality Is Not a Final Check. It's Built Into Every Stage.
            </h2>
            <p className="text-sm sm:text-base text-[#718079] leading-relaxed">
              Every production step, laboratory result, deviation, and document revision is connected. Quality Assurance teams gain immediate visibility into exceptions before batch release.
            </p>
            <ul className="space-y-2.5 pt-2">
              {[
                'Electronic batch record review with exception highlighting',
                'Linked deviations, root cause analysis, and CAPA tracking',
                'Chronological audit trail across all manufacturing and QC events',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-[#26342F]">
                  <CheckCircle2 className="w-4 h-4 text-[#3D8064] mt-0.5 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 bg-white rounded-xl border border-[#E4EAE5] p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#E4EAE5] pb-3">
              <span className="text-xs font-semibold text-[#26342F]">Quality Assurance Control Center</span>
              <span className="text-xs text-[#718079]">Live Demo Preview</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-lg bg-[#F5F7F5] border border-[#E4EAE5] flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#718079] block">Pending QA Approvals</span>
                  <span className="text-lg font-semibold text-[#26342F]">07 Records</span>
                </div>
                <Clock className="w-5 h-5 text-[#B68A48]" />
              </div>
              <div className="p-3.5 rounded-lg bg-[#F5F7F5] border border-[#E4EAE5] flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#718079] block">Active Deviations</span>
                  <span className="text-lg font-semibold text-[#26342F]">03 Open</span>
                </div>
                <AlertTriangle className="w-5 h-5 text-[#B85E59]" />
              </div>
            </div>
            <div className="p-3.5 rounded-lg border border-[#E4EAE5] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-medium text-[#315F55]">SOP-QA-012 (v4.1)</span>
                <StatusBadge label="QA Approval" tone="warning" />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-medium text-[#315F55]">CAPA-2026-004</span>
                <StatusBadge label="Implementation" tone="info" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Analytics Preview */}
      <section id="analytics" className="py-16 bg-white border-y border-[#E4EAE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-[#23473F] tracking-tight">
                Operational & Laboratory Analytics
              </h2>
              <p className="text-sm text-[#718079] mt-1">
                Monitor planned vs. actual batch output, QC pass rates, and deviation trends.
              </p>
            </div>
            <button
              onClick={handleEnterApp}
              className="text-sm font-medium text-[#315F55] hover:text-[#23473F] inline-flex items-center gap-1"
            >
              Open Full Dashboard <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-[#F5F7F5] rounded-xl border border-[#E4EAE5] p-6">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={ANALYTICS_DATA}>
                  <defs>
                    <linearGradient id="plannedGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#315F55" stopOpacity={0.18} />
                      <stop offset="95%" stopColor="#315F55" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#718079" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#718079" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E4EAE5',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Area type="monotone" dataKey="planned" stroke="#54796E" strokeDasharray="4 4" fill="none" name="Planned (k units)" />
                  <Area type="monotone" dataKey="actual" stroke="#315F55" strokeWidth={2} fill="url(#plannedGrad)" name="Actual (k units)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-20 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#23473F] tracking-tight">
          Bring Every Manufacturing Decision Into Focus.
        </h2>
        <p className="text-sm sm:text-base text-[#718079] mt-3 max-w-2xl mx-auto">
          Explore a connected manufacturing and quality environment built around visibility, accountability, and operational precision.
        </p>
        <div className="mt-7">
          <button
            onClick={handleEnterApp}
            className="px-7 py-3.5 text-sm font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg transition-colors inline-flex items-center gap-2 shadow-sm"
          >
            Enter PharmaCore
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="bg-white border-t border-[#E4EAE5] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-[#E4EAE5]">
            <div className="md:col-span-2 space-y-3">
              <Logo size="sm" />
              <p className="text-xs text-[#718079] max-w-sm leading-relaxed">
                An integrated pharmaceutical manufacturing and quality management platform connecting batch production, laboratory operations, quality assurance, documentation, and compliance.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#26342F] uppercase tracking-wider mb-3">Platform</h4>
              <ul className="space-y-2 text-xs text-[#718079]">
                <li><a href="#manufacturing" className="hover:text-[#315F55]">Manufacturing</a></li>
                <li><a href="#quality" className="hover:text-[#315F55]">Quality Management</a></li>
                <li><a href="#analytics" className="hover:text-[#315F55]">Laboratory</a></li>
                <li><a href="#platform" className="hover:text-[#315F55]">Documentation & Compliance</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#26342F] uppercase tracking-wider mb-3">Demonstration</h4>
              <ul className="space-y-2 text-xs text-[#718079]">
                <li>enterprise-demo@pharmacore.example</li>
                <li>Privacy Policy (Demo)</li>
                <li>Terms of Demonstration</li>
              </ul>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#718079]">
            <span>PharmaCore | Pharmaceutical Manufacturing & Quality Management</span>
            <span>© 2026 PharmaCore. Interactive Product Demonstration.</span>
          </div>
        </div>
      </footer>

      <RoleSelectionModal
        isOpen={roleModalOpen}
        onClose={() => setRoleModalOpen(false)}
        onSelectRole={(roleId) => {
          switchRole(roleId);
          navigate('/app/dashboard');
        }}
      />
    </div>
  );
};
