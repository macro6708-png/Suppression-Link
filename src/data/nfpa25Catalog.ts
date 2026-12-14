import { InspectionFrequency, ItmSection, ReportType } from '../types/itm';
import { ALL_DRY_ITM_ITEMS, NFPA25_DRY_PIPE_SECTIONS } from './dryPipeCatalog';
import { NFPA25_PREACTION_DELUGE_SECTIONS } from './forms/preactionDelugeCatalog';
import { NFPA25_STANDPIPE_HOSE_SECTIONS } from './forms/standpipeHoseCatalog';
import {
  NFPA25_WATER_MIST_SECTIONS,
  NFPA25_WATER_SPRAY_SECTIONS,
} from './forms/waterSprayMistCatalog';
import { NFPA25_FOAM_WATER_SECTIONS } from './forms/foamWaterCatalog';
import {
  NFPA25_PRIVATE_MAINS_SECTIONS,
  NFPA25_WATER_TANKS_SECTIONS,
} from './forms/mainsTanksCatalog';
import {
  NFPA25_PUMP_ANNUAL_SECTIONS,
  NFPA25_PUMP_MONTHLY_SECTIONS,
  NFPA25_PUMP_QUARTERLY_SECTIONS,
  NFPA25_PUMP_SEMIANNUAL_SECTIONS,
  NFPA25_PUMP_WEEKLY_INSP_SECTIONS,
  NFPA25_PUMP_WEEKLY_TEST_SECTIONS,
} from './forms/firePumpChecklistsCatalog';

export const INSPECTION_FREQUENCIES: InspectionFrequency[] = [
  'Daily',
  'Weekly',
  'Monthly',
  'Quarterly',
  'Semiannual',
  'Annually',
  'Five Years',
];

function flattenSections(sections: ItmSection[]) {
  return sections.flatMap((section) =>
    section.subsections.flatMap((sub) =>
      sub.items.map((item) => ({
        ...item,
        sectionId: section.id,
        sectionTitle: section.title,
        subsectionTitle: sub.title,
        frequency: section.frequency,
      }))
    )
  );
}

export const NFPA25_WET_PIPE_SECTIONS: ItmSection[] = [
  {
    id: 'inspections_daily',
    title: 'Inspections: Daily',
    frequency: 'Daily',
    applicableFrequencies: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'daily_valve_cold_weather',
        title: 'Valve (Cold Weather/Heating Season Only)',
        items: [
          {
            id: 'daily_cold_weather_enclosure',
            label:
              'Enclosure, not equipped with a low temperature alarm, is inspected during cold weather to verify a minimum temperature of 40°F (4°C)',
          },
        ],
      },
    ],
  },
  {
    id: 'inspections_weekly',
    title: 'Inspections: Weekly',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'weekly_backflow',
        title: 'Backflow',
        items: [
          {
            id: 'weekly_backflow_isolation',
            label: 'Isolation valves are in open position and locked or supervised',
          },
          {
            id: 'weekly_backflow_rpa',
            label: 'RPA and RPDA — differential-sensing relief valve operating correctly',
          },
        ],
      },
      {
        id: 'weekly_master_prv',
        title: 'Master Pressure-Regulating Device',
        items: [
          {
            id: 'weekly_prv_downstream',
            label: 'Downstream pressures are in accordance with design criteria',
            readings: [
              {
                key: 'weekly_prv_downstream_psi',
                label: 'Downstream',
                unit: 'psi',
                position: 'inline',
              },
            ],
          },
          {
            id: 'weekly_prv_supply',
            label: 'Supply pressure is in accordance with design criteria',
            readings: [
              {
                key: 'weekly_prv_supply_psi',
                label: 'Supply',
                unit: 'psi',
                position: 'inline',
              },
            ],
          },
          {
            id: 'weekly_prv_damage',
            label: 'Free of damage or leaks',
          },
          {
            id: 'weekly_prv_trim',
            label: 'Trim in good operating condition',
          },
        ],
      },
      {
        id: 'weekly_control_valves',
        title: 'Control Valves',
        items: [
          {
            id: 'weekly_cv_position',
            label: 'In the correct (open or closed) position',
          },
          {
            id: 'weekly_cv_sealed',
            label: 'Sealed',
          },
          {
            id: 'weekly_cv_accessible',
            label: 'Accessible',
          },
          {
            id: 'weekly_cv_piv',
            label: 'Post Indicator Valves (PIVs) are provided with correct wrenches',
          },
          {
            id: 'weekly_cv_damage',
            label: 'Free from damage or leaks',
          },
          {
            id: 'weekly_cv_signage',
            label: 'Proper signage',
          },
        ],
      },
    ],
  },
  {
    id: 'inspections_monthly',
    title: 'Inspections: Monthly',
    frequency: 'Monthly',
    applicableFrequencies: ['Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'monthly_gauges',
        items: [
          {
            id: 'monthly_gauges_condition',
            label: 'Gauges are in good operating condition',
          },
          {
            id: 'monthly_gauges_air_psi',
            label: 'Gauges — normal unsupervised air and nitrogen pressure maintained',
            readings: [
              {
                key: 'monthly_gauges_air_psi_val',
                label: 'Air/N2',
                unit: 'psi',
                position: 'inline',
              },
            ],
          },
        ],
      },
      {
        id: 'monthly_control_valves_locked',
        title: 'Control Valves (Locked or Supervised)',
        items: [
          {
            id: 'monthly_cv_position',
            label: 'In the correct (open or closed) position',
          },
          {
            id: 'monthly_cv_locked',
            label: 'Locked or supervised',
          },
          {
            id: 'monthly_cv_piv',
            label: 'Post Indicator Valves (PIVs) are provided with correct wrenches',
          },
          {
            id: 'monthly_cv_accessible',
            label: 'Accessible',
          },
          {
            id: 'monthly_cv_damage',
            label: 'Free from damage or leaks',
          },
          {
            id: 'monthly_cv_signage',
            label: 'Proper signage',
          },
        ],
      },
    ],
  },
  {
    id: 'inspections_quarterly',
    title: 'Inspections: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'quarterly_general_gauges',
        items: [
          {
            id: 'quarterly_waterflow_supervisory',
            label: 'Waterflow alarm and supervisory devices are free of damage',
          },
          {
            id: 'quarterly_gauges_supervised_air',
            label:
              'Gauges — normal air and nitrogen pressure that is supervised by a constantly attended location is maintained',
            readings: [
              {
                key: 'quarterly_gauges_air_psi_val',
                label: 'Supervised Air/N2',
                unit: 'psi',
                position: 'inline',
              },
            ],
          },
          {
            id: 'quarterly_gauges_water_psi',
            label: 'Gauges — normal water pressure is maintained',
            readings: [
              {
                key: 'quarterly_gauges_water_psi_val',
                label: 'Water',
                unit: 'psi',
                position: 'inline',
              },
            ],
          },
        ],
      },
      {
        id: 'quarterly_alarm_valves',
        title: 'Alarm Valves/Riser Check',
        items: [
          {
            id: 'quarterly_alarm_gauges',
            label: 'Gauges — normal water pressure maintained',
          },
          {
            id: 'quarterly_alarm_damage',
            label: 'Free of damage',
          },
          {
            id: 'quarterly_alarm_position',
            label: 'In appropriate open or closed position',
          },
          {
            id: 'quarterly_alarm_retard',
            label: 'Retard chamber/alarm drains not leaking',
          },
        ],
      },
      {
        id: 'quarterly_control_valves_electronic',
        title: 'Control Valves (Electronically Supervised)',
        items: [
          {
            id: 'quarterly_cv_position',
            label: 'In the correct (open or closed) position',
          },
          {
            id: 'quarterly_cv_supervised',
            label: 'Electronically supervised',
          },
          {
            id: 'quarterly_cv_accessible',
            label: 'Accessible',
          },
          {
            id: 'quarterly_cv_piv',
            label: 'Post Indicator Valves (PIVs) are provided with correct wrenches',
          },
          {
            id: 'quarterly_cv_damage',
            label: 'Free from damage or leaks',
          },
          {
            id: 'quarterly_cv_signage',
            label: 'Proper signage',
          },
        ],
      },
      {
        id: 'quarterly_fdc',
        title: 'Fire Department Connections',
        items: [
          {
            id: 'quarterly_fdc_visible',
            label: 'Visible and accessible',
          },
          {
            id: 'quarterly_fdc_couplings',
            label: 'Coupling/swivels operate correctly',
          },
          {
            id: 'quarterly_fdc_plugs',
            label: 'Plugs/caps are in place',
          },
          {
            id: 'quarterly_fdc_gaskets',
            label: 'Gaskets are not damaged',
          },
          {
            id: 'quarterly_fdc_drain',
            label: 'Automatic Drain Valve in place and operating properly',
          },
          {
            id: 'quarterly_fdc_signs',
            label: 'Identification signs are in place',
          },
          {
            id: 'quarterly_fdc_interior',
            label: 'Interior is clear of obstructions (unless locked)',
          },
          {
            id: 'quarterly_fdc_clapper',
            label: 'Clapper(s) operates correctly',
          },
          {
            id: 'quarterly_fdc_check',
            label: 'Check valve is not leaking',
          },
          {
            id: 'quarterly_fdc_piping',
            label: 'Visible piping supplying the fire department connection is undamaged',
          },
        ],
      },
      {
        id: 'quarterly_prv',
        title: 'Pressure-Reducing Valve',
        items: [
          {
            id: 'quarterly_prv_open',
            label: 'In the open position and not leaking',
          },
          {
            id: 'quarterly_prv_maintaining',
            label: 'Maintaining downstream pressure',
          },
          {
            id: 'quarterly_prv_handwheel',
            label: 'In good condition, with hand wheel installed and unbroken',
          },
        ],
      },
    ],
  },
  {
    id: 'inspections_annual',
    title: 'Inspections: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'annual_hydraulic_sign_group',
        items: [
          {
            id: 'annual_hydraulic_sign',
            label: 'Hydraulic design information sign is securely attached to riser and legible',
          },
        ],
      },
      {
        id: 'annual_sprinklers_visible',
        title: 'Sprinklers (visible)',
        items: [
          {
            id: 'annual_sprinklers_damage',
            label: 'No damage or leaks',
          },
          {
            id: 'annual_sprinklers_corrosion',
            label: 'Free of corrosion, foreign material, or paint',
          },
          {
            id: 'annual_sprinklers_orientation',
            label: 'Installed in proper orientation',
          },
          {
            id: 'annual_sprinklers_bulbs',
            label: 'Fluid in glass bulbs',
          },
          {
            id: 'annual_sprinklers_spare',
            label: 'Spare sprinklers — proper number and type, including installation wrench',
          },
          {
            id: 'annual_sprinklers_paint',
            label: 'No paint or coating other than that applied by the manufacturer',
          },
          {
            id: 'annual_sprinklers_loading',
            label: 'Loading — sprinklers are free of dust',
          },
          {
            id: 'annual_sprinklers_escutcheons',
            label: 'Escutcheons/cover plates are present and installed correctly',
          },
          {
            id: 'annual_sprinklers_clearance',
            label: 'Minimum clearance between sprinklers and storage',
          },
        ],
      },
      {
        id: 'annual_hangers',
        title: 'Hangers/Seismic Bracing',
        items: [
          {
            id: 'annual_hangers_condition',
            label: 'Not damaged or loose',
          },
        ],
      },
      {
        id: 'annual_pipes_fittings',
        title: 'Pipes and Fittings (visible)',
        items: [
          {
            id: 'annual_pipes_condition',
            label: 'In good condition and no external corrosion',
          },
          {
            id: 'annual_pipes_leaks',
            label: 'No leaks or mechanical damage',
          },
          {
            id: 'annual_pipes_alignment',
            label: 'Correct alignment — no external loads',
          },
          {
            id: 'annual_pipes_heat_trace',
            label: "Heat trace per manufacturer's requirements",
          },
        ],
      },
      {
        id: 'annual_building',
        title: 'Building',
        items: [
          {
            id: 'annual_building_freezing',
            label: 'Wet piping not exposed to freezing temperatures',
          },
        ],
      },
      {
        id: 'annual_fdc',
        title: 'Fire Department Connections',
        items: [
          {
            id: 'annual_fdc_locked_interior',
            label: 'Interior of connection with locked plugs or caps is free of obstructions',
          },
        ],
      },
    ],
  },
  {
    id: 'inspections_five_years',
    title: 'Inspections: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'five_yr_internal',
        items: [
          {
            id: 'five_yr_alarm_interior',
            label: 'Alarm valve interior including strainers, filters, and restriction orifice',
          },
          {
            id: 'five_yr_check_valve',
            label: 'Check valve — internal moves freely and in good condition',
          },
          {
            id: 'five_yr_obstruction',
            label: 'Obstruction inspection — no foreign or obstructing material found',
          },
          {
            id: 'five_yr_backflow_internal',
            label: 'Backflow — internal inspection',
          },
        ],
      },
    ],
  },
  {
    id: 'test_quarterly',
    title: 'Test: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'test_quarterly_items',
        items: [
          {
            id: 'test_q_water_gong',
            label: 'Alarm devices — water motor gong',
          },
          {
            id: 'test_q_main_drain_sole',
            label:
              'Main drain test — if the sole supply is through a backflow preventer or pressure-reducing valve',
            readings: [
              {
                key: 'test_q_static_psi',
                label: 'Static psi',
                unit: 'psi',
                position: 'below',
              },
              {
                key: 'test_q_residual_psi',
                label: 'Residual psi',
                unit: 'psi',
                position: 'below',
              },
            ],
          },
          {
            id: 'test_q_main_drain_diff',
            label: 'Do main drain test results differ more than 10% from previous test?',
            isMainDrainDiffCheck: true,
            mainDrainStaticKey: 'test_q_static_psi',
            mainDrainResidualKey: 'test_q_residual_psi',
          },
        ],
      },
      {
        id: 'test_quarterly_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [
          {
            id: 'test_q_mprv_partial',
            label: 'Partial flow test performed to exercise valve',
          },
        ],
      },
    ],
  },
  {
    id: 'test_semiannual',
    title: 'Test: Semiannual',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'test_semiannual_items',
        items: [
          {
            id: 'test_semi_alarm_vane',
            label:
              "Alarm device (vane, paddle, and pressure switch type) — inspector's test or bypass opened and observed flow",
          },
        ],
      },
    ],
  },
  {
    id: 'test_annual',
    title: 'Test: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'test_annual_general',
        items: [
          {
            id: 'test_a_control_valves',
            label: 'All control valves operated through full range of motion and returned to normal position',
          },
          {
            id: 'test_a_backflow_flow',
            label: 'Backflow — forward flow test at a minimum flow rate of the system demand',
          },
          {
            id: 'test_a_valve_status',
            label: 'Valve status test performed',
          },
          {
            id: 'test_a_antifreeze',
            label: 'Antifreeze solution has been tested',
          },
          {
            id: 'test_a_prv_partial',
            label: 'Sprinkler pressure-reducing valve — partial flow test',
          },
          {
            id: 'test_a_supervisory_switch',
            label: 'Supervisory switch(es) function',
          },
        ],
      },
      {
        id: 'test_annual_main_drain',
        title: 'Main Drain Test',
        headerReadings: [
          {
            key: 'test_a_static_psi',
            label: 'Static psi',
            unit: 'psi',
            position: 'above',
          },
          {
            key: 'test_a_residual_psi',
            label: 'Residual psi',
            unit: 'psi',
            position: 'above',
          },
        ],
        items: [
          {
            id: 'test_a_main_drain_diff',
            label: 'Do main drain test results differ more than 10% from previous test?',
            isMainDrainDiffCheck: true,
            mainDrainStaticKey: 'test_a_static_psi',
            mainDrainResidualKey: 'test_a_residual_psi',
          },
        ],
      },
      {
        id: 'test_annual_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [
          {
            id: 'test_a_mprv_full',
            label: 'Full flow test compared to previous test results',
          },
        ],
      },
    ],
  },
  {
    id: 'test_five_years',
    title: 'Test: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'test_five_yr_general',
        items: [
          {
            id: 'test_5y_gauges',
            label: 'Gauges tested or replaced',
          },
          {
            id: 'test_5y_prv_full',
            label: 'Sprinkler pressure-reducing valve — full flow test compared to previous test results',
          },
        ],
      },
      {
        id: 'test_five_yr_fdc',
        title: 'Fire Department Connections',
        items: [
          {
            id: 'test_5y_fdc_hydro',
            label:
              'Piping from fire department connection to fire department connection check valve has been hydrostatically tested at 150 psi (10 bar) for at least 2 hours',
          },
        ],
      },
    ],
  },
  {
    id: 'routine_maintenance',
    title: 'Routine Maintenance',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'routine_maintenance_items',
        items: [
          {
            id: 'maint_sprinklers_schedule',
            label: 'Sprinklers tested or replaced per appropriate testing schedule',
          },
          {
            id: 'maint_osy_stems',
            label: 'OS&Y — stems lubricated annually',
          },
        ],
      },
    ],
  },
];

export const ALL_ITM_ITEMS = flattenSections(NFPA25_WET_PIPE_SECTIONS);

const SECTIONS_BY_REPORT: Partial<Record<ReportType, ItmSection[]>> = {
  wet: NFPA25_WET_PIPE_SECTIONS,
  dry: NFPA25_DRY_PIPE_SECTIONS,
  preaction_deluge: NFPA25_PREACTION_DELUGE_SECTIONS,
  standpipe_hose: NFPA25_STANDPIPE_HOSE_SECTIONS,
  water_spray: NFPA25_WATER_SPRAY_SECTIONS,
  water_mist: NFPA25_WATER_MIST_SECTIONS,
  foam_water: NFPA25_FOAM_WATER_SECTIONS,
  private_mains: NFPA25_PRIVATE_MAINS_SECTIONS,
  water_tanks: NFPA25_WATER_TANKS_SECTIONS,
  pump_weekly_insp: NFPA25_PUMP_WEEKLY_INSP_SECTIONS,
  pump_weekly_test: NFPA25_PUMP_WEEKLY_TEST_SECTIONS,
  pump_monthly: NFPA25_PUMP_MONTHLY_SECTIONS,
  pump_quarterly: NFPA25_PUMP_QUARTERLY_SECTIONS,
  pump_semiannual: NFPA25_PUMP_SEMIANNUAL_SECTIONS,
  pump_annual: NFPA25_PUMP_ANNUAL_SECTIONS,
};

export function getSectionsForReportType(reportType: ReportType = 'wet'): ItmSection[] {
  return SECTIONS_BY_REPORT[reportType] || [];
}

export function getItemsForReportType(reportType: ReportType = 'wet') {
  if (reportType === 'wet') return ALL_ITM_ITEMS;
  if (reportType === 'dry') return ALL_DRY_ITM_ITEMS;
  const secs = SECTIONS_BY_REPORT[reportType];
  return secs ? flattenSections(secs) : [];
}

export const ALL_COMBINED_ITM_ITEMS = [
  ...ALL_ITM_ITEMS,
  ...ALL_DRY_ITM_ITEMS,
  ...flattenSections(NFPA25_PREACTION_DELUGE_SECTIONS),
  ...flattenSections(NFPA25_STANDPIPE_HOSE_SECTIONS),
  ...flattenSections(NFPA25_WATER_SPRAY_SECTIONS),
  ...flattenSections(NFPA25_WATER_MIST_SECTIONS),
  ...flattenSections(NFPA25_FOAM_WATER_SECTIONS),
  ...flattenSections(NFPA25_PRIVATE_MAINS_SECTIONS),
  ...flattenSections(NFPA25_WATER_TANKS_SECTIONS),
  ...flattenSections(NFPA25_PUMP_WEEKLY_INSP_SECTIONS),
  ...flattenSections(NFPA25_PUMP_WEEKLY_TEST_SECTIONS),
  ...flattenSections(NFPA25_PUMP_MONTHLY_SECTIONS),
  ...flattenSections(NFPA25_PUMP_QUARTERLY_SECTIONS),
  ...flattenSections(NFPA25_PUMP_SEMIANNUAL_SECTIONS),
  ...flattenSections(NFPA25_PUMP_ANNUAL_SECTIONS),
];

export function createSampleInspectionDraft(ownerId = 'preview') {
  const today = new Date().toISOString().slice(0, 10);
  return {
    id: 'sample_report_01',
    ownerId,
    reportType: 'wet' as ReportType,
    propertyId: '',
    propertyName: 'Harborview Medical Center — Tower B',
    propertyAddress: '480 Waterfront Industrial Pkwy, Suite 200',
    propertyPhone: '(555) 234-8910',
    inspectorName: 'Jordan Vance, NICET III',
    contractNo: 'SL-2026-4418',
    inspectionDate: today,
    frequencies: ['Quarterly', 'Annually'] as InspectionFrequency[],
    answers: {
      quarterly_waterflow_supervisory: 'yes',
      quarterly_gauges_supervised_air: 'yes',
      quarterly_gauges_water_psi: 'yes',
      quarterly_alarm_gauges: 'yes',
      quarterly_alarm_damage: 'yes',
      quarterly_alarm_position: 'yes',
      quarterly_alarm_retard: 'yes',
      quarterly_cv_position: 'yes',
      quarterly_cv_supervised: 'yes',
      quarterly_cv_accessible: 'yes',
      quarterly_cv_piv: 'yes',
      quarterly_cv_damage: 'yes',
      quarterly_cv_signage: 'yes',
      quarterly_fdc_visible: 'yes',
      quarterly_fdc_couplings: 'yes',
      quarterly_fdc_plugs: 'no',
      quarterly_fdc_gaskets: 'yes',
      quarterly_fdc_drain: 'yes',
      quarterly_fdc_signs: 'yes',
      quarterly_fdc_interior: 'yes',
      quarterly_fdc_clapper: 'yes',
      quarterly_fdc_check: 'yes',
      quarterly_fdc_piping: 'yes',
      quarterly_prv_open: 'na',
      quarterly_prv_maintaining: 'na',
      quarterly_prv_handwheel: 'na',
      annual_hydraulic_sign: 'yes',
      annual_sprinklers_damage: 'yes',
      annual_sprinklers_corrosion: 'yes',
      annual_sprinklers_orientation: 'yes',
      annual_sprinklers_bulbs: 'yes',
      annual_sprinklers_spare: 'no',
      annual_sprinklers_paint: 'yes',
      annual_sprinklers_loading: 'yes',
      annual_sprinklers_escutcheons: 'yes',
      annual_sprinklers_clearance: 'yes',
      annual_hangers_condition: 'yes',
      annual_pipes_condition: 'yes',
      annual_pipes_leaks: 'yes',
      annual_pipes_alignment: 'yes',
      annual_pipes_heat_trace: 'na',
      annual_building_freezing: 'yes',
      annual_fdc_locked_interior: 'yes',
      test_q_water_gong: 'yes',
      test_q_main_drain_sole: 'yes',
      test_q_main_drain_diff: 'no',
      test_q_mprv_partial: 'na',
      test_semi_alarm_vane: 'yes',
      test_a_control_valves: 'yes',
      test_a_backflow_flow: 'yes',
      test_a_valve_status: 'yes',
      test_a_antifreeze: 'na',
      test_a_prv_partial: 'na',
      test_a_supervisory_switch: 'yes',
      test_a_main_drain_diff: 'no',
      test_a_mprv_full: 'na',
      maint_sprinklers_schedule: 'yes',
      maint_osy_stems: 'yes',
    } as Record<string, 'yes' | 'no' | 'na'>,
    readings: {
      quarterly_gauges_air_psi_val: '40',
      quarterly_gauges_water_psi_val: '86',
      test_q_static_psi: '86',
      test_q_residual_psi: '72',
      test_a_static_psi: '86',
      test_a_residual_psi: '71',
    },
    deficiencyNotes: {
      quarterly_fdc_plugs: 'West alley FDC missing one 2.5" breakable cap; debris check clear.',
      annual_sprinklers_spare: 'Spare sprinkler cabinet on Riser #1 missing 2 upright 155°F heads.',
    },
    comments:
      'Annual & Quarterly Wet Pipe Sprinkler ITM completed on Riser #1 (Main Lobby) and Riser #2 (Loading Dock). Main drain static 86 psi / residual 71 psi within 10% of 2025 baseline (87/72 psi). Two non-critical deficiencies logged for FDC cap replacement and spare head cabinet replenishment.',
    sixMonthLog: {
      period: 'Jul – Dec 2026',
      year: '2026',
      system: 'Wet Pipe Riser #1 & #2',
      location: 'Main Mechanical Room / West Alley',
      rows: [
        {
          date: today,
          inspector: 'J. Vance',
          valvesSealed: 'yes',
          gauges: 'OK',
          alarmValveOk: 'yes',
          dryAirStatic: '',
          dryWaterStatic: '',
          preactionAirStatic: '',
          preactionWaterStatic: '',
          delugeWaterPressure: '',
          noteRef: '1',
        },
        ...Array.from({ length: 5 }, () => createEmptyValveLogRow()),
      ],
      notes: '1. Riser #1 static water gauge 86 psi; all control valve tamper seals intact.',
    },
    signatureData: 'Jordan Vance, NICET III',
    signatureDate: today,
    contractorName: 'Apex Suppression & Life Safety Co.',
    contractorAddress: '1240 Meridian Industrial Blvd, Suite 400',
    licenseNo: 'FPC-88412-ITM',
    customData: { fields: {}, tables: {} },
    status: 'draft' as const,
  };
}

export function createEmptyValveLogRow() {
  return {
    date: '',
    inspector: '',
    valvesSealed: '',
    gauges: '',
    alarmValveOk: '',
    dryAirStatic: '',
    dryWaterStatic: '',
    preactionAirStatic: '',
    preactionWaterStatic: '',
    delugeWaterPressure: '',
    noteRef: '',
  };
}

export function createDefaultSixMonthLog(year = new Date().getFullYear().toString()) {
  return {
    period: '',
    year,
    system: '',
    location: '',
    rows: Array.from({ length: 6 }, () => createEmptyValveLogRow()),
    notes: '',
  };
}
