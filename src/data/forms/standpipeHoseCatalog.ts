import { ItmSection } from '../../types/itm';

export const NFPA25_STANDPIPE_HOSE_SECTIONS: ItmSection[] = [
  {
    id: 'sh_inspections_daily',
    title: 'Inspections: Daily',
    frequency: 'Daily',
    applicableFrequencies: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'sh_daily_valve',
        title: 'Dry/Deluge Valve (Cold Weather/Heating Season Only)',
        items: [
          {
            id: 'sh_d_enclosure',
            label:
              'Enclosure, not equipped with a low temperature alarm, is inspected during cold weather to verify a minimum temperature of 40°F (4°C)',
          },
        ],
      },
    ],
  },
  {
    id: 'sh_inspections_weekly',
    title: 'Inspection: Weekly',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'sh_w_bf',
        title: 'Backflow',
        items: [
          { id: 'sh_w_bf_iso', label: 'Isolation valves — open position and locked or supervised' },
          { id: 'sh_w_bf_rpa', label: 'RPA and RPDA — differential-sensing relief valve operating correctly' },
        ],
      },
      {
        id: 'sh_w_cv',
        title: 'Control Valves',
        items: [
          { id: 'sh_w_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'sh_w_cv_seal', label: 'Sealed' },
          { id: 'sh_w_cv_acc', label: 'Accessible' },
          { id: 'sh_w_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'sh_w_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'sh_w_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'sh_w_dd_valve',
        title: 'Dry/Deluge Valve',
        items: [
          {
            id: 'sh_w_dd_enclosure',
            label:
              'Enclosure, where equipped with low temperature alarm, is inspected during cold weather to verify a minimum temperature of 40°F (4°C)',
          },
        ],
      },
      {
        id: 'sh_w_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [
          {
            id: 'sh_w_prv_down',
            label: 'Downstream pressures are in accordance with design criteria',
            readings: [{ key: 'sh_w_prv_down_psi', label: 'Downstream', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'sh_w_prv_sup',
            label: 'Supply pressure is in accordance with design criteria',
            readings: [{ key: 'sh_w_prv_sup_psi', label: 'Supply', unit: 'psi', position: 'inline' }],
          },
          { id: 'sh_w_prv_dmg', label: 'Free of damage or leaks' },
          { id: 'sh_w_prv_trim', label: 'Trim in good operating condition' },
        ],
      },
    ],
  },
  {
    id: 'sh_inspections_monthly',
    title: 'Inspections: Monthly',
    frequency: 'Monthly',
    applicableFrequencies: ['Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'sh_m_gauges',
        items: [
          { id: 'sh_m_g_ok', label: 'Gauges are operable and not physically damaged' },
          { id: 'sh_m_g_air', label: 'Gauges — normal air or nitrogen pressure maintained (not supervised)' },
          {
            id: 'sh_m_g_sys',
            label: 'Gauge on system side of dry valve reads proper ratio of air or nitrogen (not supervised)',
            readings: [{ key: 'sh_m_sys_psi', label: 'System Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'sh_m_g_qod',
            label: 'Gauge on quick-opening device reads the same as system side dry valve gauge (not supervised)',
            readings: [{ key: 'sh_m_qod_psi', label: 'QOD', unit: 'psi', position: 'inline' }],
          },
        ],
      },
      {
        id: 'sh_m_cv',
        title: 'Control Valves (Locked or Supervised)',
        items: [
          { id: 'sh_m_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'sh_m_cv_lock', label: 'Locked or supervised' },
          { id: 'sh_m_cv_acc', label: 'Accessible' },
          { id: 'sh_m_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'sh_m_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'sh_m_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'sh_m_dp',
        title: 'Dry Pipe Valve (Automatic Dry Systems)',
        items: [
          { id: 'sh_m_dp_ext', label: 'Exterior is free of damage' },
          { id: 'sh_m_dp_trim', label: 'Trim valves are in correct (open or closed) position' },
          { id: 'sh_m_dp_inter', label: 'Intermediate chamber is not leaking' },
        ],
      },
      {
        id: 'sh_m_del',
        title: 'Deluge Valve (Semiautomatic Dry System)',
        items: [
          { id: 'sh_m_del_dmg', label: 'Free from physical damage or leaks' },
          { id: 'sh_m_del_elec', label: 'Electrical components are in service' },
          { id: 'sh_m_del_trim', label: 'Trim valves are in the correct (open or closed) position' },
          { id: 'sh_m_del_seat', label: 'Valve seat is not leaking' },
        ],
      },
    ],
  },
  {
    id: 'sh_inspections_quarterly',
    title: 'Inspections: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'sh_q_gauges',
        items: [
          { id: 'sh_q_wf', label: 'Waterflow alarm and supervisory devices are free of damage' },
          {
            id: 'sh_q_g_air',
            label:
              'Gauges — normal air or nitrogen pressure maintained when supervised at a constantly attended location',
            readings: [{ key: 'sh_q_air_psi', label: 'Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'sh_q_g_sys',
            label:
              'Gauge on system side of dry valve reads proper ratio of air or nitrogen when supervised at a constantly attended location',
            readings: [{ key: 'sh_q_sys_psi', label: 'System Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'sh_q_g_qod',
            label:
              'Gauge on quick-opening device reads the same as system side dry valve gauge when supervised at a constantly attended location',
            readings: [{ key: 'sh_q_qod_psi', label: 'QOD', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'sh_q_g_sup',
            label: 'Gauge on supply side of valve reads normal',
            readings: [{ key: 'sh_q_sup_psi', label: 'Supply', unit: 'psi', position: 'inline' }],
          },
        ],
      },
      {
        id: 'sh_q_cv',
        title: 'Control Valves (Electronically Supervised)',
        items: [
          { id: 'sh_q_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'sh_q_cv_sup', label: 'Electronically supervised' },
          { id: 'sh_q_cv_acc', label: 'Accessible' },
          { id: 'sh_q_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'sh_q_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'sh_q_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'sh_q_hose_valves',
        title: 'Hose Valves',
        items: [
          { id: 'sh_q_hv_caps', label: 'Caps are in place and not damaged' },
          { id: 'sh_q_hv_threads', label: 'Hose threads are not damaged' },
          { id: 'sh_q_hv_handles', label: 'Valve handles are present and not damaged' },
          { id: 'sh_q_hv_gaskets', label: 'Gaskets are not damaged or deteriorated' },
          { id: 'sh_q_hv_leaks', label: 'Valves are not leaking' },
          { id: 'sh_q_hv_obs', label: 'Valves are not obstructed' },
          { id: 'sh_q_hv_op', label: 'Valves are capable of normal operation' },
        ],
      },
      {
        id: 'sh_q_fdc',
        title: 'Fire Department Connections',
        items: [
          { id: 'sh_q_fdc_vis', label: 'Visible and accessible' },
          { id: 'sh_q_fdc_coup', label: 'Couplings/swivels operate correctly' },
          { id: 'sh_q_fdc_plugs', label: 'Plugs/caps are in place' },
          { id: 'sh_q_fdc_gask', label: 'Gaskets are not damaged' },
          { id: 'sh_q_fdc_signs', label: 'Identification signs are in place' },
          { id: 'sh_q_fdc_chk', label: 'Check valve is not leaking' },
          { id: 'sh_q_fdc_drain', label: 'Automatic drain valve in place and operating properly' },
          { id: 'sh_q_fdc_clap', label: 'FDC clapper is functional' },
          { id: 'sh_q_fdc_int', label: 'Interior is clear of obstructions (unless locked)' },
          { id: 'sh_q_fdc_pipe', label: 'Visible piping supplying the fire department connection is undamaged' },
        ],
      },
    ],
  },
  {
    id: 'sh_inspections_annual',
    title: 'Inspections: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'sh_a_valves',
        items: [
          { id: 'sh_a_dp_int', label: 'Dry pipe valve interior inspection following trip test' },
          { id: 'sh_a_del_int', label: 'Deluge valve interior inspection following trip test' },
          { id: 'sh_a_hyd_sign', label: 'Hydraulic design information attached securely and legible' },
        ],
      },
      {
        id: 'sh_a_cabinet',
        title: 'Hose Cabinet',
        items: [
          { id: 'sh_a_cab_vis', label: 'Visible and accessible' },
          { id: 'sh_a_cab_dmg', label: 'No damaged or corroded components' },
          { id: 'sh_a_cab_door', label: 'Cabinet door is not difficult to open and opens fully' },
          { id: 'sh_a_cab_glass', label: 'Glass is not broken' },
          { id: 'sh_a_cab_break', label: 'Glass break device is present and attached' },
          { id: 'sh_a_cab_id', label: 'Cabinet is properly identified' },
          { id: 'sh_a_cab_lock', label: 'Lock (in break-glass type) is functional' },
          { id: 'sh_a_cab_cont', label: 'Contents are present and accessible' },
        ],
      },
      {
        id: 'sh_a_fdc',
        title: 'Fire Department Connections',
        items: [
          {
            id: 'sh_a_fdc_locked',
            label: 'Interior of connection with locked plugs or caps is free of obstructions',
          },
        ],
      },
      {
        id: 'sh_a_nozzle',
        title: 'Nozzle (Inspected per NFPA 1962)',
        items: [
          { id: 'sh_a_noz_pres', label: 'Hose nozzle is present' },
          { id: 'sh_a_noz_gask', label: 'Gasket is not missing or deteriorated' },
          { id: 'sh_a_noz_obs', label: 'Nozzle is not obstructed' },
          { id: 'sh_a_noz_op', label: 'Nozzle operates smoothly' },
        ],
      },
      {
        id: 'sh_a_hose',
        title: 'Hose (Inspected per NFPA 1962)',
        items: [
          { id: 'sh_a_h_mild', label: 'No mildew, cuts, abrasions, and deterioration' },
          { id: 'sh_a_h_gask', label: 'Gaskets are not missing or deteriorated' },
          { id: 'sh_a_h_threads', label: 'Threads on coupling are not incompatible' },
          { id: 'sh_a_h_conn', label: 'Hose connected to hose rack nipple or valve' },
          { id: 'sh_a_h_date', label: 'Hose test is to date' },
          { id: 'sh_a_h_rerack', label: 'Hose has been reracked, rereeled, or rerolled' },
        ],
      },
      {
        id: 'sh_a_storage',
        title: 'Hose Storage Device',
        items: [
          { id: 'sh_a_hs_vis', label: 'Visible and accessible' },
          { id: 'sh_a_hs_dmg', label: 'Not damaged and operates correctly' },
          { id: 'sh_a_hs_rack', label: 'Hose is properly racked or rolled' },
          { id: 'sh_a_hs_clip', label: 'Nozzle clip in place and nozzle correctly contained' },
          { id: 'sh_a_hs_swing', label: 'If installed in cabinet, will swing out at least 90 degrees' },
        ],
      },
      {
        id: 'sh_a_conn',
        title: 'Hose Connections',
        items: [
          { id: 'sh_a_hc_cap', label: 'Valve cap(s) are not missing or damaged' },
          { id: 'sh_a_hc_conn', label: 'Fire hose connection is not damaged' },
          { id: 'sh_a_hc_handle', label: 'Valve handles are not missing or damaged' },
          { id: 'sh_a_hc_gask', label: 'Cap gaskets are not missing or deteriorated' },
          { id: 'sh_a_hc_leak', label: 'Valve is not leaking' },
          { id: 'sh_a_hc_obs', label: 'Valve does not have any visible or physical obstruction' },
          { id: 'sh_a_hc_prv', label: 'Pressure reducing device is not missing' },
          { id: 'sh_a_hc_op', label: 'Manual, semiautomatic, or dry standpipe valves operate smoothly' },
          { id: 'sh_a_hc_dmg', label: 'Valve is not damaged' },
        ],
      },
      {
        id: 'sh_a_pipe',
        title: 'Pipe and Fittings',
        items: [
          { id: 'sh_a_p_cond', label: 'In good condition with no external corrosion' },
          { id: 'sh_a_p_leak', label: 'No leaks or mechanical damage' },
          { id: 'sh_a_p_align', label: 'Correct alignment with no external loads' },
          { id: 'sh_a_p_cv', label: 'Control valves are not damaged' },
          { id: 'sh_a_p_supp', label: 'No missing or damaged supporting devices' },
        ],
      },
      {
        id: 'sh_a_bldg',
        title: 'Building',
        items: [
          {
            id: 'sh_a_b_freeze',
            label:
              'Prior to onset of freezing weather, all openings are closed and water-filled pipe is not exposed to freezing temperatures',
          },
          { id: 'sh_a_b_heat', label: "Heat trace is per manufacturer's instructions" },
          { id: 'sh_a_b_lowtemp', label: 'Low temp alarm is free of physical damage' },
        ],
      },
    ],
  },
  {
    id: 'sh_inspections_5yr',
    title: 'Inspection: Five Year',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'sh_5y_items',
        items: [
          { id: 'sh_5y_obst', label: 'Obstruction inspection — no foreign or obstructing material found' },
          { id: 'sh_5y_chk', label: 'Check valve — internal moves freely and in good condition' },
          { id: 'sh_5y_bf', label: 'Backflow — internal inspection' },
          {
            id: 'sh_5y_str',
            label: 'Internal inspection of dry pipe and preaction/deluge valve strainers filters and orifices',
          },
        ],
      },
    ],
  },
  {
    id: 'sh_test_quarterly',
    title: 'Test: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'sh_tq_items',
        items: [
          { id: 'sh_tq_gong', label: 'Alarm devices — water motor gong' },
          {
            id: 'sh_tq_main_drain',
            label:
              'Main drain test — if the sole supply is through a backflow preventer or pressure-reducing valve',
            readings: [
              { key: 'sh_tq_static_psi', label: 'Static psi:', unit: 'psi', position: 'below' },
              { key: 'sh_tq_residual_psi', label: 'Residual psi:', unit: 'psi', position: 'below' },
            ],
          },
          {
            id: 'sh_tq_md_diff',
            label: 'Do results differ by more than 10% from previous test?',
            isMainDrainDiffCheck: true,
            mainDrainStaticKey: 'sh_tq_static_psi',
            mainDrainResidualKey: 'sh_tq_residual_psi',
          },
          { id: 'sh_tq_priming', label: 'Priming water level tested' },
          { id: 'sh_tq_qod', label: 'Quick-opening device tested' },
        ],
      },
      {
        id: 'sh_tq_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [{ id: 'sh_tq_mprv_part', label: 'Partial flow test performed to exercise valve' }],
      },
    ],
  },
  {
    id: 'sh_test_semiannual',
    title: 'Test: Semiannual',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'sh_ts_items',
        items: [
          { id: 'sh_ts_sup', label: 'Valve supervisory switch(es) functioning' },
          {
            id: 'sh_ts_alarm',
            label: "Alarm devices (vane and pressure switch type) — inspector's test or bypass opened and observed waterflow",
          },
        ],
      },
    ],
  },
  {
    id: 'sh_test_annual',
    title: 'Test: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'sh_ta_items',
        items: [
          { id: 'sh_ta_sup', label: 'Supervisory switch functioning' },
          { id: 'sh_ta_air_maint', label: 'Automatic air pressure maintenance device functioning' },
          {
            id: 'sh_ta_bf',
            label: 'Backflow preventer — forward flow test at a minimum flow rate of the system demand',
          },
          { id: 'sh_ta_vstat', label: 'Valve status test performed' },
          {
            id: 'sh_ta_lowtemp',
            label: 'Low temperature alarm (if installed) at the beginning of heating season',
          },
          { id: 'sh_ta_lowair', label: "Low air alarm tested per manufacturer's instructions" },
          {
            id: 'sh_ta_prv_part',
            label: 'Partial flow test for hose connection and hose rack assembly pressure regulating device',
          },
          { id: 'sh_ta_hv_op', label: 'Hose valves — Class I and Class III — fully open and close valves' },
          {
            id: 'sh_ta_noz',
            label: 'Hose nozzle — per NFPA 1962 (tested at same frequency as the hose it is attached)',
          },
          {
            id: 'sh_ta_cv_full',
            label: 'All control valves operated through full range of motion and returned to normal position',
          },
        ],
      },
      {
        id: 'sh_ta_main_drain',
        title: 'Main Drain Test',
        headerReadings: [
          { key: 'sh_ta_static_psi', label: 'Static psi', unit: 'psi', position: 'above' },
          { key: 'sh_ta_residual_psi', label: 'Residual psi', unit: 'psi', position: 'above' },
        ],
        items: [
          {
            id: 'sh_ta_md_diff',
            label: 'Do results differ by more than 10% from previous test?',
            isMainDrainDiffCheck: true,
            mainDrainStaticKey: 'sh_ta_static_psi',
            mainDrainResidualKey: 'sh_ta_residual_psi',
          },
        ],
      },
      {
        id: 'sh_ta_dp_trip',
        title: 'Dry Pipe Valve Trip Test (Partial Flow)',
        headerReadings: [
          { key: 'sh_ta_dp_w_psi', label: 'Water pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'sh_ta_dp_a_psi', label: 'Air pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'sh_ta_dp_trip_psi', label: 'Tripping air pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'sh_ta_dp_time', label: 'Trip time', unit: 'sec', unitSuffix: '(sec)', position: 'above' },
        ],
        items: [{ id: 'sh_ta_dp_comp', label: 'Results compared to previous test' }],
      },
      {
        id: 'sh_ta_deluge_trip',
        title: 'Deluge Valve Full Flow Trip Test',
        headerReadings: [
          { key: 'sh_ta_del_psi', label: 'Pressure reading at deluge valve', unit: 'psi', unitSuffix: 'psi', position: 'above' },
        ],
        items: [
          {
            id: 'sh_ta_del_hyd',
            label: 'Compare if pressure readings to hydraulic design/water supply meets requirements',
          },
          { id: 'sh_ta_del_air', label: 'Air maintenance device (if provided) works correctly' },
        ],
      },
      {
        id: 'sh_ta_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [{ id: 'sh_ta_mprv_full', label: 'Full flow test performed and compared to previous test' }],
      },
    ],
  },
  {
    id: 'sh_test_3yr',
    title: 'Tests: Three Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'sh_t3_items',
        items: [
          {
            id: 'sh_t3_hose_hydro',
            label: 'Hose hydrostatically tested in accordance with NFPA 1962 (for hose older than 5 years)',
          },
          { id: 'sh_t3_hv_class2', label: 'Hose valves — Class II — fully open and close valves' },
        ],
      },
      {
        id: 'sh_t3_dp_full',
        title: 'Dry Pipe Valve Full Flow Trip Test',
        headerReadings: [
          { key: 'sh_t3_dp_w_psi', label: 'Water pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'sh_t3_dp_a_psi', label: 'Air pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'sh_t3_dp_trip_psi', label: 'Tripping air pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'sh_t3_dp_time', label: 'Trip time', unit: 'sec', unitSuffix: '(sec)', position: 'above' },
          { key: 'sh_t3_dp_deliv', label: 'Water delivery time', unit: 'min/sec', unitSuffix: '(min/sec)', position: 'above' },
        ],
        items: [
          { id: 'sh_t3_dp_comp', label: 'Results comparable to previous years' },
          { id: 'sh_t3_dp_leak', label: 'Dry pipe system tested for leakage' },
        ],
      },
    ],
  },
  {
    id: 'sh_test_5yr',
    title: 'Test: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'sh_t5_items',
        headerReadings: [
          { key: 'sh_t5_static_psi', label: 'Static pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'sh_t5_total_gpm', label: 'Total flow', unit: 'gpm', unitSuffix: '(gpm)', position: 'above' },
          { key: 'sh_t5_top_psi', label: 'Pressure at topmost outlet', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
        ],
        items: [
          { id: 'sh_t5_gauges', label: 'Gauges tested or replaced' },
          { id: 'sh_t5_hydro', label: 'Hydrostatic test (manual and semiautomatic dry only)' },
          { id: 'sh_t5_flow', label: 'Flow test (all automatic systems)' },
          {
            id: 'sh_t5_prv_flow',
            label: 'Hose connection pressure-reducing/restricting valves — flow test (see continuation sheet)',
          },
        ],
      },
      {
        id: 'sh_t5_fdc',
        title: 'Fire Department Connections',
        items: [
          {
            id: 'sh_t5_fdc_hydro',
            label:
              'Piping from fire department connection to fire department connection check valve has been hydrostatically tested at 150 psi (10 bar) for at least 2 hours',
          },
        ],
      },
    ],
  },
  {
    id: 'sh_routine_maint',
    title: 'Routine Maintenance',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'sh_maint_items',
        items: [
          { id: 'sh_m_rerack', label: 'Re-rack hose with folds in different position annually' },
          { id: 'sh_m_drain_dry', label: 'Drain water from all low point drains in dry systems prior to freezing temperatures' },
          { id: 'sh_m_osy', label: 'OS&Y — stems lubricated annually' },
          { id: 'sh_m_lubricate_hv', label: 'Lubricate, repair, or replace hose valves that do not open smoothly or fully' },
        ],
      },
    ],
  },
];
