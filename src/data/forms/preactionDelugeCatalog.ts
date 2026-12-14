import { ItmSection } from '../../types/itm';

export const NFPA25_PREACTION_DELUGE_SECTIONS: ItmSection[] = [
  {
    id: 'pd_inspections_daily',
    title: 'Inspections: Daily',
    frequency: 'Daily',
    applicableFrequencies: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'pd_daily_valve',
        title: 'Preaction and Deluge Valve (Cold Weather/Heating Season Only)',
        items: [
          {
            id: 'pd_daily_enclosure_temp',
            label:
              'Enclosure, not equipped with a low temperature alarm, is inspected during cold weather to verify a minimum temperature of 40°F (4°C)',
          },
        ],
      },
    ],
  },
  {
    id: 'pd_inspections_weekly',
    title: 'Inspections: Weekly',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'pd_weekly_backflow',
        title: 'Backflow',
        items: [
          {
            id: 'pd_w_bf_isolation',
            label: 'Isolation valves — open position and locked or supervised',
          },
          {
            id: 'pd_w_bf_rpa',
            label: 'RPA and RPDA — differential-sensing relief valve operating correctly',
          },
        ],
      },
      {
        id: 'pd_weekly_cv',
        title: 'Control Valves',
        items: [
          { id: 'pd_w_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'pd_w_cv_sealed', label: 'Sealed' },
          { id: 'pd_w_cv_acc', label: 'Accessible' },
          {
            id: 'pd_w_cv_piv',
            label: 'Post Indicator Valves (PIVs) are provided with correct wrenches',
          },
          { id: 'pd_w_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'pd_w_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'pd_weekly_pd_valve',
        title: 'Preaction and Deluge Valve',
        items: [
          {
            id: 'pd_w_pd_enclosure',
            label:
              'Enclosure, where equipped with low temperature alarm, is inspected during cold weather to verify a minimum temperature of 40°F (4°C)',
          },
        ],
      },
      {
        id: 'pd_weekly_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [
          {
            id: 'pd_w_prv_down',
            label: 'Downstream pressures are in accordance with design criteria',
            readings: [{ key: 'pd_w_prv_down_psi', label: 'Downstream', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'pd_w_prv_sup',
            label: 'Supply pressure is in accordance with design criteria',
            readings: [{ key: 'pd_w_prv_sup_psi', label: 'Supply', unit: 'psi', position: 'inline' }],
          },
          { id: 'pd_w_prv_dmg', label: 'Free of damage or leaks' },
          { id: 'pd_w_prv_trim', label: 'Trim in good operating condition' },
        ],
      },
    ],
  },
  {
    id: 'pd_inspections_monthly',
    title: 'Inspections: Monthly',
    frequency: 'Monthly',
    applicableFrequencies: ['Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'pd_monthly_gauges',
        items: [
          { id: 'pd_m_gauges_ok', label: 'Gauges are operable and not physically damaged' },
          {
            id: 'pd_m_gauges_air',
            label: 'Gauges — normal air or nitrogen pressure maintained (not supervised)',
          },
          {
            id: 'pd_m_gauge_sys',
            label: 'Gauge on system side of dry valve reads proper ratio of air or nitrogen (not supervised)',
            readings: [{ key: 'pd_m_sys_air_psi', label: 'System Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'pd_m_gauge_qod',
            label: 'Gauge on quick-opening device reads the same as system side dry valve gauge (not supervised)',
            readings: [{ key: 'pd_m_qod_psi', label: 'QOD', unit: 'psi', position: 'inline' }],
          },
        ],
      },
      {
        id: 'pd_monthly_cv',
        title: 'Control Valves (Locked or Supervised)',
        items: [
          { id: 'pd_m_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'pd_m_cv_locked', label: 'Locked or supervised' },
          { id: 'pd_m_cv_acc', label: 'Accessible' },
          {
            id: 'pd_m_cv_piv',
            label: 'Post Indicator Valves (PIVs) are provided with correct wrenches',
          },
          { id: 'pd_m_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'pd_m_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'pd_monthly_pd_valve',
        title: 'Preaction/Deluge Valve',
        items: [
          { id: 'pd_m_pd_dmg', label: 'Free from physical damage or leaks' },
          { id: 'pd_m_pd_elec', label: 'Electrical components are in service' },
          { id: 'pd_m_pd_trim', label: 'Trim valves are in the correct (open or closed) position' },
          { id: 'pd_m_pd_seat', label: 'Valve seat is not leaking' },
        ],
      },
    ],
  },
  {
    id: 'pd_inspections_quarterly',
    title: 'Inspections: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'pd_quarterly_gauges',
        items: [
          {
            id: 'pd_q_gauges_sup_air',
            label:
              'Gauges — normal air or nitrogen pressure maintained when supervised at a constantly attended location',
            readings: [{ key: 'pd_q_air_psi', label: 'Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'pd_q_gauge_sys_sup',
            label:
              'Gauge on system side of dry valve reads proper ratio of air or nitrogen when supervised at a constantly attended location',
            readings: [{ key: 'pd_q_sys_air_psi', label: 'System Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'pd_q_gauge_qod_sup',
            label:
              'Gauge on quick-opening device reads the same as system side dry valve gauge when supervised at a constantly attended location',
            readings: [{ key: 'pd_q_qod_psi', label: 'QOD', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'pd_q_gauge_supply',
            label: 'Gauge on supply side of valve reads normal',
            readings: [{ key: 'pd_q_supply_psi', label: 'Supply', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'pd_q_waterflow',
            label: 'Waterflow alarm and supervisory devices are free of damage',
          },
        ],
      },
      {
        id: 'pd_quarterly_fdc',
        title: 'Fire Department Connections',
        items: [
          { id: 'pd_q_fdc_vis', label: 'Visible and accessible' },
          { id: 'pd_q_fdc_coup', label: 'Coupling/swivels operate correctly' },
          { id: 'pd_q_fdc_plugs', label: 'Plugs/caps are in place' },
          { id: 'pd_q_fdc_gask', label: 'Gaskets are not damaged' },
          { id: 'pd_q_fdc_signs', label: 'Identification signs are in place' },
          { id: 'pd_q_fdc_chk', label: 'Check valve is not leaking' },
          { id: 'pd_q_fdc_drain', label: 'Automatic drain valve in place and operating correctly' },
          { id: 'pd_q_fdc_clap', label: 'Clapper operates correctly' },
          { id: 'pd_q_fdc_int', label: 'Interior is clear of obstructions (unless locked)' },
          {
            id: 'pd_q_fdc_pipe',
            label: 'Visible piping supplying the fire department connection is undamaged',
          },
        ],
      },
      {
        id: 'pd_quarterly_prv',
        title: 'Pressure-Reducing Valve',
        items: [
          { id: 'pd_q_prv_open', label: 'In the open position and not leaking' },
          { id: 'pd_q_prv_maint', label: 'Maintaining downstream pressure' },
          { id: 'pd_q_prv_wheel', label: 'In good condition, with handwheel installed and unbroken' },
        ],
      },
      {
        id: 'pd_quarterly_cv_elec',
        title: 'Control Valves (Electronically Supervised)',
        items: [
          { id: 'pd_q_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'pd_q_cv_sup', label: 'Electronically supervised' },
          { id: 'pd_q_cv_acc', label: 'Accessible' },
          {
            id: 'pd_q_cv_piv',
            label: 'Post Indicator Valves (PIVs) are provided with correct wrenches',
          },
          { id: 'pd_q_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'pd_q_cv_sign', label: 'Proper signage' },
        ],
      },
    ],
  },
  {
    id: 'pd_inspections_annual',
    title: 'Inspections: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'pd_annual_hyd',
        items: [
          {
            id: 'pd_a_hyd_sign',
            label: 'Hydraulic design information sign is securely attached to riser and legible',
          },
        ],
      },
      {
        id: 'pd_annual_sprinklers',
        title: 'Sprinklers (visible)',
        items: [
          { id: 'pd_a_spr_dmg', label: 'No damage or leaks' },
          { id: 'pd_a_spr_corr', label: 'Free of corrosion, foreign material, or paint' },
          { id: 'pd_a_spr_ori', label: 'Installed in proper orientation' },
          { id: 'pd_a_spr_bulb', label: 'Fluid in glass bulbs' },
          {
            id: 'pd_a_spr_spare',
            label: 'Spare sprinklers — proper number and type, including installation wrench',
          },
          { id: 'pd_a_spr_load', label: 'Loading — sprinklers are free of dust' },
          {
            id: 'pd_a_spr_paint',
            label: 'No paint or coating other than that applied by the manufacturer',
          },
          {
            id: 'pd_a_spr_esc',
            label: 'Escutcheons/cover plates are present and installed correctly',
          },
          { id: 'pd_a_spr_clear', label: 'Minimum clearance between sprinklers and storage' },
        ],
      },
      {
        id: 'pd_annual_hangers',
        title: 'Hangers/Seismic Bracing',
        items: [{ id: 'pd_a_hangers', label: 'Not damaged or loose' }],
      },
      {
        id: 'pd_annual_pipes',
        title: 'Pipes and Fittings',
        items: [
          { id: 'pd_a_pipe_cond', label: 'In good condition and no external corrosion' },
          { id: 'pd_a_pipe_leak', label: 'No leaks or mechanical damage' },
          { id: 'pd_a_pipe_align', label: 'Correct alignment and no external loads' },
        ],
      },
      {
        id: 'pd_annual_fdc',
        title: 'Fire Department Connections',
        items: [
          {
            id: 'pd_a_fdc_locked',
            label: 'Interior of connection with locked plugs or caps is free of obstructions',
          },
        ],
      },
      {
        id: 'pd_annual_pd_valve',
        title: 'Preaction/Deluge Valve',
        items: [
          { id: 'pd_a_pd_int', label: 'Interior inspection following trip test' },
          { id: 'pd_a_pd_det', label: 'Detection device condition inspection' },
        ],
      },
      {
        id: 'pd_annual_bldg',
        title: 'Building',
        items: [
          {
            id: 'pd_a_bldg_freeze',
            label:
              'Prior to onset of freezing weather, all openings are closed and water-filled pipe is not exposed to freezing temperatures',
          },
          { id: 'pd_a_bldg_heat', label: "Heat trace is per manufacturer's instructions" },
          { id: 'pd_a_bldg_lowtemp', label: 'Low temp alarm is free of physical damage' },
        ],
      },
    ],
  },
  {
    id: 'pd_inspections_5yr',
    title: 'Inspections: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'pd_5yr_items',
        items: [
          {
            id: 'pd_5y_obst',
            label: 'Obstruction inspection — no foreign or obstructing material is found',
          },
          { id: 'pd_5y_chk', label: 'Check valve — internal moves freely and in good condition' },
          {
            id: 'pd_5y_str',
            label:
              'Internal inspection of preaction/deluge valve strainers, filters, restricted orifices, and diaphragm chambers',
          },
          {
            id: 'pd_5y_reset',
            label: 'Internal inspection of valves that can be reset without removal of faceplate',
          },
          { id: 'pd_5y_bf', label: 'Internal inspection of backflow' },
        ],
      },
    ],
  },
  {
    id: 'pd_test_quarterly',
    title: 'Test: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'pd_tq_items',
        items: [
          { id: 'pd_tq_gong', label: 'Alarm devices — water motor gong' },
          {
            id: 'pd_tq_det_low_air',
            label: 'Detection system low air pressure supervisory device',
          },
          {
            id: 'pd_tq_main_drain',
            label:
              'Main drain test, if the sole supply is through a backflow preventer or pressure-reducing valve',
            readings: [
              { key: 'pd_tq_static_psi', label: 'Static psi', unit: 'psi', position: 'below' },
              { key: 'pd_tq_residual_psi', label: 'Residual psi', unit: 'psi', position: 'below' },
            ],
          },
          {
            id: 'pd_tq_md_diff',
            label: 'Do results differ by more than 10% from previous test?',
            isMainDrainDiffCheck: true,
            mainDrainStaticKey: 'pd_tq_static_psi',
            mainDrainResidualKey: 'pd_tq_residual_psi',
          },
          { id: 'pd_tq_priming', label: 'Priming water — test level' },
          { id: 'pd_tq_low_air', label: "Low air alarm — test per manufacturer's instructions" },
        ],
      },
      {
        id: 'pd_tq_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [{ id: 'pd_tq_mprv_part', label: 'Partial flow test performed to exercise valve' }],
      },
    ],
  },
  {
    id: 'pd_test_semiannual',
    title: 'Test: Semiannual',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'pd_ts_items',
        items: [
          { id: 'pd_ts_sup', label: 'Valve supervisory switch(es) function' },
          {
            id: 'pd_ts_alarm',
            label: "Alarm devices — inspector's test or bypass opened and observed waterflow",
          },
        ],
      },
    ],
  },
  {
    id: 'pd_test_annual',
    title: 'Test: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'pd_ta_items',
        items: [
          { id: 'pd_ta_sup', label: 'Valve supervisory switch(es) function' },
          {
            id: 'pd_ta_low_temp',
            label: 'Low temperature alarm (if installed) at the beginning of heating season',
          },
          {
            id: 'pd_ta_cv',
            label:
              'All control valves operated through full range of motion and returned to normal position',
          },
          { id: 'pd_ta_prv', label: 'Pressure reducing valve partial flow test' },
          { id: 'pd_ta_air_maint', label: 'Automatic air maintenance device functional' },
          { id: 'pd_ta_vstatus', label: 'Valve status test performed' },
          {
            id: 'pd_ta_bf',
            label:
              'Backflow preventer — forward flow test at a minimum flow rate of the system demand',
          },
        ],
      },
      {
        id: 'pd_ta_main_drain',
        title: 'Main Drain Test',
        headerReadings: [
          { key: 'pd_ta_static_psi', label: 'Static psi', unit: 'psi', position: 'above' },
          { key: 'pd_ta_residual_psi', label: 'Residual psi', unit: 'psi', position: 'above' },
        ],
        items: [
          {
            id: 'pd_ta_md_diff',
            label: 'Do results differ by more than 10% from previous test?',
            isMainDrainDiffCheck: true,
            mainDrainStaticKey: 'pd_ta_static_psi',
            mainDrainResidualKey: 'pd_ta_residual_psi',
          },
        ],
      },
      {
        id: 'pd_ta_deluge_full',
        title: 'Full Flow Trip Test (Deluge Valve)',
        items: [
          {
            id: 'pd_ta_del_noz',
            label: 'Unobstructed discharge from all nozzles',
            readings: [
              {
                key: 'pd_ta_del_valve_psi',
                label: 'Pressure reading at deluge valve',
                unit: 'psi',
                position: 'below',
              },
            ],
          },
          {
            id: 'pd_ta_del_hyd',
            label: 'Compare if pressure readings to hydraulic design/water supply meets requirements',
          },
          { id: 'pd_ta_del_man', label: 'Manual release functions correctly' },
          { id: 'pd_ta_del_stat', label: 'Valve status test performed' },
          {
            id: 'pd_ta_del_rem',
            label: 'Pressure reading at most remote nozzle or sprinkler',
            readings: [{ key: 'pd_ta_del_rem_psi', label: 'Remote', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'pd_ta_del_air',
            label: 'Air maintenance device functions correctly (if provided)',
          },
        ],
      },
      {
        id: 'pd_ta_pre_partial',
        title: 'Preaction Partial Flow Trip Test',
        headerReadings: [
          { key: 'pd_pre_p_w_psi', label: 'Water pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'pd_pre_p_a_psi', label: 'Air pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'pd_pre_p_trip_psi', label: 'Tripping air pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'pd_pre_p_time_sec', label: 'Trip time', unit: 'sec', unitSuffix: '(sec)', position: 'above' },
          { key: 'pd_pre_p_deliv_min', label: 'Water delivery time', unit: 'min.', unitSuffix: '(min.)', position: 'above' },
        ],
        items: [
          {
            id: 'pd_ta_pre_p_trip',
            label: 'Preaction valve — trip test with partially open control valve',
          },
          { id: 'pd_ta_pre_p_comp', label: 'Results compared to previous results' },
        ],
      },
    ],
  },
  {
    id: 'pd_test_3yr',
    title: 'Test: Three Year Preaction Full Flow Trip Test',
    frequency: 'Five Years',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'pd_t3_pre_full',
        headerReadings: [
          { key: 'pd_pre_f_w_psi', label: 'Water pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'pd_pre_f_a_psi', label: 'Air pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'pd_pre_f_trip_psi', label: 'Tripping air pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'pd_pre_f_time_sec', label: 'Trip time', unit: 'sec', unitSuffix: '(sec)', position: 'above' },
          { key: 'pd_pre_f_deliv_min', label: 'Water delivery time', unit: 'min.', unitSuffix: '(min.)', position: 'above' },
        ],
        items: [
          {
            id: 'pd_t3_pre_trip',
            label: 'Preaction valve — trip test with open control valve',
          },
          { id: 'pd_t3_pre_comp', label: 'Results compared to previous results' },
          { id: 'pd_t3_pre_leak', label: 'Preaction system tested for air leakage' },
        ],
      },
    ],
  },
  {
    id: 'pd_test_5yr',
    title: 'Test: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'pd_t5_gen',
        items: [
          { id: 'pd_t5_gauges', label: 'Gauges tested or replaced' },
          {
            id: 'pd_t5_prv',
            label: 'Sprinkler pressure-reducing valve — flow test and comparable to previous results',
          },
        ],
      },
      {
        id: 'pd_t5_fdc',
        title: 'Fire Department Connections',
        items: [
          {
            id: 'pd_t5_fdc_hydro',
            label:
              'Piping from fire department connection to fire department connection check valve has been hydrostatically tested at 150 psi (10 bar) for at least 2 hours',
          },
        ],
      },
    ],
  },
  {
    id: 'pd_routine_maint',
    title: 'Routine Maintenance',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'pd_maint_items',
        items: [
          {
            id: 'pd_m_sprinklers',
            label: 'Sprinklers/pilot sprinklers tested or replaced per appropriate testing schedule',
          },
          { id: 'pd_m_osy', label: 'OS&Y — stems lubricated annually' },
          {
            id: 'pd_m_leaks',
            label: 'Leaks causing drops in supervisory air pressure or electrical malfunctions causing alarms fixed',
          },
          {
            id: 'pd_m_interior',
            label: 'Interior of valve cleaned after trip test and internal inspection',
          },
          {
            id: 'pd_m_aux',
            label: 'Operate auxiliary drains after system operation and before freezing conditions',
          },
        ],
      },
    ],
  },
];
