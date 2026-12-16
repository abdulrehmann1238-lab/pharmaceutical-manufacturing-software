import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PharmaProvider, usePharma } from './context/PharmaContext';
import { LoadingScreen } from './components/common/LoadingScreen';
import { ToastContainer } from './components/common/ToastContainer';
import { LandingPage } from './pages/landing/LandingPage';
import { AppShell } from './components/layout/AppShell';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { ProductionPlanningPage } from './pages/production/ProductionPlanningPage';
import { BatchRecordsPage } from './pages/batches/BatchRecordsPage';
import { BatchDetailPage } from './pages/batches/BatchDetailPage';
import { ProductsPage } from './pages/products/ProductsPage';
import { MaterialsPage } from './pages/materials/MaterialsPage';
import { QualityControlPage } from './pages/quality-control/QualityControlPage';
import { QualityAssurancePage } from './pages/quality-assurance/QualityAssurancePage';
import { DeviationsPage } from './pages/deviations/DeviationsPage';
import { CAPAPage } from './pages/capa/CAPAPage';
import { ChangeControlPage } from './pages/change-control/ChangeControlPage';
import { SamplesPage } from './pages/samples/SamplesPage';
import { StabilityPage } from './pages/stability/StabilityPage';
import { EquipmentPage } from './pages/equipment/EquipmentPage';
import { DocumentsPage } from './pages/documents/DocumentsPage';
import { AuditTrailPage } from './pages/audit/AuditTrailPage';
import { CompliancePage } from './pages/compliance/CompliancePage';
import { NotificationsPage } from './pages/notifications/NotificationsPage';
import { SettingsPage } from './pages/settings/SettingsPage';

const AppContent: React.FC = () => {
  const { toasts, dismissToast } = usePharma();
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/app" element={<AppShell />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="production" element={<ProductionPlanningPage />} />
          <Route path="batches" element={<BatchRecordsPage />} />
          <Route path="batches/:id" element={<BatchDetailPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="materials" element={<MaterialsPage />} />
          <Route path="quality-control" element={<QualityControlPage />} />
          <Route path="quality-assurance" element={<QualityAssurancePage />} />
          <Route path="deviations" element={<DeviationsPage />} />
          <Route path="capa" element={<CAPAPage />} />
          <Route path="change-control" element={<ChangeControlPage />} />
          <Route path="samples" element={<SamplesPage />} />
          <Route path="stability" element={<StabilityPage />} />
          <Route path="equipment" element={<EquipmentPage />} />
          <Route path="documents" element={<DocumentsPage />} />
          <Route path="sops" element={<DocumentsPage />} />
          <Route path="audit" element={<AuditTrailPage />} />
          <Route path="compliance" element={<CompliancePage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <PharmaProvider>
        <AppContent />
      </PharmaProvider>
    </BrowserRouter>
  );
}

export default App;
