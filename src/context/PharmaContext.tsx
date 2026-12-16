import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type {
  DemoUser,
  RoleId,
  Product,
  MaterialItem,
  BatchRecord,
  ProductionOrder,
  QCTest,
  QAApprovalItem,
  DeviationRecord,
  CAPARecord,
  ChangeControlRecord,
  SampleRecord,
  StabilityStudy,
  EquipmentItem,
  EquipmentBooking,
  ControlledDocument,
  AuditEvent,
  AppNotification,
  ToastMessage,
} from '../types';
import {
  DEMO_USERS,
  INITIAL_PRODUCTS,
  INITIAL_MATERIALS,
  INITIAL_BATCHES,
  INITIAL_PRODUCTION_ORDERS,
  INITIAL_QC_TESTS,
  INITIAL_QA_APPROVALS,
  INITIAL_DEVIATIONS,
  INITIAL_CAPAS,
  INITIAL_CHANGE_CONTROLS,
  INITIAL_SAMPLES,
  INITIAL_STABILITY_STUDIES,
  INITIAL_EQUIPMENT,
  INITIAL_BOOKINGS,
  INITIAL_DOCUMENTS,
  INITIAL_AUDIT_EVENTS,
  INITIAL_NOTIFICATIONS,
} from '../data/mockData';

interface PharmaContextValue {
  currentUser: DemoUser;
  switchRole: (roleId: RoleId) => void;
  products: Product[];
  materials: MaterialItem[];
  batches: BatchRecord[];
  productionOrders: ProductionOrder[];
  qcTests: QCTest[];
  qaApprovals: QAApprovalItem[];
  deviations: DeviationRecord[];
  capas: CAPARecord[];
  changeControls: ChangeControlRecord[];
  samples: SampleRecord[];
  stabilityStudies: StabilityStudy[];
  equipment: EquipmentItem[];
  bookings: EquipmentBooking[];
  documents: ControlledDocument[];
  auditEvents: AuditEvent[];
  notifications: AppNotification[];
  toasts: ToastMessage[];
  addToast: (title: string, description?: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
  logAudit: (
    action: string,
    module: string,
    recordId: string,
    previousValue: string,
    newValue: string,
    reason: string,
    category?: AuditEvent['category']
  ) => void;
  // Interactive workflow actions
  createProductionOrder: (order: Omit<ProductionOrder, 'id' | 'status'>) => void;
  completeBatchStep: (batchId: string, stepId: string, recordedValue: string, notes?: string) => void;
  submitBatchForQA: (batchId: string) => void;
  receiveMaterial: (mat: Omit<MaterialItem, 'id' | 'status' | 'relatedBatches'>) => void;
  releaseMaterial: (materialId: string) => void;
  createSample: (sample: Omit<SampleRecord, 'id' | 'testIds'>) => SampleRecord;
  assignSampleAnalyst: (sampleId: string, analyst: string) => void;
  submitQCTestResult: (testId: string, observedValue: string, notes: string, isPass: boolean) => void;
  reviewQCTest: (testId: string, decision: 'Approved' | 'Failed' | 'Retest Requested', comment: string) => void;
  processQAApproval: (approvalId: string, decision: 'Approved' | 'Rejected' | 'Changes Requested', comment: string) => void;
  createDeviation: (dev: Omit<DeviationRecord, 'id' | 'status' | 'notes'>) => DeviationRecord;
  updateDeviationStatus: (devId: string, status: DeviationRecord['status'], note?: string) => void;
  updateCAPAStatus: (capaId: string, status: CAPARecord['status'], comment?: string) => void;
  updateChangeControlStatus: (ccId: string, status: ChangeControlRecord['status']) => void;
  createEquipmentBooking: (booking: Omit<EquipmentBooking, 'id'>) => { ok: boolean; error?: string };
  cancelEquipmentBooking: (bookingId: string) => void;
  approveDocument: (docId: string, comment: string) => void;
  createDocumentDraft: (doc: Omit<ControlledDocument, 'id' | 'revisionHistory' | 'sections'>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetDemoData: () => void;
  guidedDemoOpen: boolean;
  setGuidedDemoOpen: (open: boolean) => void;
  guidedDemoStep: number;
  setGuidedDemoStep: (step: number) => void;
}

const PharmaContext = createContext<PharmaContextValue | undefined>(undefined);

const STORAGE_KEY = 'pharmacore_demo_state_v1';

export const PharmaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<DemoUser>(DEMO_USERS[0]);
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [materials, setMaterials] = useState<MaterialItem[]>(INITIAL_MATERIALS);
  const [batches, setBatches] = useState<BatchRecord[]>(INITIAL_BATCHES);
  const [productionOrders, setProductionOrders] = useState<ProductionOrder[]>(INITIAL_PRODUCTION_ORDERS);
  const [qcTests, setQcTests] = useState<QCTest[]>(INITIAL_QC_TESTS);
  const [qaApprovals, setQaApprovals] = useState<QAApprovalItem[]>(INITIAL_QA_APPROVALS);
  const [deviations, setDeviations] = useState<DeviationRecord[]>(INITIAL_DEVIATIONS);
  const [capas, setCapas] = useState<CAPARecord[]>(INITIAL_CAPAS);
  const [changeControls, setChangeControls] = useState<ChangeControlRecord[]>(INITIAL_CHANGE_CONTROLS);
  const [samples, setSamples] = useState<SampleRecord[]>(INITIAL_SAMPLES);
  const [stabilityStudies] = useState<StabilityStudy[]>(INITIAL_STABILITY_STUDIES);
  const [equipment] = useState<EquipmentItem[]>(INITIAL_EQUIPMENT);
  const [bookings, setBookings] = useState<EquipmentBooking[]>(INITIAL_BOOKINGS);
  const [documents, setDocuments] = useState<ControlledDocument[]>(INITIAL_DOCUMENTS);
  const [auditEvents, setAuditEvents] = useState<AuditEvent[]>(INITIAL_AUDIT_EVENTS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [guidedDemoOpen, setGuidedDemoOpen] = useState(false);
  const [guidedDemoStep, setGuidedDemoStep] = useState(0);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (title: string, description?: string, tone: ToastMessage['tone'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, description, tone }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    },
    []
  );

  const logAudit = useCallback(
    (
      action: string,
      module: string,
      recordId: string,
      previousValue: string,
      newValue: string,
      reason: string,
      category: AuditEvent['category'] = 'System'
    ) => {
      const now = new Date();
      const ts = now.toISOString().replace('T', ' ').slice(0, 19);
      const newEvent: AuditEvent = {
        id: `AUD-2026-${Math.floor(4402 + Math.random() * 5000)}`,
        timestamp: ts,
        user: currentUser.name,
        role: currentUser.roleTitle,
        action,
        module,
        recordId,
        previousValue,
        newValue,
        reason,
        category,
      };
      setAuditEvents((prev) => [newEvent, ...prev]);
    },
    [currentUser]
  );

  const switchRole = useCallback(
    (roleId: RoleId) => {
      const found = DEMO_USERS.find((u) => u.roleId === roleId);
      if (found) {
        setCurrentUser(found);
        addToast(`Switched to ${found.roleTitle}`, `Signed in as ${found.name} (${found.department})`, 'info');
      }
    },
    [addToast]
  );

  const createProductionOrder = useCallback(
    (order: Omit<ProductionOrder, 'id' | 'status'>) => {
      const id = `PO-2026-${Math.floor(415 + Math.random() * 500)}`;
      const batchId = `BTH-2026-${Math.floor(1046 + Math.random() * 500)}`;
      const newOrder: ProductionOrder = {
        ...order,
        id,
        status: 'Scheduled',
        batchId,
      };
      setProductionOrders((prev) => [newOrder, ...prev]);

      const newBatch: BatchRecord = {
        id: batchId,
        productId: order.productId,
        productName: order.productName,
        formulaVersion: order.formulaVersion,
        batchSize: order.batchSize,
        mfgDate: order.plannedStartDate,
        expiryDate: '2029-12-15',
        currentStage: 'Material Dispensing',
        assignedOperator: 'J. Miller',
        supervisor: order.manager,
        location: order.line,
        qaStatus: 'In Progress',
        progress: 14,
        equipmentIds: order.equipmentIds,
        documentIds: ['SOP-MFG-004'],
        materials: [],
        steps: [
          {
            id: 'STP-1',
            order: 1,
            name: 'Material Dispensing',
            status: 'In Progress',
            instructions: 'Weigh all API and excipients per approved formula.',
            expectedRange: '±0.5% target weight',
          },
          {
            id: 'STP-2',
            order: 2,
            name: 'Granulation',
            status: 'Pending',
            instructions: 'Execute granulation per SOP.',
            expectedRange: '180–220 RPM',
          },
          {
            id: 'STP-3',
            order: 3,
            name: 'Compression',
            status: 'Pending',
            instructions: 'Compress tablets to target weight.',
            expectedRange: '±3% target weight',
          },
          {
            id: 'STP-4',
            order: 4,
            name: 'Packaging',
            status: 'Pending',
            instructions: 'Blister pack and verify overprint.',
            expectedRange: '100% vision pass',
          },
        ],
      };
      setBatches((prev) => [newBatch, ...prev]);
      logAudit('Production Order Created', 'Production Planning', id, 'None', `Scheduled (${batchId})`, 'New manufacturing order scheduled.', 'Manufacturing');
      addToast('Production Order Created', `${id} & Batch ${batchId} added to schedule.`, 'success');
    },
    [logAudit, addToast]
  );

  const completeBatchStep = useCallback(
    (batchId: string, stepId: string, recordedValue: string, notes?: string) => {
      setBatches((prev) =>
        prev.map((b) => {
          if (b.id !== batchId) return b;
          const updatedSteps = b.steps.map((s) =>
            s.id === stepId
              ? {
                  ...s,
                  status: 'Completed' as const,
                  endTime: new Date().toISOString().replace('T', ' ').slice(0, 16),
                  recordedValue,
                  notes,
                  verifiedBy: currentUser.name,
                }
              : s
          );
          const nextPendingIdx = updatedSteps.findIndex((s) => s.status === 'Pending');
          if (nextPendingIdx !== -1 && !updatedSteps.some((s) => s.status === 'In Progress')) {
            updatedSteps[nextPendingIdx] = {
              ...updatedSteps[nextPendingIdx],
              status: 'In Progress',
              startTime: new Date().toISOString().replace('T', ' ').slice(0, 16),
              operator: currentUser.name,
            };
          }
          const completedCount = updatedSteps.filter((s) => s.status === 'Completed').length;
          const progress = Math.round((completedCount / updatedSteps.length) * 100);
          const activeStep = updatedSteps.find((s) => s.status === 'In Progress');
          return {
            ...b,
            steps: updatedSteps,
            progress,
            currentStage: activeStep ? activeStep.name : 'QA Review',
          };
        })
      );
      logAudit('Production Step Completed', 'Batch Records', batchId, 'In Progress', `Step ${stepId} Completed (${recordedValue})`, notes || 'Step executed and verified.', 'Manufacturing');
      addToast('Production Step Completed', `Batch ${batchId} progress updated.`, 'success');
    },
    [currentUser.name, logAudit, addToast]
  );

  const submitBatchForQA = useCallback(
    (batchId: string) => {
      const target = batches.find((b) => b.id === batchId);
      setBatches((prev) =>
        prev.map((b) => (b.id === batchId ? { ...b, qaStatus: 'Pending Approval', currentStage: 'QA Review' } : b))
      );
      const newApp: QAApprovalItem = {
        id: `QA-APP-${Math.floor(104 + Math.random() * 800)}`,
        recordId: batchId,
        recordType: 'Batch Production Record',
        title: `Final Batch Release — ${target?.productName ?? batchId}`,
        productOrBatch: `${target?.productName ?? ''} / ${batchId}`,
        submittedBy: currentUser.name,
        submissionDate: new Date().toISOString().slice(0, 10),
        priority: 'High',
        status: 'Pending',
      };
      setQaApprovals((prev) => [newApp, ...prev]);
      logAudit('Batch Submitted for QA Review', 'Batch Records', batchId, 'In Progress', 'Pending Approval', 'Manufacturing documentation complete.', 'Manufacturing');
      addToast('Submitted for QA Review', `${batchId} added to QA Approval Queue.`, 'success');
    },
    [batches, currentUser.name, logAudit, addToast]
  );

  const receiveMaterial = useCallback(
    (mat: Omit<MaterialItem, 'id' | 'status' | 'relatedBatches'>) => {
      const id = `MAT-${Math.floor(100 + Math.random() * 899)}`;
      const newItem: MaterialItem = {
        ...mat,
        id,
        status: 'Quarantine',
        relatedBatches: [],
      };
      setMaterials((prev) => [newItem, ...prev]);
      logAudit('Material Received', 'Material Management', id, 'None', `Quarantine (${mat.quantity} ${mat.unit})`, 'Received into warehouse quarantine pending QC.', 'Manufacturing');
      addToast('Material Received', `${mat.name} (${id}) placed in Quarantine.`, 'info');
    },
    [logAudit, addToast]
  );

  const releaseMaterial = useCallback(
    (materialId: string) => {
      setMaterials((prev) =>
        prev.map((m) => (m.id === materialId ? { ...m, status: 'Released' } : m))
      );
      logAudit('Material Released', 'Material Management', materialId, 'Quarantine', 'Released', 'QC sampling and COA verified.', 'Quality');
      addToast('Material Released', `${materialId} is now available for production.`, 'success');
    },
    [logAudit, addToast]
  );

  const createSample = useCallback(
    (sample: Omit<SampleRecord, 'id' | 'testIds'>): SampleRecord => {
      const id = `SMP-2026-${Math.floor(221 + Math.random() * 700)}`;
      const newSample: SampleRecord = { ...sample, id, testIds: [] };
      setSamples((prev) => [newSample, ...prev]);
      logAudit('Sample Received', 'Sample Management', id, 'None', sample.status, `Sample collected for ${sample.batchId}.`, 'Laboratory');
      addToast('Sample Created', `Sample ${id} logged in laboratory.`, 'success');
      return newSample;
    },
    [logAudit, addToast]
  );

  const assignSampleAnalyst = useCallback(
    (sampleId: string, analyst: string) => {
      setSamples((prev) =>
        prev.map((s) => (s.id === sampleId ? { ...s, assignedAnalyst: analyst, status: 'In Analysis' } : s))
      );
      logAudit('Sample Assigned', 'Sample Management', sampleId, 'Awaiting Testing', `Assigned to ${analyst}`, 'Analyst assigned for testing.', 'Laboratory');
      addToast('Analyst Assigned', `${sampleId} assigned to ${analyst}.`, 'success');
    },
    [logAudit, addToast]
  );

  const submitQCTestResult = useCallback(
    (testId: string, observedValue: string, notes: string, isPass: boolean) => {
      const target = qcTests.find((t) => t.id === testId);
      const nextStatus = isPass ? 'Submitted for Review' : 'Failed';
      setQcTests((prev) =>
        prev.map((t) =>
          t.id === testId ? { ...t, observedValue, notes, status: nextStatus } : t
        )
      );
      if (isPass && target) {
        const newApp: QAApprovalItem = {
          id: `QA-APP-${Math.floor(200 + Math.random() * 700)}`,
          recordId: testId,
          recordType: 'QC Test Result',
          title: `${target.testType} Result Approval — ${target.productName}`,
          productOrBatch: `${target.productName} / ${target.batchId}`,
          submittedBy: currentUser.name,
          submissionDate: new Date().toISOString().slice(0, 10),
          priority: 'High',
          status: 'Pending',
        };
        setQaApprovals((prev) => [newApp, ...prev]);
      }
      logAudit(
        'QC Result Submitted',
        'Quality Control',
        testId,
        target?.status ?? 'In Progress',
        `${nextStatus} (${observedValue}${target?.unit ?? ''})`,
        notes || 'Analytical test result recorded.',
        'Laboratory'
      );
      addToast(
        isPass ? 'QC Results Submitted' : 'Out-of-Specification Alert',
        isPass ? `${testId} submitted for QA review.` : `${testId} failed specification. Investigation recommended.`,
        isPass ? 'success' : 'danger'
      );
    },
    [qcTests, currentUser.name, logAudit, addToast]
  );

  const reviewQCTest = useCallback(
    (testId: string, decision: 'Approved' | 'Failed' | 'Retest Requested', comment: string) => {
      setQcTests((prev) =>
        prev.map((t) =>
          t.id === testId
            ? {
                ...t,
                status: decision,
                reviewedBy: currentUser.name,
                reviewDate: new Date().toISOString().slice(0, 10),
              }
            : t
        )
      );
      logAudit('QC Test Reviewed', 'Quality Control', testId, 'Submitted for Review', decision, comment, 'Quality');
      addToast(`QC Test ${decision}`, `${testId} updated by ${currentUser.name}.`, decision === 'Approved' ? 'success' : 'warning');
    },
    [currentUser.name, logAudit, addToast]
  );

  const processQAApproval = useCallback(
    (approvalId: string, decision: 'Approved' | 'Rejected' | 'Changes Requested', comment: string) => {
      const item = qaApprovals.find((a) => a.id === approvalId);
      setQaApprovals((prev) =>
        prev.map((a) =>
          a.id === approvalId
            ? {
                ...a,
                status: decision,
                approvedBy: currentUser.name,
                approvalDate: new Date().toISOString().slice(0, 10),
                approvalComment: comment,
              }
            : a
        )
      );

      if (item && decision === 'Approved') {
        if (item.recordType === 'Batch Production Record') {
          setBatches((prev) =>
            prev.map((b) => (b.id === item.recordId ? { ...b, qaStatus: 'Approved', progress: 100, currentStage: 'Released' } : b))
          );
        } else if (item.recordType === 'QC Test Result') {
          setQcTests((prev) =>
            prev.map((t) =>
              t.id === item.recordId
                ? { ...t, status: 'Approved', reviewedBy: currentUser.name, reviewDate: new Date().toISOString().slice(0, 10) }
                : t
            )
          );
        } else if (item.recordType === 'SOP Revision') {
          setDocuments((prev) =>
            prev.map((d) => (d.id === item.recordId ? { ...d, status: 'Effective' } : d))
          );
        }
      }

      logAudit(
        `QA ${decision}`,
        'Quality Assurance',
        item?.recordId ?? approvalId,
        'Pending',
        decision,
        comment,
        'Quality'
      );
      addToast(`Record ${decision}`, `${item?.recordId ?? approvalId} marked as ${decision}.`, decision === 'Approved' ? 'success' : 'warning');
    },
    [qaApprovals, currentUser.name, logAudit, addToast]
  );

  const createDeviation = useCallback(
    (dev: Omit<DeviationRecord, 'id' | 'status' | 'notes'>): DeviationRecord => {
      const id = `DEV-2026-${Math.floor(10 + Math.random() * 89)}`;
      const newDev: DeviationRecord = {
        ...dev,
        id,
        status: 'Deviation Reported',
        notes: [{ date: new Date().toISOString().slice(0, 16).replace('T', ' '), user: currentUser.name, text: 'Deviation logged.' }],
      };
      setDeviations((prev) => [newDev, ...prev]);
      logAudit('Deviation Created', 'Deviations', id, 'None', `${dev.severity} - ${dev.category}`, dev.title, 'Quality');
      addToast('Deviation Logged', `${id} created and assigned to ${dev.assignedInvestigator}.`, 'warning');
      return newDev;
    },
    [currentUser.name, logAudit, addToast]
  );

  const updateDeviationStatus = useCallback(
    (devId: string, status: DeviationRecord['status'], note?: string) => {
      setDeviations((prev) =>
        prev.map((d) =>
          d.id === devId
            ? {
                ...d,
                status,
                notes: note
                  ? [...d.notes, { date: new Date().toISOString().slice(0, 16).replace('T', ' '), user: currentUser.name, text: note }]
                  : d.notes,
              }
            : d
        )
      );
      logAudit('Deviation Status Updated', 'Deviations', devId, 'Previous Stage', status, note || 'Workflow stage advanced.', 'Quality');
      addToast('Deviation Updated', `${devId} moved to ${status}.`, 'success');
    },
    [currentUser.name, logAudit, addToast]
  );

  const updateCAPAStatus = useCallback(
    (capaId: string, status: CAPARecord['status'], comment?: string) => {
      setCapas((prev) =>
        prev.map((c) =>
          c.id === capaId
            ? {
                ...c,
                status,
                comments: comment
                  ? [...c.comments, { date: new Date().toISOString().slice(0, 10), user: currentUser.name, text: comment }]
                  : c.comments,
              }
            : c
        )
      );
      logAudit('CAPA Updated', 'CAPA & Investigations', capaId, 'Previous Stage', status, comment || 'CAPA progress updated.', 'Quality');
      addToast('CAPA Updated', `${capaId} is now ${status}.`, 'success');
    },
    [currentUser.name, logAudit, addToast]
  );

  const updateChangeControlStatus = useCallback(
    (ccId: string, status: ChangeControlRecord['status']) => {
      setChangeControls((prev) => prev.map((c) => (c.id === ccId ? { ...c, status } : c)));
      logAudit('Change Control Updated', 'Change Control', ccId, 'Previous Stage', status, 'Stage advanced.', 'Quality');
      addToast('Change Control Updated', `${ccId} moved to ${status}.`, 'success');
    },
    [logAudit, addToast]
  );

  const createEquipmentBooking = useCallback(
    (booking: Omit<EquipmentBooking, 'id'>): { ok: boolean; error?: string } => {
      const eq = equipment.find((e) => e.id === booking.equipmentId);
      if (eq && (eq.status === 'Calibration Due' || eq.status === 'Under Maintenance')) {
        return { ok: false, error: `${eq.id} is currently marked "${eq.status}" and cannot be booked.` };
      }
      const conflict = bookings.find(
        (b) =>
          b.equipmentId === booking.equipmentId &&
          b.date === booking.date &&
          !(booking.endTime <= b.startTime || booking.startTime >= b.endTime)
      );
      if (conflict) {
        return { ok: false, error: `Time slot overlaps with existing booking (${conflict.startTime}–${conflict.endTime}).` };
      }
      const id = `BK-${Math.floor(100 + Math.random() * 899)}`;
      setBookings((prev) => [...prev, { ...booking, id }]);
      logAudit('Equipment Booked', 'Equipment & Scheduling', booking.equipmentId, 'Available', `${booking.date} ${booking.startTime}-${booking.endTime}`, booking.title, 'Laboratory');
      addToast('Equipment Scheduled', `${booking.equipmentId} booked for ${booking.date}.`, 'success');
      return { ok: true };
    },
    [equipment, bookings, logAudit, addToast]
  );

  const cancelEquipmentBooking = useCallback(
    (bookingId: string) => {
      setBookings((prev) => prev.filter((b) => b.id !== bookingId));
      logAudit('Equipment Booking Cancelled', 'Equipment & Scheduling', bookingId, 'Scheduled', 'Cancelled', 'Booking removed by user.', 'Laboratory');
      addToast('Booking Cancelled', `Reservation ${bookingId} removed.`, 'info');
    },
    [logAudit, addToast]
  );

  const approveDocument = useCallback(
    (docId: string, comment: string) => {
      setDocuments((prev) =>
        prev.map((d) =>
          d.id === docId
            ? { ...d, status: 'Effective', effectiveDate: new Date().toISOString().slice(0, 10) }
            : d
        )
      );
      logAudit('Document Approved', 'Document Control', docId, 'QA Approval', 'Effective', comment, 'Documentation');
      addToast('Document Approved', `${docId} is now Effective.`, 'success');
    },
    [logAudit, addToast]
  );

  const createDocumentDraft = useCallback(
    (doc: Omit<ControlledDocument, 'id' | 'revisionHistory' | 'sections'>) => {
      const id = `SOP-NEW-${Math.floor(100 + Math.random() * 899)}`;
      const newDoc: ControlledDocument = {
        ...doc,
        id,
        sections: [{ heading: '1. Purpose & Scope', body: doc.contentSummary }],
        revisionHistory: [{ version: doc.version, date: doc.lastUpdated, author: doc.owner, summary: 'Initial draft created.' }],
      };
      setDocuments((prev) => [newDoc, ...prev]);
      logAudit('Document Draft Created', 'Document Control', id, 'None', `Draft (v${doc.version})`, doc.title, 'Documentation');
      addToast('Draft Created', `${id} added to Document Library.`, 'success');
    },
    [logAudit, addToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setMaterials(INITIAL_MATERIALS);
    setBatches(INITIAL_BATCHES);
    setProductionOrders(INITIAL_PRODUCTION_ORDERS);
    setQcTests(INITIAL_QC_TESTS);
    setQaApprovals(INITIAL_QA_APPROVALS);
    setDeviations(INITIAL_DEVIATIONS);
    setCapas(INITIAL_CAPAS);
    setChangeControls(INITIAL_CHANGE_CONTROLS);
    setSamples(INITIAL_SAMPLES);
    setBookings(INITIAL_BOOKINGS);
    setDocuments(INITIAL_DOCUMENTS);
    setAuditEvents(INITIAL_AUDIT_EVENTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    addToast('Demo Data Reset', 'All records restored to initial demonstration state.', 'info');
  }, [addToast]);

  useEffect(() => {
    // Keep lightweight persistence marker
    localStorage.setItem(STORAGE_KEY, 'active');
  }, []);

  return (
    <PharmaContext.Provider
      value={{
        currentUser,
        switchRole,
        products,
        materials,
        batches,
        productionOrders,
        qcTests,
        qaApprovals,
        deviations,
        capas,
        changeControls,
        samples,
        stabilityStudies,
        equipment,
        bookings,
        documents,
        auditEvents,
        notifications,
        toasts,
        addToast,
        dismissToast,
        logAudit,
        createProductionOrder,
        completeBatchStep,
        submitBatchForQA,
        receiveMaterial,
        releaseMaterial,
        createSample,
        assignSampleAnalyst,
        submitQCTestResult,
        reviewQCTest,
        processQAApproval,
        createDeviation,
        updateDeviationStatus,
        updateCAPAStatus,
        updateChangeControlStatus,
        createEquipmentBooking,
        cancelEquipmentBooking,
        approveDocument,
        createDocumentDraft,
        markNotificationRead,
        markAllNotificationsRead,
        resetDemoData,
        guidedDemoOpen,
        setGuidedDemoOpen,
        guidedDemoStep,
        setGuidedDemoStep,
      }}
    >
      {children}
    </PharmaContext.Provider>
  );
};

export function usePharma(): PharmaContextValue {
  const ctx = useContext(PharmaContext);
  if (!ctx) throw new Error('usePharma must be used within PharmaProvider');
  return ctx;
}
