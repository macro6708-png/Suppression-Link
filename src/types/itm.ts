export type ReportType =
  | 'wet'
  | 'dry'
  | 'preaction_deluge'
  | 'standpipe_hose'
  | 'water_spray'
  | 'water_mist'
  | 'foam_water'
  | 'private_mains'
  | 'hydrant_flow'
  | 'water_tanks'
  | 'hazard_eval'
  | 'cert_aboveground'
  | 'cert_underground'
  | 'pump_weekly_insp'
  | 'pump_weekly_test'
  | 'pump_monthly'
  | 'pump_quarterly'
  | 'pump_semiannual'
  | 'pump_annual'
  | 'pump_performance'
  | 'pump_troubles';

export type ReportCategory =
  | 'Sprinkler & Standpipe'
  | 'Special Suppression'
  | 'Water Supply & Tanks'
  | 'Fire Pumps'
  | 'Certificates & Evaluation';

export type InspectionFrequency =
  | 'Daily'
  | 'Weekly'
  | 'Monthly'
  | 'Quarterly'
  | 'Semiannual'
  | 'Annually'
  | 'Five Years'
  | 'Other';

export type ItemAnswer = 'yes' | 'no' | 'na';

export type DeficiencySeverity = 'non-critical' | 'critical' | 'impairment';

export interface InlineReadingSpec {
  key: string;
  label: string;
  unit: string;
  unitSuffix?: string;
  position: 'inline' | 'below' | 'above';
}

export interface ItmChecklistItem {
  id: string;
  label: string;
  actionLabel?: string;
  readings?: InlineReadingSpec[];
  isMainDrainDiffCheck?: boolean;
  mainDrainStaticKey?: string;
  mainDrainResidualKey?: string;
}

export interface ItmSubsection {
  id: string;
  title?: string;
  headerReadings?: InlineReadingSpec[];
  items: ItmChecklistItem[];
}

export interface ItmSection {
  id: string;
  title: string;
  frequency: InspectionFrequency;
  applicableFrequencies: InspectionFrequency[];
  subsections: ItmSubsection[];
}

export interface ValveLogRow {
  date: string;
  inspector: string;
  valvesSealed: string;
  gauges: string;
  alarmValveOk: string;
  dryAirStatic: string;
  dryWaterStatic: string;
  preactionAirStatic: string;
  preactionWaterStatic: string;
  delugeWaterPressure: string;
  noteRef: string;
}

export interface SixMonthLogData {
  period: string;
  year: string;
  system: string;
  location: string;
  rows: ValveLogRow[];
  notes: string;
}

export interface CustomFormData {
  fields: Record<string, string>;
  tables: Record<string, Record<string, string>[]>;
}

export interface UserProfile {
  uid: string;
  inspectorName: string;
  contractorName: string;
  contractorAddress: string;
  licenseNo: string;
  companyLogoText: string;
  companyLogoData?: string;
  updatedAt?: unknown;
}

export interface PropertyRecord {
  id: string;
  ownerId: string;
  name: string;
  address: string;
  phone: string;
  contractNo: string;
  riserLabel: string;
  baselineStaticPsi: number;
  baselineResidualPsi: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface InspectionReport {
  id: string;
  ownerId: string;
  reportType: ReportType;
  propertyId: string;
  propertyName: string;
  propertyAddress: string;
  propertyPhone: string;
  inspectorName: string;
  contractNo: string;
  inspectionDate: string;
  frequencies: InspectionFrequency[];
  answers: Record<string, ItemAnswer>;
  readings: Record<string, string>;
  deficiencyNotes: Record<string, string>;
  comments: string;
  sixMonthLog?: SixMonthLogData;
  customData?: CustomFormData;
  signatureData: string;
  signatureDate: string;
  contractorName: string;
  contractorAddress: string;
  licenseNo: string;
  status: 'draft' | 'completed';
  yesCount: number;
  noCount: number;
  naCount: number;
  totalItems: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface DeficiencyRecord {
  id: string;
  ownerId: string;
  inspectionId: string;
  propertyName: string;
  itemId: string;
  sectionTitle: string;
  itemLabel: string;
  severity: DeficiencySeverity;
  notes: string;
  status: 'open' | 'resolved';
  resolutionNotes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type WorkspaceTab =
  | 'reports'
  | 'dashboard'
  | 'inspection'
  | 'properties'
  | 'deficiencies'
  | 'report'
  | 'settings';
