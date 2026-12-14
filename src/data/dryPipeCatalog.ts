import { InspectionFrequency, ItmSection, ReportType } from '../types/itm';

export const NFPA25_DRY_PIPE_SECTIONS: ItmSection[] = [
  {
    id: 'dry_inspections_daily',
    title: 'Inspections: Daily',
    frequency: 'Daily',
    applicableFrequencies: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'dry_daily_cold_weather',
        title: 'Dry Pipe Valve (Cold Weather/Heating Season Only)',
        items: [
          {
            id: 'dry_daily_enclosure_temp',
            label:
              'Enclosure, not equipped with a low temperature alarm, is inspected during cold weather to verify a minimum temperature of 40°F (4°C)',
          },
        ],
      },
    ],
  },
  {
    id: 'dry_inspections_weekly',
    title: 'Inspections: Weekly',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'dry_weekly_backflow',
        title: 'Backflow',
        items: [
          {
            id: 'dry_weekly_backflow_isolation',
            label: 'Isolation valves — open position and locked or supervised',
          },
          {
            id: 'dry_weekly_backflow_rpa',
            label: 'RPA and RPDA — differential-sensing relief valve operating correctly',
          },
        ],
      },
      {
        id: 'dry_weekly_control_valves',
        title: 'Control Valves',
        items: [
          {
            id: 'dry_weekly_cv_position',
            label: 'In the correct (open or closed) position',
          },
          {
            id: 'dry_weekly_cv_sealed',
            label: 'Sealed',
          },
          {
            id: 'dry_weekly_cv_accessible',
            label: 'Accessible',
          },
          {
            id: 'dry_weekly_cv_piv',
            label: 'Post Indicator Valves (PIVs) are provided with correct wrenches',
          },
          {
            id: 'dry_weekly_cv_damage',
            label: 'Free from damage or leaks',
          },
          {
            id: 'dry_weekly_cv_signage',
            label: 'Proper Signage',
          },
        ],
      },
      {
        id: 'dry_weekly_dp_valve',
        title: 'Dry Pipe Valve',
        items: [
          {
            id: 'dry_weekly_dp_enclosure_alarm',
            label:
              'Enclosure, where equipped with low temperature alarm, is inspected during cold weather to verify a minimum temperature of 40°F (4°C)',
          },
        ],
      },
      {
        id: 'dry_weekly_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [
          {
            id: 'dry_weekly_prv_downstream',
            label: 'Downstream pressures are in accordance with design criteria',
            readings: [
              {
                key: 'dry_weekly_prv_downstream_psi',
                label: 'Downstream',
                unit: 'psi',
                position: 'inline',
              },
            ],
          },
          {
            id: 'dry_weekly_prv_supply',
            label: 'Supply pressure is in accordance with design criteria',
            readings: [
              {
                key: 'dry_weekly_prv_supply_psi',
                label: 'Supply',
                unit: 'psi',
                position: 'inline',
              },
            ],
          },
          {
            id: 'dry_weekly_prv_damage',
            label: 'Free of damage or leaks',
          },
          {
            id: 'dry_weekly_prv_trim',
            label: 'Trim in good operating condition',
          },
        ],
      },
    ],
  },
  {
    id: 'dry_inspections_monthly',
    title: 'Inspections: Monthly',
    frequency: 'Monthly',
    applicableFrequencies: ['Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'dry_monthly_gauges',
        items: [
          {
            id: 'dry_monthly_gauges_condition',
            label: 'Gauges are in good operating condition',
          },
          {
            id: 'dry_monthly_gauge_system_unsupervised',
            label:
              'Gauge on system side of dry valve reads proper ratio of air or nitrogen (when not supervised)',
            readings: [
              {
                key: 'dry_monthly_system_air_psi',
                label: 'System Air/N2',
                unit: 'psi',
                position: 'inline',
              },
            ],
          },
          {
            id: 'dry_monthly_gauge_qod_unsupervised',
            label:
              'Gauge on quick-opening device reads the same as system side dry valve gauge (when not supervised)',
            readings: [
              {
                key: 'dry_monthly_qod_psi',
                label: 'QOD',
                unit: 'psi',
                position: 'inline',
              },
            ],
          },
        ],
      },
      {
        id: 'dry_monthly_control_valves',
        title: 'Control Valves (Locked or Supervised)',
        items: [
          {
            id: 'dry_monthly_cv_position',
            label: 'In the correct (open or closed) position',
          },
          {
            id: 'dry_monthly_cv_locked',
            label: 'Locked or supervised',
          },
          {
            id: 'dry_monthly_cv_accessible',
            label: 'Accessible',
          },
          {
            id: 'dry_monthly_cv_piv',
            label: 'Post Indicator Valves (PIVs) are provided with correct wrenches',
          },
          {
            id: 'dry_monthly_cv_damage',
            label: 'Free from damage or leaks',
          },
          {
            id: 'dry_monthly_cv_signage',
            label: 'Proper signage',
          },
        ],
      },
      {
        id: 'dry_monthly_dp_valves',
        title: 'Dry Pipe Valves',
        items: [
          {
            id: 'dry_monthly_dp_exterior',
            label: 'Exterior is free of damage',
          },
          {
            id: 'dry_monthly_dp_trim',
            label: 'Trim valves are in correct (open or closed) position',
          },
          {
            id: 'dry_monthly_dp_intermediate',
            label: 'Intermediate chamber is not leaking',
          },
        ],
      },
    ],
  },
  {
    id: 'dry_inspections_quarterly',
    title: 'Inspections: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'dry_quarterly_gauges',
        items: [
          {
            id: 'dry_quarterly_waterflow_supervisory',
            label: 'Waterflow alarm and supervisory devices are free of damage',
          },
          {
            id: 'dry_quarterly_gauge_supply',
            label: 'Gauge on supply side of dry valve reads normal',
            readings: [
              {
                key: 'dry_quarterly_supply_psi',
                label: 'Supply',
                unit: 'psi',
                position: 'inline',
              },
            ],
          },
          {
            id: 'dry_quarterly_gauge_system_supervised',
            label:
              'Gauge on system side of dry valve reads proper ratio of air or nitrogen when supervised at a constantly attended location',
            readings: [
              {
                key: 'dry_quarterly_system_air_psi',
                label: 'Supervised Air/N2',
                unit: 'psi',
                position: 'inline',
              },
            ],
          },
          {
            id: 'dry_quarterly_gauge_qod_supervised',
            label:
              'Gauge on quick-opening device reads the same as system side dry valve gauge when supervised at a constantly attended location',
            readings: [
              {
                key: 'dry_quarterly_qod_psi',
                label: 'Supervised QOD',
                unit: 'psi',
                position: 'inline',
              },
            ],
          },
        ],
      },
      {
        id: 'dry_quarterly_fdc',
        title: 'Fire Department Connections',
        items: [
          {
            id: 'dry_quarterly_fdc_visible',
            label: 'Visible and accessible',
          },
          {
            id: 'dry_quarterly_fdc_couplings',
            label: 'Coupling/swivels operate correctly',
          },
          {
            id: 'dry_quarterly_fdc_plugs',
            label: 'Plugs/caps are in place',
          },
          {
            id: 'dry_quarterly_fdc_gaskets',
            label: 'Gaskets are not damaged',
          },
          {
            id: 'dry_quarterly_fdc_signs',
            label: 'Identification signs are in place',
          },
          {
            id: 'dry_quarterly_fdc_drain',
            label: 'Automatic drain valve in place and operational',
          },
          {
            id: 'dry_quarterly_fdc_clapper',
            label: 'Clapper operates correctly',
          },
          {
            id: 'dry_quarterly_fdc_interior',
            label: 'Interior is clear of obstructions (unless locked)',
          },
          {
            id: 'dry_quarterly_fdc_check',
            label: 'Check valve is not leaking',
          },
          {
            id: 'dry_quarterly_fdc_piping',
            label: 'Visible piping supplying the fire department connection is undamaged',
          },
        ],
      },
      {
        id: 'dry_quarterly_prv',
        title: 'Pressure-Reducing Valve',
        items: [
          {
            id: 'dry_quarterly_prv_open',
            label: 'In the open position and not leaking',
          },
          {
            id: 'dry_quarterly_prv_maintaining',
            label: 'Maintaining downstream pressure',
          },
          {
            id: 'dry_quarterly_prv_handwheel',
            label: 'In good condition, with handwheel installed and unbroken',
          },
        ],
      },
      {
        id: 'dry_quarterly_cv_electronic',
        title: 'Control Valves (Electronically Supervised)',
        items: [
          {
            id: 'dry_quarterly_cv_position',
            label: 'In the correct (open or closed) position',
          },
          {
            id: 'dry_quarterly_cv_supervised',
            label: 'Electronically supervised',
          },
          {
            id: 'dry_quarterly_cv_accessible',
            label: 'Accessible',
          },
          {
            id: 'dry_quarterly_cv_piv',
            label: 'Post Indicator Valves (PIVs) are provided with correct wrenches',
          },
          {
            id: 'dry_quarterly_cv_damage',
            label: 'Free from damage or leaks',
          },
          {
            id: 'dry_quarterly_cv_signage',
            label: 'Proper signage',
          },
        ],
      },
    ],
  },
  {
    id: 'dry_inspections_annual',
    title: 'Inspections: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'dry_annual_hydraulic',
        items: [
          {
            id: 'dry_annual_hydraulic_sign',
            label: 'Hydraulic design information sign is securely attached to riser and legible',
          },
        ],
      },
      {
        id: 'dry_annual_sprinklers',
        title: 'Sprinklers (visible)',
        items: [
          {
            id: 'dry_annual_sprinklers_damage',
            label: 'No damage or leaks',
          },
          {
            id: 'dry_annual_sprinklers_corrosion',
            label: 'Free of corrosion, foreign material, or paint',
          },
          {
            id: 'dry_annual_sprinklers_orientation',
            label: 'Installed in proper orientation',
          },
          {
            id: 'dry_annual_sprinklers_bulbs',
            label: 'Fluid in glass bulbs',
          },
          {
            id: 'dry_annual_sprinklers_spare',
            label: 'Spare sprinklers — proper number and type, including installation wrench',
          },
          {
            id: 'dry_annual_sprinklers_paint',
            label: 'No paint or coating other than that applied by the manufacturer',
          },
          {
            id: 'dry_annual_sprinklers_loading',
            label: 'Loading — sprinklers are free of dust',
          },
          {
            id: 'dry_annual_sprinklers_escutcheons',
            label: 'Escutcheons/cover plates are present and installed correctly',
          },
          {
            id: 'dry_annual_sprinklers_clearance',
            label: 'Minimum clearance between sprinklers and storage',
          },
        ],
      },
      {
        id: 'dry_annual_hangers',
        title: 'Hangers/Seismic Bracing',
        items: [
          {
            id: 'dry_annual_hangers_condition',
            label: 'Not damaged or loose',
          },
        ],
      },
      {
        id: 'dry_annual_pipes',
        title: 'Pipes and Fittings',
        items: [
          {
            id: 'dry_annual_pipes_condition',
            label: 'In good condition and no external corrosion',
          },
          {
            id: 'dry_annual_pipes_leaks',
            label: 'No leaks or mechanical damage',
          },
          {
            id: 'dry_annual_pipes_alignment',
            label: 'Correct alignment and no external loads',
          },
        ],
      },
      {
        id: 'dry_annual_fdc',
        title: 'Fire Department Connections',
        items: [
          {
            id: 'dry_annual_fdc_locked',
            label: 'Interior of connection with locked plugs or caps is free of obstructions',
          },
        ],
      },
      {
        id: 'dry_annual_dp_valve',
        title: 'Dry Pipe Valve',
        items: [
          {
            id: 'dry_annual_dp_interior',
            label: 'Interior inspection following trip test',
          },
        ],
      },
      {
        id: 'dry_annual_building',
        title: 'Building',
        items: [
          {
            id: 'dry_annual_building_freezing',
            label:
              'Prior to onset of freezing weather, all openings are closed, and water-filled pipe is not exposed to freezing temperatures',
          },
          {
            id: 'dry_annual_building_heat_trace',
            label: "Heat trace per manufacturer's instructions",
          },
          {
            id: 'dry_annual_building_low_temp',
            label: 'Low temperature alarm is free of physical damage',
          },
        ],
      },
    ],
  },
  {
    id: 'dry_inspections_five_year',
    title: 'Inspections: Five Year',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'dry_five_yr_internal',
        items: [
          {
            id: 'dry_5y_obstruction',
            label: 'Obstruction inspection — no foreign or obstructing material is found',
          },
          {
            id: 'dry_5y_check_valve',
            label: 'Check valve — internal moves freely and in good condition',
          },
          {
            id: 'dry_5y_dp_strainers',
            label: 'Internal inspection of dry pipe valve strainers, filters, and orifices',
          },
          {
            id: 'dry_5y_backflow_internal',
            label: 'Internal inspection of backflow',
          },
        ],
      },
    ],
  },
  {
    id: 'dry_test_quarterly',
    title: 'Test: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'dry_test_quarterly_general',
        items: [
          {
            id: 'dry_test_q_gong',
            label: 'Alarm devices — water motor gong',
          },
          {
            id: 'dry_test_q_main_drain_sole',
            label:
              'Main drain test — if the sole supply is through a backflow preventer or pressure-reducing valve',
            readings: [
              {
                key: 'dry_test_q_static_psi',
                label: 'Static psi',
                unit: 'psi',
                position: 'below',
              },
              {
                key: 'dry_test_q_residual_psi',
                label: 'Residual psi',
                unit: 'psi',
                position: 'below',
              },
            ],
          },
          {
            id: 'dry_test_q_main_drain_diff',
            label: 'Do results differ by more than 10% from previous test?',
            isMainDrainDiffCheck: true,
            mainDrainStaticKey: 'dry_test_q_static_psi',
            mainDrainResidualKey: 'dry_test_q_residual_psi',
          },
          {
            id: 'dry_test_q_priming_water',
            label: 'Priming water — test level',
          },
          {
            id: 'dry_test_q_qod_tested',
            label: 'Quick-opening device tested',
          },
        ],
      },
      {
        id: 'dry_test_quarterly_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [
          {
            id: 'dry_test_q_mprv_partial',
            label: 'Partial flow test performed to exercise valve',
          },
        ],
      },
    ],
  },
  {
    id: 'dry_test_semiannual',
    title: 'Test: Semiannual',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'dry_test_semiannual_items',
        items: [
          {
            id: 'dry_test_semi_supervisory',
            label: 'Valve supervisory switch(es) function',
          },
          {
            id: 'dry_test_semi_alarm_flow',
            label:
              "Alarm devices — inspector's test or bypass opened and observed waterflow",
          },
        ],
      },
    ],
  },
  {
    id: 'dry_test_annual',
    title: 'Test: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'dry_test_annual_general',
        items: [
          {
            id: 'dry_test_a_supervisory_switch',
            label: 'Supervisory switch functions',
          },
          {
            id: 'dry_test_a_low_temp',
            label: 'Low temperature alarm (if installed) at the beginning of heating season',
          },
          {
            id: 'dry_test_a_low_air',
            label: "Low air alarm — test per manufacturer's instructions",
          },
          {
            id: 'dry_test_a_auto_air_maint',
            label: 'Automatic air pressure maintenance device',
          },
          {
            id: 'dry_test_a_control_valves',
            label:
              'All control valves operated through full range of motion and returned to normal position',
          },
          {
            id: 'dry_test_a_backflow',
            label:
              'Backflow preventer — forward flow test at a minimum flow rate of the system demand',
          },
          {
            id: 'dry_test_a_valve_status',
            label: 'Valve status test performed',
          },
          {
            id: 'dry_test_a_prv_partial',
            label: 'Pressure reducing valve partial flow test',
          },
        ],
      },
      {
        id: 'dry_test_annual_main_drain',
        title: 'Main Drain Test',
        headerReadings: [
          {
            key: 'dry_test_a_static_psi',
            label: 'Static psi',
            unit: 'psi',
            position: 'above',
          },
          {
            key: 'dry_test_a_residual_psi',
            label: 'Residual psi',
            unit: 'psi',
            position: 'above',
          },
        ],
        items: [
          {
            id: 'dry_test_a_main_drain_diff',
            label: 'Do results differ by more than 10% from previous test?',
            isMainDrainDiffCheck: true,
            mainDrainStaticKey: 'dry_test_a_static_psi',
            mainDrainResidualKey: 'dry_test_a_residual_psi',
          },
        ],
      },
      {
        id: 'dry_test_annual_trip_partial',
        title: 'Dry Pipe Valve Trip Test (Partial Flow)',
        headerReadings: [
          {
            key: 'dry_trip_partial_water_psi',
            label: 'Water pressure',
            unit: 'psi',
            unitSuffix: '(psi)',
            position: 'above',
          },
          {
            key: 'dry_trip_partial_air_psi',
            label: 'Air pressure',
            unit: 'psi',
            unitSuffix: '(psi)',
            position: 'above',
          },
          {
            key: 'dry_trip_partial_tripping_psi',
            label: 'Tripping air pressure',
            unit: 'psi',
            unitSuffix: '(psi)',
            position: 'above',
          },
          {
            key: 'dry_trip_partial_time_sec',
            label: 'Trip time',
            unit: 'sec',
            unitSuffix: '(sec)',
            position: 'above',
          },
        ],
        items: [
          {
            id: 'dry_test_a_trip_partial_comp',
            label: 'Results comparable to previous tests',
          },
        ],
      },
      {
        id: 'dry_test_annual_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [
          {
            id: 'dry_test_a_mprv_full',
            label: 'Full flow test performed and compared to previous test results',
          },
        ],
      },
    ],
  },
  {
    id: 'dry_test_three_years',
    title: 'Test: Three Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'dry_test_three_yr_trip_full',
        title: 'Dry Pipe Valve Trip Test (Full Flow)',
        headerReadings: [
          {
            key: 'dry_trip_full_water_psi',
            label: 'Water pressure',
            unit: 'psi',
            unitSuffix: '(psi)',
            position: 'above',
          },
          {
            key: 'dry_trip_full_air_psi',
            label: 'Air pressure',
            unit: 'psi',
            unitSuffix: '(psi)',
            position: 'above',
          },
          {
            key: 'dry_trip_full_tripping_psi',
            label: 'Tripping air pressure',
            unit: 'psi',
            unitSuffix: '(psi)',
            position: 'above',
          },
          {
            key: 'dry_trip_full_time_sec',
            label: 'Trip time',
            unit: 'sec',
            unitSuffix: '(sec)',
            position: 'above',
          },
          {
            key: 'dry_trip_full_delivery_min',
            label: 'Water delivery time',
            unit: 'min.',
            unitSuffix: '(min.)',
            position: 'above',
          },
        ],
        items: [
          {
            id: 'dry_test_3y_trip_full_comp',
            label: 'Results comparable to previous years',
          },
          {
            id: 'dry_test_3y_leakage',
            label: 'Dry pipe system tested for leakage',
          },
        ],
      },
    ],
  },
  {
    id: 'dry_test_five_years',
    title: 'Test: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'dry_test_five_yr_general',
        items: [
          {
            id: 'dry_test_5y_gauges',
            label: 'Gauges tested or replaced',
          },
          {
            id: 'dry_test_5y_prv_flow',
            label:
              'Sprinkler pressure-reducing valve — flow test performed and compared to previous results',
          },
        ],
      },
      {
        id: 'dry_test_five_yr_fdc',
        title: 'Fire Department Connections',
        items: [
          {
            id: 'dry_test_5y_fdc_hydro',
            label:
              'Piping from fire department connection to fire department connection check valve has been hydrostatically tested at 150 psi (10 bar) for at least 2 hours',
          },
        ],
      },
    ],
  },
  {
    id: 'dry_routine_maintenance',
    title: 'Routine Maintenance',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'dry_routine_maintenance_items',
        items: [
          {
            id: 'dry_maint_sprinklers',
            label: 'Sprinklers tested or replaced per appropriate testing schedule',
          },
          {
            id: 'dry_maint_osy',
            label: 'OS&Y — stems lubricated annually',
          },
          {
            id: 'dry_maint_aux_drains',
            label: 'Operate all auxiliary drains after operation and before freezing conditions',
          },
        ],
      },
    ],
  },
];

export const ALL_DRY_ITM_ITEMS = NFPA25_DRY_PIPE_SECTIONS.flatMap((section) =>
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

export function createSampleDryInspectionDraft(ownerId = 'preview') {
  const today = new Date().toISOString().slice(0, 10);
  return {
    id: 'sample_dry_report_01',
    ownerId,
    reportType: 'dry' as ReportType,
    propertyId: '',
    propertyName: 'Northgate Cold Storage — Loading Canopy',
    propertyAddress: '910 Freight Terminal Way, Bldg C',
    propertyPhone: '(555) 391-4402',
    inspectorName: 'Jordan Vance, NICET III',
    contractNo: 'SL-2026-4910',
    inspectionDate: today,
    frequencies: ['Quarterly', 'Annually'] as InspectionFrequency[],
    answers: {
      dry_quarterly_waterflow_supervisory: 'yes',
      dry_quarterly_gauge_supply: 'yes',
      dry_quarterly_gauge_system_supervised: 'yes',
      dry_quarterly_gauge_qod_supervised: 'yes',
      dry_quarterly_fdc_visible: 'yes',
      dry_quarterly_fdc_couplings: 'yes',
      dry_quarterly_fdc_plugs: 'yes',
      dry_quarterly_fdc_gaskets: 'yes',
      dry_quarterly_fdc_signs: 'yes',
      dry_quarterly_fdc_drain: 'yes',
      dry_quarterly_fdc_clapper: 'yes',
      dry_quarterly_fdc_interior: 'yes',
      dry_quarterly_fdc_check: 'yes',
      dry_quarterly_fdc_piping: 'yes',
      dry_quarterly_prv_open: 'na',
      dry_quarterly_prv_maintaining: 'na',
      dry_quarterly_prv_handwheel: 'na',
      dry_quarterly_cv_position: 'yes',
      dry_quarterly_cv_supervised: 'yes',
      dry_quarterly_cv_accessible: 'yes',
      dry_quarterly_cv_piv: 'yes',
      dry_quarterly_cv_damage: 'yes',
      dry_quarterly_cv_signage: 'yes',
      dry_annual_hydraulic_sign: 'yes',
      dry_annual_sprinklers_damage: 'yes',
      dry_annual_sprinklers_corrosion: 'yes',
      dry_annual_sprinklers_orientation: 'yes',
      dry_annual_sprinklers_bulbs: 'yes',
      dry_annual_sprinklers_spare: 'yes',
      dry_annual_sprinklers_paint: 'yes',
      dry_annual_sprinklers_loading: 'yes',
      dry_annual_sprinklers_escutcheons: 'yes',
      dry_annual_sprinklers_clearance: 'yes',
      dry_annual_hangers_condition: 'yes',
      dry_annual_pipes_condition: 'yes',
      dry_annual_pipes_leaks: 'yes',
      dry_annual_pipes_alignment: 'yes',
      dry_annual_fdc_locked: 'yes',
      dry_annual_dp_interior: 'yes',
      dry_annual_building_freezing: 'yes',
      dry_annual_building_heat_trace: 'yes',
      dry_annual_building_low_temp: 'yes',
      dry_test_q_gong: 'yes',
      dry_test_q_main_drain_sole: 'yes',
      dry_test_q_main_drain_diff: 'no',
      dry_test_q_priming_water: 'yes',
      dry_test_q_qod_tested: 'yes',
      dry_test_q_mprv_partial: 'na',
      dry_test_semi_supervisory: 'yes',
      dry_test_semi_alarm_flow: 'yes',
      dry_test_a_supervisory_switch: 'yes',
      dry_test_a_low_temp: 'yes',
      dry_test_a_low_air: 'yes',
      dry_test_a_auto_air_maint: 'yes',
      dry_test_a_control_valves: 'yes',
      dry_test_a_backflow: 'yes',
      dry_test_a_valve_status: 'yes',
      dry_test_a_prv_partial: 'na',
      dry_test_a_main_drain_diff: 'no',
      dry_test_a_trip_partial_comp: 'yes',
      dry_test_a_mprv_full: 'na',
      dry_maint_sprinklers: 'yes',
      dry_maint_osy: 'yes',
      dry_maint_aux_drains: 'yes',
    } as Record<string, 'yes' | 'no' | 'na'>,
    readings: {
      dry_quarterly_supply_psi: '78',
      dry_quarterly_system_air_psi: '34',
      dry_quarterly_qod_psi: '34',
      dry_test_q_static_psi: '78',
      dry_test_q_residual_psi: '65',
      dry_test_a_static_psi: '78',
      dry_test_a_residual_psi: '64',
      dry_trip_partial_water_psi: '78',
      dry_trip_partial_air_psi: '34',
      dry_trip_partial_tripping_psi: '14',
      dry_trip_partial_time_sec: '22',
    },
    deficiencyNotes: {},
    comments:
      'Annual & Quarterly Dry Pipe Sprinkler ITM completed on Loading Canopy Dry Riser #1 (4" Viking Model F-1). Partial trip test tripped at 14 psi air in 22 sec; priming level restored and all auxiliary low-point drains operated and cleared prior to winter season.',
    sixMonthLog: {
      period: 'Jul – Dec 2026',
      year: '2026',
      system: 'Dry Pipe Riser #1 (Viking Model F-1)',
      location: 'Cold Storage Valve Enclosure',
      rows: [
        {
          date: today,
          inspector: 'J. Vance',
          valvesSealed: 'yes',
          gauges: 'OK',
          alarmValveOk: 'yes',
          dryAirStatic: '34',
          dryWaterStatic: '78',
          preactionAirStatic: '',
          preactionWaterStatic: '',
          delugeWaterPressure: '',
          noteRef: '1',
        },
        ...Array.from({ length: 5 }, () => ({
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
        })),
      ],
      notes: '1. Dry pipe air/water pressures normal (34 psi air / 78 psi water); QOD accelerator matched at 34 psi.',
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
