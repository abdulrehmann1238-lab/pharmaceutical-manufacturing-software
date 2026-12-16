export type RoleId =
  | 'production_manager'
  | 'warehouse_operator'
  | 'qc_analyst'
  | 'qa_manager'
  | 'compliance_officer'
  | 'system_admin';

export interface DemoUser {
  id: string;
  name: string;
  roleId: RoleId;
  roleTitle: string;
  department: string;
  avatarInitials: string;
  description: string;
}

export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export interface BatchStep {
  id: string;
  order: number;
  name: string;
  status: 'Completed' | 'In Progress' | 'Pending';
  startTime?: string;
  endTime?: string;
  operator?: string;
  equipmentId?: string;
  instructions: string;
  expectedRange: string;
  recordedValue?: string;
  notes?: string;
  verifiedBy?: string;
}

export interface BatchMaterialConsumption {
  materialId: string;
  materialName: string;
  supplier: string;
  lotNumber: string;
  requiredQty: string;
  issuedQty: string;
  status: 'Verified' | 'Issued' | 'Pending';
}

export interface BatchRecord {
  id: string;
  productId: string;
  productName: string;
  formulaVersion: string;
  batchSize: string;
  mfgDate: string;
  expiryDate: string;
  currentStage: string;
  assignedOperator: string;
  supervisor: string;
  location: string;
  qaStatus: 'Approved' | 'Pending Approval' | 'In Review' | 'In Progress' | 'Rejected';
  progress: number;
  steps: BatchStep[];
  materials: BatchMaterialConsumption[];
  equipmentIds: string[];
  documentIds: string[];
}

export interface ProductionOrder {
  id: string;
  productId: string;
  productName: string;
  formulaVersion: string;
  batchSize: string;
  plannedStartDate: string;
  line: string;
  manager: string;
  priority: 'High' | 'Normal' | 'Low';
  status: 'Scheduled' | 'In Progress' | 'Completed';
  batchId?: string;
  equipmentIds: string[];
}

export interface Product {
  id: string;
  name: string;
  dosageForm: string;
  strength: string;
  packagingType: string;
  formulaVersion: string;
  status: 'Active' | 'Under Review' | 'Draft';
  description: string;
  sopIds: string[];
  composition: { materialId: string; name: string; qtyPerBatch: string; role: string }[];
  formulaHistory: {
    version: string;
    date: string;
    author: string;
    status: 'Approved' | 'Draft' | 'Superseded';
    notes: string;
  }[];
}

export interface MaterialItem {
  id: string;
  name: string;
  category: 'Raw Material' | 'Excipient' | 'Packaging Material';
  supplier: string;
  lotNumber: string;
  quantity: number;
  unit: string;
  reorderLevel: number;
  receiptDate: string;
  expiryDate: string;
  location: string;
  coaRef: string;
  status: 'Released' | 'Quarantine' | 'Rejected';
  relatedBatches: string[];
}

export interface QCTest {
  id: string;
  sampleId: string;
  productId: string;
  productName: string;
  batchId: string;
  testType:
    | 'Assay'
    | 'Dissolution'
    | 'Identification'
    | 'Content Uniformity'
    | 'Weight Variation'
    | 'Hardness'
    | 'Friability'
    | 'Moisture Content'
    | 'Microbiological Testing';
  analyst: string;
  equipmentId: string;
  specRef: string;
  method: string;
  specRange: string;
  minVal?: number;
  maxVal?: number;
  unit: string;
  observedValue?: string;
  status: 'Pending' | 'In Progress' | 'Submitted for Review' | 'Approved' | 'Failed' | 'Retest Requested';
  dueDate: string;
  notes?: string;
  reviewedBy?: string;
  reviewDate?: string;
  dissolutionPoints?: { timeMin: number; vesselAvg: number; minVessel: number; maxVessel: number }[];
}

export interface QAApprovalItem {
  id: string;
  recordId: string;
  recordType: 'Batch Production Record' | 'QC Test Result' | 'SOP Revision' | 'Deviation' | 'CAPA' | 'Change Control';
  title: string;
  productOrBatch: string;
  submittedBy: string;
  submissionDate: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'Approved' | 'Rejected' | 'Changes Requested';
  approvedBy?: string;
  approvalDate?: string;
  approvalComment?: string;
}

export interface DeviationRecord {
  id: string;
  title: string;
  description: string;
  category: 'Manufacturing' | 'Laboratory' | 'Equipment' | 'Material' | 'Documentation';
  severity: 'Critical' | 'Major' | 'Minor';
  detectionDate: string;
  relatedBatch?: string;
  relatedProduct?: string;
  equipmentId?: string;
  immediateAction: string;
  reportedBy: string;
  assignedInvestigator: string;
  dueDate: string;
  status:
    | 'Deviation Reported'
    | 'Initial Assessment'
    | 'Investigation Assigned'
    | 'Root Cause Analysis'
    | 'CAPA Initiated'
    | 'QA Review'
    | 'Closed';
  rootCause?: string;
  capaId?: string;
  notes: { date: string; user: string; text: string }[];
}

export interface CAPARecord {
  id: string;
  title: string;
  sourceDeviationId: string;
  rootCause: string;
  correctiveAction: string;
  preventiveAction: string;
  owner: string;
  targetDate: string;
  status:
    | 'Open'
    | 'Investigation'
    | 'Action Planning'
    | 'Implementation'
    | 'Effectiveness Verification'
    | 'QA Approval'
    | 'Closed';
  effectivenessNotes?: string;
  comments: { date: string; user: string; text: string }[];
}

export interface ChangeControlRecord {
  id: string;
  title: string;
  description: string;
  category: 'Process' | 'Formula' | 'Equipment' | 'Document' | 'Facility';
  reason: string;
  affectedProducts: string[];
  affectedSOPs: string[];
  riskAssessment: 'Low' | 'Medium' | 'High';
  implementationPlan: string;
  owner: string;
  status:
    | 'Initiated'
    | 'Impact Assessment'
    | 'Department Review'
    | 'QA Approval'
    | 'Implementation'
    | 'Verification'
    | 'Closed';
  createdDate: string;
}

export interface SampleRecord {
  id: string;
  productId: string;
  productName: string;
  batchId: string;
  sampleType: 'Raw Material' | 'In-Process' | 'Finished Product' | 'Stability' | 'Packaging Material';
  collectionDate: string;
  receivedDate: string;
  storageLocation: string;
  storageConditions: string;
  quantity: string;
  assignedAnalyst: string;
  status: 'Received' | 'Awaiting Testing' | 'In Analysis' | 'Completed' | 'Overdue';
  testIds: string[];
}

export interface StabilityStudy {
  id: string;
  productId: string;
  productName: string;
  batchId: string;
  storageCondition: string;
  containerClosure: string;
  startDate: string;
  nextTestingDate: string;
  duration: string;
  status: 'Active' | 'Completed' | 'Attention Required';
  timePoints: {
    label: string;
    scheduledDate: string;
    status: 'Completed' | 'Upcoming' | 'Overdue';
    assayResult?: number;
    dissolutionResult?: number;
    appearance?: string;
  }[];
}

export interface EquipmentItem {
  id: string;
  name: string;
  department: string;
  location: string;
  manufacturer: string;
  model: string;
  serialNumber: string;
  status: 'Available' | 'In Use' | 'Under Maintenance' | 'Calibration Due';
  calibrationDue: string;
  lastMaintenance: string;
  qualificationStatus: 'Qualified (IQ/OQ/PQ)' | 'Re-qualification Due';
}

export interface EquipmentBooking {
  id: string;
  equipmentId: string;
  title: string;
  bookedBy: string;
  date: string;
  startTime: string;
  endTime: string;
  testId?: string;
}

export interface ControlledDocument {
  id: string;
  title: string;
  type:
    | 'Standard Operating Procedure'
    | 'Batch Manufacturing Record'
    | 'Specification'
    | 'Work Instruction'
    | 'Validation Document'
    | 'Analytical Method';
  version: string;
  department: string;
  owner: string;
  lastUpdated: string;
  effectiveDate: string;
  reviewDate: string;
  status: 'Draft' | 'Review' | 'QA Approval' | 'Effective' | 'Periodic Review' | 'Obsolete';
  contentSummary: string;
  sections: { heading: string; body: string }[];
  revisionHistory: { version: string; date: string; author: string; summary: string }[];
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  module: string;
  recordId: string;
  previousValue: string;
  newValue: string;
  reason: string;
  category: 'Manufacturing' | 'Quality' | 'Laboratory' | 'Documentation' | 'System';
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: 'approval' | 'qc' | 'deviation' | 'capa' | 'document' | 'equipment' | 'stability';
  read: boolean;
  targetPath: string;
  recordId?: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone: 'success' | 'warning' | 'danger' | 'info';
}
