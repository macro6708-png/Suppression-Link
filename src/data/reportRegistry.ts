import { InspectionFrequency, ReportCategory, ReportType } from '../types/itm';

export type LogVariant =
  | 'six_month_standard'
  | 'standpipe_prv_and_weekly'
  | 'water_spray_weekly'
  | 'water_mist_weekly'
  | 'foam_water_monthly'
  | 'none';

export type ReportLayoutMode =
  | 'checklist'
  | 'hydrant_flow'
  | 'hazard_eval'
  | 'cert_aboveground'
  | 'cert_underground'
  | 'pump_performance'
  | 'pump_troubles';

export interface ReportMetadata {
  id: ReportType;
  formCode: string;
  standardBadge: string;
  title: string;
  shortTitle: string;
  printTitle: string;
  subtitle: string;
  category: ReportCategory;
  description: string;
  layoutMode: ReportLayoutMode;
  hasGeneralSheet?: boolean;
  hasActionColumn?: boolean;
  showFrequencySelector?: boolean;
  frequencyOptions?: InspectionFrequency[];
  logVariant: LogVariant;
  controllerNotice?: string;
}

export const REPORT_CATEGORIES: ReportCategory[] = [
  'Sprinkler & Standpipe',
  'Special Suppression',
  'Water Supply & Tanks',
  'Fire Pumps',
  'Certificates & Evaluation',
];

export const ALL_REPORT_TYPES: ReportType[] = [
  'wet',
  'dry',
  'preaction_deluge',
  'standpipe_hose',
  'water_spray',
  'water_mist',
  'foam_water',
  'private_mains',
  'hydrant_flow',
  'water_tanks',
  'hazard_eval',
  'cert_aboveground',
  'cert_underground',
  'pump_weekly_insp',
  'pump_weekly_test',
  'pump_monthly',
  'pump_quarterly',
  'pump_semiannual',
  'pump_annual',
  'pump_performance',
  'pump_troubles',
];

export const REPORT_METADATA: Record<ReportType, ReportMetadata> = {
  wet: {
    id: 'wet',
    formCode: 'Form 25-01',
    standardBadge: 'NFPA 25',
    title: 'Wet Pipe Sprinkler Systems ITM',
    shortTitle: 'Wet Pipe Report',
    printTitle: 'WET PIPE SPRINKLER SYSTEMS INSPECTION, TESTING, AND MAINTENANCE',
    subtitle: 'NFPA 25 · WET PIPE SPRINKLER STANDARDS',
    category: 'Sprinkler & Standpipe',
    description:
      'Daily, weekly, monthly, quarterly, annual, and 5-year wet pipe sprinkler inspection with 6-month valve & gauge log.',
    layoutMode: 'checklist',
    showFrequencySelector: true,
    frequencyOptions: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    logVariant: 'six_month_standard',
  },
  dry: {
    id: 'dry',
    formCode: 'Form 25-02',
    standardBadge: 'NFPA 25',
    title: 'Dry Pipe Sprinkler Systems ITM',
    shortTitle: 'Dry System Report',
    printTitle: 'DRY PIPE SPRINKLER SYSTEMS INSPECTION, TESTING, AND MAINTENANCE',
    subtitle: 'NFPA 25 · DRY PIPE SPRINKLER STANDARDS',
    category: 'Sprinkler & Standpipe',
    description:
      'Dry pipe valve enclosures, air/nitrogen pressure supervision, trip testing, and 6-month valve & gauge log.',
    layoutMode: 'checklist',
    showFrequencySelector: true,
    frequencyOptions: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    logVariant: 'six_month_standard',
  },
  preaction_deluge: {
    id: 'preaction_deluge',
    formCode: 'Form 25-03',
    standardBadge: 'NFPA 25',
    title: 'Preaction/Deluge Sprinkler Systems ITM',
    shortTitle: 'Preaction / Deluge',
    printTitle: 'PREACTION/DELUGE SPRINKLER SYSTEMS INSPECTION, TESTING, AND MAINTENANCE',
    subtitle: 'NFPA 25 · PREACTION & DELUGE STANDARDS',
    category: 'Sprinkler & Standpipe',
    description:
      'Preaction and deluge valve checks, priming water, full-flow trip testing, and 6-month valve & gauge log.',
    layoutMode: 'checklist',
    showFrequencySelector: true,
    frequencyOptions: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    logVariant: 'six_month_standard',
  },
  standpipe_hose: {
    id: 'standpipe_hose',
    formCode: 'Form 25-04',
    standardBadge: 'NFPA 25',
    title: 'Standpipe and Hose Systems ITM',
    shortTitle: 'Standpipe & Hose',
    printTitle: 'STANDPIPE AND HOSE SYSTEMS INSPECTION, TESTING, AND MAINTENANCE',
    subtitle: 'NFPA 25 · STANDPIPE & HOSE STANDARDS',
    category: 'Sprinkler & Standpipe',
    description:
      'Hose connections, cabinets, PRV partial/full flow tables, hydrostatic testing, and weekly valve seal log.',
    layoutMode: 'checklist',
    showFrequencySelector: true,
    frequencyOptions: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    logVariant: 'standpipe_prv_and_weekly',
  },
  water_spray: {
    id: 'water_spray',
    formCode: 'Form 25-05',
    standardBadge: 'NFPA 25',
    title: 'Water Spray Systems ITM',
    shortTitle: 'Water Spray',
    printTitle: 'WATER SPRAY SYSTEMS INSPECTION, TESTING, AND MAINTENANCE',
    subtitle: 'NFPA 25 · FIXED WATER SPRAY STANDARDS',
    category: 'Special Suppression',
    description:
      'Fixed water spray nozzles, strainers, deluge valves, operational flow tests, and 6-month weekly log.',
    layoutMode: 'checklist',
    showFrequencySelector: true,
    frequencyOptions: [
      'Daily',
      'Weekly',
      'Monthly',
      'Quarterly',
      'Semiannual',
      'Annually',
      'Five Years',
    ],
    logVariant: 'water_spray_weekly',
  },
  water_mist: {
    id: 'water_mist',
    formCode: 'Form 25-06',
    standardBadge: 'NFPA 25',
    title: 'Water Mist Systems ITM',
    shortTitle: 'Water Mist',
    printTitle: 'WATER MIST SYSTEMS INSPECTION, TESTING, AND MAINTENANCE',
    subtitle: 'NFPA 25 · WATER MIST SYSTEM STANDARDS',
    category: 'Special Suppression',
    description:
      'General system cover sheet, twin-fluid and high-pressure water mist checks, and 6-month tank & air log.',
    layoutMode: 'checklist',
    hasGeneralSheet: true,
    showFrequencySelector: true,
    frequencyOptions: [
      'Daily',
      'Weekly',
      'Monthly',
      'Quarterly',
      'Semiannual',
      'Annually',
      'Five Years',
    ],
    logVariant: 'water_mist_weekly',
  },
  foam_water: {
    id: 'foam_water',
    formCode: 'Form 25-07',
    standardBadge: 'NFPA 25',
    title: 'Foam-Water Sprinkler Systems ITM',
    shortTitle: 'Foam-Water',
    printTitle: 'FOAM-WATER SPRINKLER SYSTEMS INSPECTION, TESTING, AND MAINTENANCE',
    subtitle: 'NFPA 25 · FOAM-WATER SPRINKLER STANDARDS',
    category: 'Special Suppression',
    description:
      'General system cover sheet, proportioners, foam concentrate sampling, and 1-year monthly inspection log.',
    layoutMode: 'checklist',
    hasGeneralSheet: true,
    showFrequencySelector: true,
    frequencyOptions: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    logVariant: 'foam_water_monthly',
  },
  private_mains: {
    id: 'private_mains',
    formCode: 'Form 25-08',
    standardBadge: 'NFPA 25',
    title: 'Private Fire Service Mains ITM',
    shortTitle: 'Private Fire Mains',
    printTitle: 'PRIVATE FIRE SERVICE MAINS INSPECTION, TESTING, AND MAINTENANCE',
    subtitle: 'NFPA 25 · PRIVATE FIRE SERVICE MAINS',
    category: 'Water Supply & Tanks',
    description:
      'Exposed piping, hydrants, monitor nozzles, main line strainers, and underground valve inspections.',
    layoutMode: 'checklist',
    showFrequencySelector: true,
    frequencyOptions: ['Weekly', 'Monthly', 'Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    logVariant: 'none',
  },
  hydrant_flow: {
    id: 'hydrant_flow',
    formCode: 'Form 25-09',
    standardBadge: 'NFPA 25 / 291',
    title: 'Private Fire Service Mains Hydrant Flow Test Report',
    shortTitle: 'Hydrant Flow Test',
    printTitle: 'PRIVATE FIRE SERVICE MAINS HYDRANT FLOW TEST REPORT',
    subtitle: 'NFPA 25 / NFPA 291 · HYDRANT FLOW & N^1.85 GRAPH',
    category: 'Water Supply & Tanks',
    description:
      'Pitot flow test calculator, projected GPM at 20 psi residual, and N^1.85 hydraulic water supply curve.',
    layoutMode: 'hydrant_flow',
    showFrequencySelector: false,
    logVariant: 'none',
  },
  water_tanks: {
    id: 'water_tanks',
    formCode: 'Form 25-10',
    standardBadge: 'NFPA 25',
    title: 'Water Storage Tanks Inspection',
    shortTitle: 'Water Storage Tanks',
    printTitle: 'WATER STORAGE TANKS INSPECTION',
    subtitle: 'NFPA 25 · WATER STORAGE TANK STANDARDS',
    category: 'Water Supply & Tanks',
    description:
      'Tank water temperature, level alarms, heating equipment, exterior structure, and 5-year interior inspection.',
    layoutMode: 'checklist',
    showFrequencySelector: true,
    frequencyOptions: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    logVariant: 'none',
  },
  hazard_eval: {
    id: 'hazard_eval',
    formCode: 'Form 25-11',
    standardBadge: 'NFPA 25',
    title: 'Fire Sprinkler System Hazard Evaluation',
    shortTitle: 'Hazard Evaluation',
    printTitle: 'FIRE SPRINKLER SYSTEM HAZARD EVALUATION',
    subtitle: 'NFPA 25 · OCCUPANCY & STORAGE HAZARD EVALUATION',
    category: 'Certificates & Evaluation',
    description:
      'Occupancy & commodity hazard classification, Areas 1–5 evaluation matrix, and unsprinklered areas review.',
    layoutMode: 'hazard_eval',
    showFrequencySelector: false,
    logVariant: 'none',
  },
  cert_aboveground: {
    id: 'cert_aboveground',
    formCode: 'Form 25-12',
    standardBadge: 'NFPA 13 / 25',
    title: "Contractor's Material & Test Certificate (Aboveground)",
    shortTitle: 'Cert: Aboveground',
    printTitle: "CONTRACTOR'S MATERIAL AND TEST CERTIFICATE FOR ABOVEGROUND PIPING",
    subtitle: 'NFPA 13 / NFPA 25 · ABOVEGROUND ACCEPTANCE TEST',
    category: 'Certificates & Evaluation',
    description:
      'Acceptance certificate for aboveground piping: hydrostatic tests, alarms, dry/deluge trip tests, and dual sign-off.',
    layoutMode: 'cert_aboveground',
    showFrequencySelector: false,
    logVariant: 'none',
  },
  cert_underground: {
    id: 'cert_underground',
    formCode: 'Form 25-13',
    standardBadge: 'NFPA 24 / 25',
    title: "Contractor's Material & Test Certificate (Underground)",
    shortTitle: 'Cert: Underground',
    printTitle: "CONTRACTOR'S MATERIAL AND TEST CERTIFICATE FOR UNDERGROUND PIPING",
    subtitle: 'NFPA 24 / NFPA 25 · UNDERGROUND ACCEPTANCE TEST',
    category: 'Certificates & Evaluation',
    description:
      'Acceptance certificate for underground mains: flushing, hydrostatic leakage allowance calculator, and dual sign-off.',
    layoutMode: 'cert_underground',
    showFrequencySelector: false,
    logVariant: 'none',
  },
  pump_weekly_insp: {
    id: 'pump_weekly_insp',
    formCode: 'Form 25-14',
    standardBadge: 'NFPA 25',
    title: 'Fire Pump Weekly Inspection',
    shortTitle: 'Pump Weekly Insp.',
    printTitle: 'FIRE PUMP WEEKLY INSPECTION',
    subtitle: 'NFPA 25 · FIRE PUMP WEEKLY INSPECTION',
    category: 'Fire Pumps',
    description:
      'Weekly visual inspection of pump house, pump assembly, electrical power, diesel engine, and steam systems.',
    layoutMode: 'checklist',
    showFrequencySelector: false,
    logVariant: 'none',
  },
  pump_weekly_test: {
    id: 'pump_weekly_test',
    formCode: 'Form 25-15',
    standardBadge: 'NFPA 25',
    title: 'Fire Pump Weekly Operating Tests',
    shortTitle: 'Pump Weekly Test',
    printTitle: 'FIRE PUMP WEEKLY OPERATING TESTS',
    subtitle: 'NFPA 25 · FIRE PUMP WEEKLY OPERATING TESTS',
    category: 'Fire Pumps',
    description:
      'Weekly churn test readings for suction/discharge pressure, electric motor, diesel engine, and steam turbine.',
    layoutMode: 'checklist',
    showFrequencySelector: false,
    logVariant: 'none',
    controllerNotice:
      'Controller: Work shall be completed, to the extent that such work can be completed without opening an energized electric motor-driven fire pump controller.',
  },
  pump_monthly: {
    id: 'pump_monthly',
    formCode: 'Form 25-16',
    standardBadge: 'NFPA 25',
    title: 'Fire Pump Monthly ITM',
    shortTitle: 'Pump Monthly ITM',
    printTitle: 'FIRE PUMP MONTHLY INSPECTION, TESTING, AND MAINTENANCE',
    subtitle: 'NFPA 25 · FIRE PUMP MONTHLY ITM',
    category: 'Fire Pumps',
    description:
      'Monthly fire pump electrical transfer, battery, fuel, and no-flow churn run checks.',
    layoutMode: 'checklist',
    hasActionColumn: true,
    showFrequencySelector: false,
    logVariant: 'none',
    controllerNotice:
      'Controller: Work shall be completed, to the extent that such work can be completed without opening an energized electric motor-driven fire pump controller.',
  },
  pump_quarterly: {
    id: 'pump_quarterly',
    formCode: 'Form 25-17',
    standardBadge: 'NFPA 25',
    title: 'Fire Pump Quarterly ITM',
    shortTitle: 'Pump Quarterly ITM',
    printTitle: 'FIRE PUMP QUARTERLY INSPECTION, TESTING, AND MAINTENANCE',
    subtitle: 'NFPA 25 · FIRE PUMP QUARTERLY ITM',
    category: 'Fire Pumps',
    description:
      'Quarterly fire pump crankcase, fuel filter, strainer, exhaust, and battery terminal checks.',
    layoutMode: 'checklist',
    hasActionColumn: true,
    showFrequencySelector: false,
    logVariant: 'none',
    controllerNotice:
      'Controller: Work shall be completed, to the extent that such work can be completed without opening an energized electric motor-driven fire pump controller.',
  },
  pump_semiannual: {
    id: 'pump_semiannual',
    formCode: 'Form 25-18',
    standardBadge: 'NFPA 25',
    title: 'Fire Pump Semiannual ITM',
    shortTitle: 'Pump Semiannual ITM',
    printTitle: 'FIRE PUMP SEMIANNUAL INSPECTION, TESTING, AND MAINTENANCE',
    subtitle: 'NFPA 25 · FIRE PUMP SEMIANNUAL ITM',
    category: 'Fire Pumps',
    description:
      'Semiannual controller manual starting, emergency governor, and engine antifreeze/box checks.',
    layoutMode: 'checklist',
    hasActionColumn: true,
    showFrequencySelector: false,
    logVariant: 'none',
    controllerNotice:
      'Controller: Work shall be completed, to the extent that such work can be completed without opening an energized electric motor-driven fire pump controller.',
  },
  pump_annual: {
    id: 'pump_annual',
    formCode: 'Form 25-19',
    standardBadge: 'NFPA 25',
    title: 'Fire Pump Annual ITM',
    shortTitle: 'Pump Annual ITM',
    printTitle: 'FIRE PUMP ANNUAL INSPECTION, TESTING, AND MAINTENANCE',
    subtitle: 'NFPA 25 · FIRE PUMP ANNUAL ITM',
    category: 'Fire Pumps',
    description:
      'Annual pump lubrication, alignment, circuit breakers, relief valve, and controller safety checks.',
    layoutMode: 'checklist',
    hasActionColumn: true,
    showFrequencySelector: false,
    logVariant: 'none',
    controllerNotice:
      'Controller: Work shall be completed, to the extent that such work can be completed without opening an energized electric motor-driven fire pump controller.',
  },
  pump_performance: {
    id: 'pump_performance',
    formCode: 'Form 25-20',
    standardBadge: 'NFPA 25',
    title: 'Fire Pump Annual Performance Test',
    shortTitle: 'Pump Flow Test',
    printTitle: 'FIRE PUMP ANNUAL PERFORMANCE TEST',
    subtitle: 'NFPA 25 · ANNUAL FLOW TEST & N^1.85 CURVE',
    category: 'Fire Pumps',
    description:
      'Annual pump flow test table (churn to 150%), electric motor voltage/amps, transfer checks, and N^1.85 pump curve.',
    layoutMode: 'pump_performance',
    showFrequencySelector: false,
    logVariant: 'none',
    controllerNotice:
      'Controller: Work shall be completed, to the extent that such work can be completed without opening an energized electric motor-driven fire pump controller.',
  },
  pump_troubles: {
    id: 'pump_troubles',
    formCode: 'Form 25-21',
    standardBadge: 'NFPA 25',
    title: 'Possible Causes of Pump Troubles',
    shortTitle: 'Pump Troubles Matrix',
    printTitle: 'POSSIBLE CAUSES OF PUMP TROUBLES',
    subtitle: 'NFPA 25 · FIRE PUMP DIAGNOSTIC REFERENCE MATRIX',
    category: 'Fire Pumps',
    description:
      'Interactive 10×32 fire pump diagnostic troubleshooting matrix with Suction, Pump, and Driver causes.',
    layoutMode: 'pump_troubles',
    showFrequencySelector: false,
    logVariant: 'none',
  },
};

export function normalizeReportType(value?: string | null): ReportType {
  if (value && (ALL_REPORT_TYPES as string[]).includes(value)) {
    return value as ReportType;
  }
  return 'wet';
}

export function getReportMeta(reportType?: string | null): ReportMetadata {
  return REPORT_METADATA[normalizeReportType(reportType)];
}
