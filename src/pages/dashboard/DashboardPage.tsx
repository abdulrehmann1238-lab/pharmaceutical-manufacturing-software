import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Factory,
  ShieldCheck,
  FlaskConical,
  AlertTriangle,
  PackageCheck,
  FileText,
  ArrowUpRight,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { usePharma } from '../../context/PharmaContext';
import { StatusBadge } from '../../components/common/StatusBadge';

const PROD_DATA_7D = [
  { label: 'Dec 11', planned: 420, actual: 412 },
  { label: 'Dec 12', planned: 450, actual: 448 },
  { label: 'Dec 13', planned: 480, actual: 470 },
  { label: 'Dec 14', planned: 460, actual: 462 },
  { label: 'Dec 15', planned: 510, actual: 504 },
  { label: 'Dec 16', planned: 520, actual: 518 },
  { label: 'Dec 17', planned: 490, actual: 485 },
];

const PROD_DATA_30D = [
  { label: 'Wk 1', planned: 1950, actual: 1920 },
  { label: 'Wk 2', planned: 2100, actual: 2085 },
  { label: 'Wk 3', planned: 2250, actual: 2210 },
  { label: 'Wk 4', planned: 2400, actual: 2380 },
];

const PROD_DATA_90D = [
  { label: 'Oct', planned: 8200, actual: 8050 },
  { label: 'Nov', planned: 8600, actual: 8540 },
  { label: 'Dec', planned: 9100, actual: 8990 },
];

export const DashboardPage: React.FC = () => {
  const {
    currentUser,
    batches,
    qaApprovals,
    qcTests,
    deviations,
    documents,
    auditEvents,
  } = usePharma();
  const navigate = useNavigate();

  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('7d');
  const [department, setDepartment] = useState('All Departments');

  const pendingQA = qaApprovals.filter((a) => a.status === 'Pending').length;
  const activeQC = qcTests.filter((t) => t.status === 'In Progress' || t.status === 'Pending').length;
  const openDevs = deviations.filter((d) => d.status !== 'Closed').length;
  const awaitingRelease = batches.filter((b) => b.qaStatus === 'Pending Approval' || b.qaStatus === 'In Review').length;
  const docsDue = documents.filter((d) => d.status !== 'Effective').length;

  const chartData = timeframe === '7d' ? PROD_DATA_7D : timeframe === '30d' ? PROD_DATA_30D : PROD_DATA_90D;

  const kpis = [
    {
      label: 'Active Production Batches',
      value: String(batches.length + 20).padStart(2, '0'),
      sub: '+8.2% vs last month',
      icon: Factory,
      path: '/app/batches',
      tone: 'text-[#315F55] bg-[#EDF4EF]',
    },
    {
      label: 'Pending QA Approvals',
      value: String(pendingQA + 4).padStart(2, '0'),
      sub: 'Awaiting review',
      icon: ShieldCheck,
      path: '/app/quality-assurance',
      tone: 'text-[#8F682B] bg-[#FAF3E6]',
    },
    {
      label: 'QC Tests in Progress',
      value: String(activeQC + 16).padStart(2, '0'),
      sub: 'Laboratory workload',
      icon: FlaskConical,
      path: '/app/quality-control',
      tone: 'text-[#48687A] bg-[#EEF3F6]',
    },
    {
      label: 'Active Deviations',
      value: String(openDevs).padStart(2, '0'),
      sub: 'Requires attention',
      icon: AlertTriangle,
      path: '/app/deviations',
      tone: 'text-[#994642] bg-[#FBEEED]',
    },
    {
      label: 'Batches Awaiting Release',
      value: String(awaitingRelease + 3).padStart(2, '0'),
      sub: 'Quality release pending',
      icon: PackageCheck,
      path: '/app/batches',
      tone: 'text-[#315F55] bg-[#EDF4EF]',
    },
    {
      label: 'Document Reviews Due',
      value: String(docsDue + 11).padStart(2, '0'),
      sub: 'Scheduled reviews',
      icon: FileText,
      path: '/app/documents',
      tone: 'text-[#54635D] bg-[#F0F3F1]',
    },
  ];

  const firstName = currentUser.name.split(' ')[0] === 'Dr.' ? currentUser.name.split(' ')[1] : currentUser.name.split(' ')[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#23473F] tracking-tight">
            Good morning, {firstName}.
          </h1>
          <p className="text-sm text-[#718079] mt-0.5">
            Here's what's happening across your manufacturing and quality operations.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            aria-label="Filter by department"
            className="px-3 py-1.5 text-xs font-medium bg-white border border-[#E4EAE5] rounded-lg text-[#26342F] focus:outline-none focus:border-[#315F55]"
          >
            <option>All Departments</option>
            <option>Solid Dosage Manufacturing</option>
            <option>Analytical Laboratory</option>
            <option>Quality Assurance</option>
          </select>
          <span className="px-3 py-1.5 text-xs font-medium bg-white border border-[#E4EAE5] rounded-lg text-[#718079]">
            Dec 17, 2026
          </span>
        </div>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              onClick={() => navigate(kpi.path)}
              className="group text-left bg-white p-4 rounded-xl border border-[#E4EAE5] hover:border-[#54796E] transition-all flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${kpi.tone}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#718079] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-[#26342F] tracking-tight">{kpi.value}</div>
                <div className="text-xs font-medium text-[#26342F] mt-0.5">{kpi.label}</div>
                <div className="text-[11px] text-[#718079] mt-0.5">{kpi.sub}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white rounded-xl border border-[#E4EAE5] p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[#26342F]">Production Overview</h2>
              <p className="text-xs text-[#718079]">Planned vs. Actual output (thousands of units)</p>
            </div>
            <div className="inline-flex rounded-lg bg-[#F5F7F5] p-0.5 border border-[#E4EAE5] self-start">
              {(['7d', '30d', '90d'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                    timeframe === tf ? 'bg-white text-[#23473F] shadow-xs' : 'text-[#718079] hover:text-[#26342F]'
                  }`}
                >
                  {tf === '7d' ? '7 Days' : tf === '30d' ? '30 Days' : '90 Days'}
                </button>
              ))}
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="dashActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#315F55" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#315F55" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E4EAE5" vertical={false} />
                <XAxis dataKey="label" stroke="#718079" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#718079" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E4EAE5',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="planned" stroke="#54796E" strokeDasharray="4 4" fill="none" name="Planned" />
                <Area type="monotone" dataKey="actual" stroke="#315F55" strokeWidth={2} fill="url(#dashActual)" name="Actual" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quality Performance */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-[#E4EAE5] p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#26342F]">Quality Performance</h2>
            <p className="text-xs text-[#718079] mb-5">Key compliance & release metrics</p>

            <div className="space-y-4">
              {[
                { label: 'Batch Approval Rate', value: '96.8%', pct: 96.8, color: 'bg-[#3D8064]' },
                { label: 'QC Pass Rate', value: '98.4%', pct: 98.4, color: 'bg-[#315F55]' },
                { label: 'CAPA Completion Rate', value: '88.0%', pct: 88, color: 'bg-[#54796E]' },
              ].map((m) => (
                <div key={m.label}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-medium text-[#26342F]">{m.label}</span>
                    <span className="font-semibold text-[#23473F]">{m.value}</span>
                  </div>
                  <div className="w-full h-2 bg-[#EDF4EF] rounded-full overflow-hidden">
                    <div className={`h-full ${m.color} rounded-full`} style={{ width: `${m.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E4EAE5] flex items-center justify-between">
            <div>
              <span className="text-xs text-[#718079] block">Open Deviations</span>
              <span className="text-lg font-semibold text-[#26342F]">{openDevs} Active</span>
            </div>
            <button
              onClick={() => navigate('/app/deviations')}
              className="px-3 py-1.5 text-xs font-medium text-[#315F55] bg-[#EDF4EF] hover:bg-[#DDE9E2] rounded-lg transition-colors"
            >
              View Deviations
            </button>
          </div>
        </div>
      </div>

      {/* Recent Batch Activity */}
      <div className="bg-white rounded-xl border border-[#E4EAE5] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E4EAE5] flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#26342F]">Recent Batch Activity</h2>
            <p className="text-xs text-[#718079]">Click any batch to open its electronic Batch Manufacturing Record</p>
          </div>
          <button
            onClick={() => navigate('/app/batches')}
            className="text-xs font-medium text-[#315F55] hover:text-[#23473F]"
          >
            View All Batches →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E4EAE5] bg-[#FAFBFA] text-[11px] font-semibold text-[#718079] uppercase tracking-wider">
                <th className="py-3 px-5">Batch ID</th>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">Production Stage</th>
                <th className="py-3 px-4">Progress</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-5">Responsible</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EAE5] text-xs">
              {batches.map((b) => (
                <tr
                  key={b.id}
                  onClick={() => navigate(`/app/batches/${b.id}`)}
                  className="hover:bg-[#F5F7F5] cursor-pointer transition-colors"
                >
                  <td className="py-3.5 px-5 font-mono font-semibold text-[#315F55]">{b.id}</td>
                  <td className="py-3.5 px-4 font-medium text-[#26342F]">{b.productName}</td>
                  <td className="py-3.5 px-4 text-[#718079]">{b.currentStage}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-[#EDF4EF] rounded-full overflow-hidden">
                        <div className="h-full bg-[#315F55] rounded-full" style={{ width: `${b.progress}%` }} />
                      </div>
                      <span className="text-[11px] font-medium text-[#26342F]">{b.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge label={b.qaStatus} />
                  </td>
                  <td className="py-3.5 px-5 text-[#718079]">{b.supervisor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pending Actions & Activity Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-[#E4EAE5] p-5">
          <h2 className="text-sm font-semibold text-[#26342F] mb-1">Pending Actions</h2>
          <p className="text-xs text-[#718079] mb-4">Operational tasks requiring your attention</p>
          <div className="space-y-2.5">
            {[
              { title: 'Approve batch production record (BTH-2026-1045)', path: '/app/quality-assurance', tag: 'QA Release' },
              { title: 'Review analytical test results (QC-2026-0085)', path: '/app/quality-control', tag: 'QC Lab' },
              { title: 'Complete deviation investigation (DEV-2026-008)', path: '/app/deviations', tag: 'Deviation' },
              { title: 'Review SOP revision (SOP-QA-012 v4.1)', path: '/app/documents', tag: 'Document' },
              { title: 'Approve CAPA effectiveness check (CAPA-2026-003)', path: '/app/capa', tag: 'CAPA' },
            ].map((task) => (
              <button
                key={task.title}
                onClick={() => navigate(task.path)}
                className="w-full p-3 rounded-lg border border-[#E4EAE5] hover:border-[#54796E] hover:bg-[#F5F7F5] transition-colors flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Clock className="w-4 h-4 text-[#B68A48] shrink-0" />
                  <span className="text-xs font-medium text-[#26342F] truncate">{task.title}</span>
                </div>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-[#EDF4EF] text-[#315F55] shrink-0 ml-2">
                  {task.tag}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#E4EAE5] p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[#26342F]">Activity Timeline</h2>
              <p className="text-xs text-[#718079]">Recent operational & quality events</p>
            </div>
            <button
              onClick={() => navigate('/app/audit')}
              className="text-xs font-medium text-[#315F55] hover:text-[#23473F]"
            >
              Full Audit Trail →
            </button>
          </div>
          <div className="space-y-3.5">
            {auditEvents.slice(0, 5).map((ev) => (
              <div key={ev.id} className="flex items-start gap-3 text-xs">
                <CheckCircle2 className="w-4 h-4 text-[#3D8064] mt-0.5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[#26342F]">{ev.action}</span>
                    <span className="text-[11px] text-[#718079] shrink-0">{ev.timestamp.slice(11, 16)}</span>
                  </div>
                  <p className="text-[#718079] mt-0.5 truncate">
                    {ev.user} • <span className="font-mono text-[#315F55]">{ev.recordId}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
