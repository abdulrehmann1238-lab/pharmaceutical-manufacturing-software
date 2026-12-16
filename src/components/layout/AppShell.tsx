import React, { useState, useMemo } from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarClock,
  ClipboardList,
  PackageCheck,
  Warehouse,
  FlaskConical,
  ShieldCheck,
  AlertTriangle,
  CheckSquare,
  GitPullRequest,
  TestTube2,
  Activity,
  Cpu,
  FileText,
  BookOpen,
  History,
  Award,
  Bell,
  Settings,
  Search,
  Plus,
  ChevronLeft,
  ChevronRight,
  Menu,
  Users,
  Compass,
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { usePharma } from '../../context/PharmaContext';
import { RoleSelectionModal } from '../modals/RoleSelectionModal';
import { GuidedDemoDrawer } from '../workflow/GuidedDemoDrawer';

interface NavSection {
  label: string;
  items: { path: string; title: string; icon: React.FC<{ className?: string }> }[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    label: 'OVERVIEW',
    items: [{ path: '/app/dashboard', title: 'Dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'MANUFACTURING',
    items: [
      { path: '/app/production', title: 'Production Planning', icon: CalendarClock },
      { path: '/app/batches', title: 'Batch Records', icon: ClipboardList },
      { path: '/app/products', title: 'Product & Formulas', icon: PackageCheck },
      { path: '/app/materials', title: 'Material Management', icon: Warehouse },
    ],
  },
  {
    label: 'QUALITY MANAGEMENT',
    items: [
      { path: '/app/quality-control', title: 'Quality Control', icon: FlaskConical },
      { path: '/app/quality-assurance', title: 'Quality Assurance', icon: ShieldCheck },
      { path: '/app/deviations', title: 'Deviations', icon: AlertTriangle },
      { path: '/app/capa', title: 'CAPA & Investigations', icon: CheckSquare },
      { path: '/app/change-control', title: 'Change Control', icon: GitPullRequest },
    ],
  },
  {
    label: 'LABORATORY',
    items: [
      { path: '/app/samples', title: 'Sample Management', icon: TestTube2 },
      { path: '/app/stability', title: 'Stability Studies', icon: Activity },
      { path: '/app/equipment', title: 'Equipment & Scheduling', icon: Cpu },
    ],
  },
  {
    label: 'DOCUMENTATION',
    items: [
      { path: '/app/documents', title: 'Document Control', icon: FileText },
      { path: '/app/sops', title: 'Controlled SOPs', icon: BookOpen },
    ],
  },
  {
    label: 'COMPLIANCE',
    items: [
      { path: '/app/audit', title: 'Audit Trail', icon: History },
      { path: '/app/compliance', title: 'Compliance Overview', icon: Award },
    ],
  },
  {
    label: 'SYSTEM',
    items: [
      { path: '/app/notifications', title: 'Notifications', icon: Bell },
      { path: '/app/settings', title: 'Settings', icon: Settings },
    ],
  },
];

export const AppShell: React.FC = () => {
  const {
    currentUser,
    switchRole,
    notifications,
    batches,
    products,
    samples,
    documents,
    deviations,
    equipment,
    setGuidedDemoOpen,
  } = usePharma();
  const location = useLocation();
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const currentTitle = useMemo(() => {
    for (const sec of NAV_SECTIONS) {
      const found = sec.items.find((i) => location.pathname.startsWith(i.path));
      if (found) return found.title;
    }
    return 'Workspace';
  }, [location.pathname]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { id: string; title: string; type: string; path: string }[] = [];

    batches.forEach((b) => {
      if (b.id.toLowerCase().includes(q) || b.productName.toLowerCase().includes(q)) {
        results.push({ id: b.id, title: b.productName, type: 'Batch Record', path: `/app/batches/${b.id}` });
      }
    });
    products.forEach((p) => {
      if (p.id.toLowerCase().includes(q) || p.name.toLowerCase().includes(q)) {
        results.push({ id: p.id, title: p.name, type: 'Product', path: '/app/products' });
      }
    });
    samples.forEach((s) => {
      if (s.id.toLowerCase().includes(q) || s.batchId.toLowerCase().includes(q)) {
        results.push({ id: s.id, title: `${s.sampleType} (${s.batchId})`, type: 'Sample', path: '/app/samples' });
      }
    });
    documents.forEach((d) => {
      if (d.id.toLowerCase().includes(q) || d.title.toLowerCase().includes(q)) {
        results.push({ id: d.id, title: d.title, type: 'Document', path: '/app/documents' });
      }
    });
    deviations.forEach((dv) => {
      if (dv.id.toLowerCase().includes(q) || dv.title.toLowerCase().includes(q)) {
        results.push({ id: dv.id, title: dv.title, type: 'Deviation', path: '/app/deviations' });
      }
    });
    equipment.forEach((eq) => {
      if (eq.id.toLowerCase().includes(q) || eq.name.toLowerCase().includes(q)) {
        results.push({ id: eq.id, title: eq.name, type: 'Equipment', path: '/app/equipment' });
      }
    });

    return results.slice(0, 8);
  }, [searchQuery, batches, products, samples, documents, deviations, equipment]);

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#F0F3F1] border-r border-[#E4EAE5]">
      <div className="h-16 px-4 flex items-center justify-between border-b border-[#E4EAE5] shrink-0">
        {!collapsed ? (
          <button onClick={() => navigate('/')} className="focus:outline-none">
            <Logo size="sm" />
          </button>
        ) : (
          <button onClick={() => navigate('/')} className="mx-auto focus:outline-none">
            <Logo size="sm" showText={false} />
          </button>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex p-1.5 rounded-lg text-[#718079] hover:text-[#26342F] hover:bg-[#DDE9E2]/60 transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-2.5 space-y-5">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            {!collapsed && (
              <div className="px-2.5 mb-1.5 text-[10px] font-semibold tracking-wider text-[#718079] uppercase">
                {section.label}
              </div>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    title={collapsed ? item.title : undefined}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-[#DDE9E2] text-[#23473F] font-semibold'
                          : 'text-[#54635D] hover:bg-[#E4EAE5]/70 hover:text-[#26342F]'
                      } ${collapsed ? 'justify-center' : ''}`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {!collapsed && <span className="truncate">{item.title}</span>}
                    {!collapsed && item.path === '/app/notifications' && unreadCount > 0 && (
                      <span className="ml-auto px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-[#315F55] text-white">
                        {unreadCount}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-[#E4EAE5] shrink-0">
        <button
          onClick={() => setRoleModalOpen(true)}
          className={`w-full flex items-center gap-2.5 p-2 rounded-lg bg-white border border-[#E4EAE5] hover:border-[#54796E] transition-colors text-left ${
            collapsed ? 'justify-center' : ''
          }`}
          title="Switch Demo Role"
        >
          <div className="w-8 h-8 rounded-lg bg-[#315F55] text-white text-xs font-semibold flex items-center justify-center shrink-0">
            {currentUser.avatarInitials}
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[#26342F] truncate">{currentUser.name}</p>
              <p className="text-[11px] text-[#718079] truncate">{currentUser.roleTitle}</p>
            </div>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F5F7F5] text-[#26342F]">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-200 ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        <div className="fixed top-0 left-0 bottom-0 z-30" style={{ width: collapsed ? 72 : 256 }}>
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-[#26342F]/40" onClick={() => setMobileOpen(false)} />
          <div className="relative w-64 max-w-[80vw] h-full z-10">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation */}
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-[#E4EAE5] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#718079] hover:bg-[#EDF4EF]"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs text-[#718079] truncate">
              <span className="hidden sm:inline">PharmaCore</span>
              <span className="hidden sm:inline">/</span>
              <span className="font-semibold text-[#26342F] text-sm truncate">{currentTitle}</span>
            </div>
          </div>

          {/* Global Search */}
          <div className="relative flex-1 max-w-md hidden md:block">
            <Search className="w-4 h-4 text-[#718079] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setTimeout(() => setSearchOpen(false), 180)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              placeholder="Search batches, products, samples, SOPs, equipment..."
              className="w-full pl-9 pr-4 py-1.5 text-xs bg-[#F5F7F5] border border-[#E4EAE5] rounded-lg focus:outline-none focus:bg-white focus:border-[#315F55]"
            />
            {searchOpen && searchQuery.trim() && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-[#E4EAE5] rounded-xl shadow-lg overflow-hidden z-50">
                {searchResults.length === 0 ? (
                  <div className="p-4 text-xs text-[#718079] text-center">No matching records found.</div>
                ) : (
                  <div className="divide-y divide-[#E4EAE5]">
                    {searchResults.map((res) => (
                      <button
                        key={`${res.type}-${res.id}`}
                        onMouseDown={() => {
                          navigate(res.path);
                          setSearchQuery('');
                          setSearchOpen(false);
                        }}
                        className="w-full px-4 py-2.5 text-left hover:bg-[#F5F7F5] flex items-center justify-between"
                      >
                        <div>
                          <span className="text-xs font-mono font-semibold text-[#315F55] mr-2">{res.id}</span>
                          <span className="text-xs text-[#26342F]">{res.title}</span>
                        </div>
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-[#EDF4EF] text-[#315F55]">
                          {res.type}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setGuidedDemoOpen(true)}
              className="px-3 py-1.5 text-xs font-medium text-[#315F55] bg-[#EDF4EF] hover:bg-[#DDE9E2] border border-[#DDE9E2] rounded-lg transition-colors inline-flex items-center gap-1.5"
            >
              <Compass className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Guided Demo</span>
            </button>

            <button
              onClick={() => navigate('/app/production')}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-[#315F55] hover:bg-[#23473F] rounded-lg transition-colors"
              title="Quick Create Production Order"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Order</span>
            </button>

            <button
              onClick={() => navigate('/app/notifications')}
              className="relative p-2 rounded-lg text-[#718079] hover:text-[#26342F] hover:bg-[#F5F7F5] transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#B85E59]" />
              )}
            </button>

            <button
              onClick={() => setRoleModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#54635D] hover:text-[#26342F] hover:bg-[#F5F7F5] rounded-lg border border-[#E4EAE5]"
              title="Switch Demo Role"
            >
              <Users className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Switch Role</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto animate-page-enter">
          <Outlet />
        </main>
      </div>

      <RoleSelectionModal
        isOpen={roleModalOpen}
        onClose={() => setRoleModalOpen(false)}
        onSelectRole={(roleId) => switchRole(roleId)}
      />

      <GuidedDemoDrawer />
    </div>
  );
};
