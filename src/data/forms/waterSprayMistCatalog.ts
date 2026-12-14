import { ItmSection } from '../../types/itm';

export const NFPA25_WATER_SPRAY_SECTIONS: ItmSection[] = [
  {
    id: 'ws_inspections_daily',
    title: 'Inspections: Daily',
    frequency: 'Daily',
    applicableFrequencies: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'ws_daily_deluge',
        title: 'Deluge Valve (Cold Weather/Heating Season Only)',
        items: [
          {
            id: 'ws_d_enclosure',
            label:
              'Enclosure, not equipped with a low temperature alarm, is inspected during cold weather to verify a minimum temperature of 40°F (4°C)',
          },
        ],
      },
    ],
  },
  {
    id: 'ws_inspections_weekly',
    title: 'Inspections: Weekly',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly', 'Monthly', 'Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'ws_w_bf',
        title: 'Backflow',
        items: [
          { id: 'ws_w_bf_iso', label: 'Isolation valves — open position and locked or supervised' },
          { id: 'ws_w_bf_rpa', label: 'RPA and RPDA — differential-sensing relief valve operating correctly' },
        ],
      },
      {
        id: 'ws_w_cv',
        title: 'Control Valves',
        items: [
          { id: 'ws_w_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'ws_w_cv_seal', label: 'Sealed' },
          { id: 'ws_w_cv_acc', label: 'Accessible' },
          { id: 'ws_w_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'ws_w_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'ws_w_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'ws_w_del',
        title: 'Deluge Valve',
        items: [
          {
            id: 'ws_w_del_enc',
            label:
              'Enclosure, where equipped with low temperature alarm, is inspected during cold weather to verify a minimum temperature of 40°F (4°C)',
          },
        ],
      },
    ],
  },
  {
    id: 'ws_inspections_monthly',
    title: 'Inspections: Monthly',
    frequency: 'Monthly',
    applicableFrequencies: ['Monthly', 'Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'ws_m_gauges',
        items: [
          { id: 'ws_m_g_op', label: 'Gauges are operable and not physically damaged' },
          {
            id: 'ws_m_g_air',
            label: 'Gauges — normal air or nitrogen pressure maintained (not supervised)',
            readings: [{ key: 'ws_m_air_psi', label: 'Air/N2', unit: 'psi', position: 'inline' }],
          },
        ],
      },
      {
        id: 'ws_m_cv',
        title: 'Control Valves (Locked or Supervised)',
        items: [
          { id: 'ws_m_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'ws_m_cv_lock', label: 'Locked or supervised' },
          { id: 'ws_m_cv_acc', label: 'Accessible' },
          { id: 'ws_m_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'ws_m_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'ws_m_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'ws_m_del',
        title: 'Deluge Valve',
        items: [
          { id: 'ws_m_del_dmg', label: 'Free from physical damage or leaks' },
          { id: 'ws_m_del_elec', label: 'Electrical components are in service' },
          { id: 'ws_m_del_trim', label: 'Trim valves are in the correct (open or closed) position' },
          { id: 'ws_m_del_seat', label: 'Valve seat is not leaking' },
          { id: 'ws_m_del_det', label: 'Detection system gauge (if provided) — normal pressure is being maintained' },
        ],
      },
      {
        id: 'ws_m_uhswss',
        title: 'UHSWSS Detectors',
        items: [
          { id: 'ws_m_uh_dmg', label: 'Free of physical damage' },
          { id: 'ws_m_uh_lens', label: 'Optical detectors (where used) — lenses clean' },
        ],
      },
    ],
  },
  {
    id: 'ws_inspections_quarterly',
    title: 'Inspections: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'ws_q_gauges',
        items: [
          {
            id: 'ws_q_g_sup',
            label: 'Gauges — normal supply water pressure is being maintained',
            readings: [{ key: 'ws_q_sup_psi', label: 'Supply', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'ws_q_g_air',
            label:
              'Gauges — normal air or nitrogen pressure maintained when supervised at a constantly attended location',
            readings: [{ key: 'ws_q_air_psi', label: 'Air/N2', unit: 'psi', position: 'inline' }],
          },
        ],
      },
      {
        id: 'ws_q_cv',
        title: 'Control Valves (Electronically Supervised)',
        items: [
          { id: 'ws_q_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'ws_q_cv_sup', label: 'Electronically supervised' },
          { id: 'ws_q_cv_acc', label: 'Accessible' },
          { id: 'ws_q_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'ws_q_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'ws_q_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'ws_q_drain',
        title: 'Drainage',
        items: [
          { id: 'ws_q_dr_meth', label: 'Method is in good operating condition' },
          { id: 'ws_q_dr_dike', label: 'Retention embankments or dikes are in good condition' },
        ],
      },
    ],
  },
  {
    id: 'ws_inspections_annual',
    title: 'Inspections: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'ws_a_supp',
        title: 'Support/Hangers',
        items: [
          { id: 'ws_a_h_cond', label: 'In good condition (no missing or damaged paint or coating, rust, or corrosion)' },
          { id: 'ws_a_h_att', label: 'Securely attached to structure and piping' },
          { id: 'ws_a_h_miss', label: 'No damaged or missing hangers, braces, and support' },
        ],
      },
      {
        id: 'ws_a_pipe',
        title: 'Pipes and Fittings',
        items: [
          { id: 'ws_a_p_cond', label: 'In good condition with no external corrosion' },
          { id: 'ws_a_p_leak', label: 'No leaks or mechanical damage' },
          { id: 'ws_a_p_align', label: 'Correct alignment with no external loads' },
          { id: 'ws_a_p_lpd', label: 'Low point drains maintained and in proper working order' },
          { id: 'ws_a_p_gask', label: 'Rubber-gasketed fittings in good condition' },
        ],
      },
      {
        id: 'ws_a_noz',
        title: 'Nozzles',
        items: [
          { id: 'ws_a_n_aim', label: 'In place, aimed, and pointed in the direction intended' },
          { id: 'ws_a_n_load', label: 'Free from external loading and corrosion' },
          { id: 'ws_a_n_caps', label: 'Caps or plugs are in place (where required)' },
        ],
      },
      {
        id: 'ws_a_del',
        title: 'Deluge Valve',
        items: [
          { id: 'ws_a_d_trip', label: 'Inspection following trip test' },
          { id: 'ws_a_d_det', label: 'Detection device in good condition' },
        ],
      },
      {
        id: 'ws_a_bldg',
        title: 'Building',
        items: [
          {
            id: 'ws_a_b_freeze',
            label:
              'Prior to onset of freezing weather, all openings are closed and water-filled pipe is not exposed to freezing temperatures',
          },
          { id: 'ws_a_b_heat', label: "Heat trace is per manufacturer's instructions" },
          { id: 'ws_a_b_lowtemp', label: 'Low temp alarm is free of physical damage' },
        ],
      },
    ],
  },
  {
    id: 'ws_inspections_5yr',
    title: 'Inspections: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'ws_5y_items',
        items: [
          { id: 'ws_5y_chk', label: 'Check valve — internal moves freely and in good condition' },
          { id: 'ws_5y_bf', label: 'Backflow — internal inspection' },
          {
            id: 'ws_5y_str',
            label:
              'Internal inspection of deluge valve strainers, filters, restricted orifices, and diaphragm chambers',
          },
        ],
      },
    ],
  },
  {
    id: 'ws_test_quarterly',
    title: 'Test: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'ws_tq_items',
        items: [
          { id: 'ws_tq_gong', label: 'Alarm devices — water motor gong' },
          {
            id: 'ws_tq_main_drain',
            label:
              'Main drain test, if sole supply is through a backflow preventer or pressure-reducing valve',
            readings: [
              { key: 'ws_tq_static_psi', label: 'Static psi', unit: 'psi', position: 'below' },
              { key: 'ws_tq_residual_psi', label: 'Residual psi', unit: 'psi', position: 'below' },
            ],
          },
          {
            id: 'ws_tq_md_diff',
            label: 'Do results differ by more than 10% from previous test?',
            isMainDrainDiffCheck: true,
            mainDrainStaticKey: 'ws_tq_static_psi',
            mainDrainResidualKey: 'ws_tq_residual_psi',
          },
          { id: 'ws_tq_priming', label: 'Deluge valve priming water level tested' },
          { id: 'ws_tq_lowair', label: "Low air alarm tested per manufacturer's instructions (if provided)" },
        ],
      },
    ],
  },
  {
    id: 'ws_test_semiannual',
    title: 'Test: Semiannual',
    frequency: 'Semiannual',
    applicableFrequencies: ['Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'ws_ts_items',
        items: [
          { id: 'ws_ts_sup', label: 'Valve supervisory switch(es) function' },
          {
            id: 'ws_ts_alarm',
            label: "Alarm devices — inspector's test or bypass opened and observed waterflow",
          },
        ],
      },
    ],
  },
  {
    id: 'ws_test_annual',
    title: 'Test: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'ws_ta_items',
        items: [
          { id: 'ws_ta_sup', label: 'Supervisory switch(es) function' },
          { id: 'ws_ta_lowtemp', label: 'Low temp alarm (if installed) at the beginning of heating season' },
        ],
      },
      {
        id: 'ws_ta_main_drain',
        title: 'Main Drain Test',
        headerReadings: [
          { key: 'ws_ta_static_psi', label: 'Static psi', unit: 'psi', position: 'above' },
          { key: 'ws_ta_residual_psi', label: 'Residual psi', unit: 'psi', position: 'above' },
        ],
        items: [
          {
            id: 'ws_ta_md_diff',
            label: 'Do results differ by more than 10% from previous test?',
            isMainDrainDiffCheck: true,
            mainDrainStaticKey: 'ws_ta_static_psi',
            mainDrainResidualKey: 'ws_ta_residual_psi',
          },
          {
            id: 'ws_ta_cv_full',
            label: 'All control valves operated through full range of motion and returned to normal position',
          },
        ],
      },
      {
        id: 'ws_ta_full_flow',
        title: 'Full Flow Trip Test (Deluge Valve)',
        items: [
          {
            id: 'ws_ta_ff_noz',
            label: 'Unobstructed discharge from all nozzles',
            readings: [
              { key: 'ws_ta_rem_noz_psi', label: 'Pressure reading at most remote nozzle', unit: 'psi', position: 'below' },
              { key: 'ws_ta_del_val_psi', label: 'Pressure reading at deluge valve', unit: 'psi', position: 'below' },
            ],
          },
          {
            id: 'ws_ta_ff_hyd',
            label: 'Compare pressure readings to hydraulic design and water supply meets requirements',
          },
          { id: 'ws_ta_ff_man', label: 'Manual release functions correctly' },
          { id: 'ws_ta_ff_stat', label: 'Valve status test performed' },
          { id: 'ws_ta_ff_pat', label: 'Nozzle spray patterns and direction verified' },
          { id: 'ws_ta_ff_air', label: 'Air maintenance device functions correctly' },
          { id: 'ws_ta_ff_str', label: 'Mainline strainer flushed after trip test' },
          {
            id: 'ws_ta_ff_bf',
            label: 'Backflow — forward flow test at a minimum flow rate of the system demand',
          },
          { id: 'ws_ta_ff_nfpa72', label: 'Detection system tested in accordance with NFPA 72' },
        ],
      },
      {
        id: 'ws_ta_resp',
        title: 'System Response Time',
        items: [
          {
            id: 'ws_ta_heat_det',
            label: 'Heat detection responded in',
            readings: [{ key: 'ws_ta_heat_sec', label: 'Heat det.', unit: 'sec', position: 'inline' }],
          },
          {
            id: 'ws_ta_gas_det',
            label: 'Flammable gas detection responded in',
            readings: [{ key: 'ws_ta_gas_sec', label: 'Gas det.', unit: 'sec', position: 'inline' }],
          },
        ],
      },
      {
        id: 'ws_ta_disch',
        title: 'Discharge Time',
        items: [
          {
            id: 'ws_ta_disch_time',
            label: 'Time lapse between operation of detection systems and water delivery time to protected area',
            readings: [{ key: 'ws_ta_disch_sec', label: 'Delivery', unit: 'sec', position: 'inline' }],
          },
          { id: 'ws_ta_uhswss_time', label: 'UHSWSS/response time does not exceed 100 milliseconds' },
        ],
      },
    ],
  },
  {
    id: 'ws_routine_maint',
    title: 'Routine Maintenance',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'ws_maint_items',
        items: [{ id: 'ws_m_osy', label: 'OS&Y — stems lubricated annually' }],
      },
    ],
  },
];

export const NFPA25_WATER_MIST_SECTIONS: ItmSection[] = [
  {
    id: 'wm_inspections_daily',
    title: 'Inspections: Daily',
    frequency: 'Daily',
    applicableFrequencies: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wm_daily_valve',
        title: 'Valve (Cold Weather/Heating Season Only)',
        items: [
          {
            id: 'wm_d_enclosure',
            label:
              'Enclosure, not equipped with a low temperature alarm, is inspected during cold weather to verify a minimum temperature of 40°F (4°C)',
          },
        ],
      },
    ],
  },
  {
    id: 'wm_inspections_weekly',
    title: 'Inspections: Weekly',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly', 'Monthly', 'Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wm_w_bf',
        title: 'Backflow',
        items: [
          { id: 'wm_w_bf_iso', label: 'Isolation valves — open position and locked or supervised' },
          { id: 'wm_w_bf_rpa', label: 'RPA and RPDA — differential-sensing relief valve operating correctly' },
        ],
      },
      {
        id: 'wm_w_cv',
        title: 'Control Valves',
        items: [
          { id: 'wm_w_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'wm_w_cv_seal', label: 'Sealed' },
          { id: 'wm_w_cv_acc', label: 'Accessible' },
          { id: 'wm_w_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'wm_w_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'wm_w_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'wm_w_ddp',
        title: 'Dry/Deluge Valve/Preaction',
        items: [
          {
            id: 'wm_w_ddp_enc',
            label:
              'Enclosure, where equipped with low temperature alarm, is inspected during cold weather to verify a minimum temperature of 40°F (4°C)',
          },
        ],
      },
      {
        id: 'wm_w_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [
          {
            id: 'wm_w_prv_down',
            label: 'Downstream pressures are in accordance with design criteria',
            readings: [{ key: 'wm_w_prv_down_psi', label: 'Downstream', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'wm_w_prv_sup',
            label: 'Supply pressure is in accordance with design criteria',
            readings: [{ key: 'wm_w_prv_sup_psi', label: 'Supply', unit: 'psi', position: 'inline' }],
          },
          { id: 'wm_w_prv_dmg', label: 'Free of damage or leaks' },
          { id: 'wm_w_prv_trim', label: 'Trim in good operating condition' },
        ],
      },
    ],
  },
  {
    id: 'wm_inspections_monthly',
    title: 'Inspections: Monthly',
    frequency: 'Monthly',
    applicableFrequencies: ['Monthly', 'Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wm_m_gauges',
        items: [
          { id: 'wm_m_g_ok', label: 'Gauges are in good operating condition' },
          {
            id: 'wm_m_g_air',
            label: 'Gauges — normal air or nitrogen pressure maintained (unsupervised)',
            readings: [{ key: 'wm_m_air_psi', label: 'Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'wm_m_g_sys',
            label: 'Gauge on system side of dry valve reads proper ratio of air or nitrogen (unsupervised)',
            readings: [{ key: 'wm_m_sys_psi', label: 'System Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'wm_m_g_qod',
            label: 'Gauge on quick-opening device reads the same as system side dry valve gauge (unsupervised)',
            readings: [{ key: 'wm_m_qod_psi', label: 'QOD', unit: 'psi', position: 'inline' }],
          },
          { id: 'wm_m_tank_lvl', label: 'Water circulation tank — water level is full (unsupervised)' },
        ],
      },
      {
        id: 'wm_m_cyl',
        title: 'Compressed Gas Cylinders',
        items: [
          {
            id: 'wm_m_cyl_psi',
            label: 'Cylinder pressure (unsupervised)',
            readings: [{ key: 'wm_m_cyl_psi_val', label: 'Cylinder', unit: 'psi', position: 'inline' }],
          },
        ],
      },
      {
        id: 'wm_m_pump',
        title: 'Standby Pump',
        items: [
          {
            id: 'wm_m_pump_air',
            label: 'Compressed gas supply inlet air pressure',
            readings: [{ key: 'wm_m_pump_air_psi', label: 'Inlet Air', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'wm_m_pump_water',
            label: 'Outlet water pressure',
            readings: [{ key: 'wm_m_pump_out_psi', label: 'Outlet Water', unit: 'psi', position: 'inline' }],
          },
          { id: 'wm_m_pump_trap', label: 'Inspect and empty the moisture trap, oil injection (pneumatic)' },
          { id: 'wm_m_pump_oil', label: 'Oil level on air regulator unit' },
        ],
      },
      {
        id: 'wm_m_cv',
        title: 'System Control Valves (Locked or Supervised)',
        items: [
          { id: 'wm_m_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'wm_m_cv_lock', label: 'Locked or supervised' },
          { id: 'wm_m_cv_acc', label: 'Accessible' },
          { id: 'wm_m_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'wm_m_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'wm_m_cv_sign', label: 'Proper signage' },
        ],
      },
    ],
  },
  {
    id: 'wm_inspections_quarterly',
    title: 'Inspections: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wm_q_gen',
        items: [
          {
            id: 'wm_q_g_air',
            label:
              'Gauges — normal air or nitrogen pressure maintained when supervised at a constantly attended location',
            readings: [{ key: 'wm_q_air_psi', label: 'Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'wm_q_g_sys',
            label:
              'Gauge on system side of dry valve reads proper ratio of air or nitrogen when supervised at a constantly attended location',
            readings: [{ key: 'wm_q_sys_psi', label: 'System Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'wm_q_g_qod',
            label:
              'Gauge on quick-opening device reads the same as system side dry valve gauge when supervised at a constantly attended location',
            readings: [{ key: 'wm_q_qod_psi', label: 'QOD', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'wm_q_g_sup',
            label: 'Gauge on supply side of valve reads normal',
            readings: [{ key: 'wm_q_sup_psi', label: 'Supply', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'wm_q_ws_psi',
            label: 'Water supply pressure',
            readings: [{ key: 'wm_q_ws_psi_val', label: 'Water Supply', unit: 'psi', position: 'inline' }],
          },
          { id: 'wm_q_hp_cyl', label: 'Water storage cylinder (high pressure) water level is full (unsupervised)' },
          { id: 'wm_q_add_cyl', label: 'Additive storage cylinder in good condition' },
          { id: 'wm_q_recirc_lvl', label: 'Water recirculation tank — water level is full (supervised)' },
          { id: 'wm_q_comp_sec', label: 'Compressed gas cylinder properly secured' },
          { id: 'wm_q_wf_dmg', label: 'Waterflow alarm and supervisory device is free of damage' },
          { id: 'wm_q_hyd_sign', label: 'Hydraulic design information sign is securely attached to riser and legible' },
        ],
      },
      {
        id: 'wm_q_alarm',
        title: 'Alarm Valves/Riser Check',
        items: [
          { id: 'wm_q_al_g', label: 'Gauges — normal water pressure maintained' },
          { id: 'wm_q_al_dmg', label: 'Free of damage' },
          { id: 'wm_q_al_pos', label: 'In appropriate open or closed position' },
          { id: 'wm_q_al_acc', label: 'Accessible' },
          { id: 'wm_q_al_ret', label: 'Retard chamber/alarm drains not leaking' },
        ],
      },
      {
        id: 'wm_q_cv',
        title: 'Control Valves (Electronically Supervised)',
        items: [
          { id: 'wm_q_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'wm_q_cv_sup', label: 'Electronically Supervised' },
          { id: 'wm_q_cv_acc', label: 'Accessible' },
          { id: 'wm_q_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'wm_q_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'wm_q_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'wm_q_prv',
        title: 'Pressure-Reducing Valve',
        items: [
          { id: 'wm_q_prv_open', label: 'In the open position and not leaking' },
          { id: 'wm_q_prv_maint', label: 'Maintaining downstream pressure' },
          { id: 'wm_q_prv_wheel', label: 'In good condition, with hand wheels installed and unbroken' },
        ],
      },
    ],
  },
  {
    id: 'wm_inspections_semiannual',
    title: 'Inspections: Semiannual',
    frequency: 'Semiannual',
    applicableFrequencies: ['Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wm_semi_items',
        items: [
          { id: 'wm_s_ind_valves', label: 'Manually operated indicating valves are in proper position' },
          {
            id: 'wm_s_gas_psi',
            label: 'Pressure in electronically supervised and monitored gas cylinder',
            readings: [{ key: 'wm_s_gas_psi_val', label: 'Gas Cyl', unit: 'psi (bar)', position: 'inline' }],
          },
          { id: 'wm_s_hp_lvl', label: 'Water storage cylinder (high pressure) water level is full (supervised)' },
          { id: 'wm_s_pneu', label: 'Pneumatically operated valves and tubing inspected' },
          { id: 'wm_s_wqual', label: 'Water quality checked (first year)' },
          { id: 'wm_s_add_lvl', label: 'Additive agent level is full' },
          { id: 'wm_s_enc_int', label: 'Enclosure integrity verified' },
        ],
      },
    ],
  },
  {
    id: 'wm_inspections_annual',
    title: 'Inspections: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'wm_a_gen',
        items: [
          { id: 'wm_a_hoses', label: 'Hoses are not damaged' },
          { id: 'wm_a_wqual', label: 'Water quality checked (after first year)' },
          { id: 'wm_a_lowtemp', label: 'Low temperature alarm is in good condition' },
        ],
      },
      {
        id: 'wm_a_noz',
        title: 'Nozzles',
        items: [
          { id: 'wm_a_n_dmg', label: 'No signs of physical damage, corrosion, or leaking' },
          { id: 'wm_a_n_bulb', label: 'No loss of fluid in glass bulb heat responsive element' },
          { id: 'wm_a_n_load', label: 'Loading — free of dust' },
          { id: 'wm_a_n_paint', label: 'No paint or coating unless applied by the manufacturer' },
          { id: 'wm_a_n_ori', label: 'Correct orientation' },
          { id: 'wm_a_n_spare', label: 'Correct number and type of spare water mist nozzles' },
        ],
      },
      {
        id: 'wm_a_hangers',
        title: 'Hangers, Braces, and Support',
        items: [{ id: 'wm_a_hang', label: 'Not damaged, loose, or unattached' }],
      },
      {
        id: 'wm_a_hp_cyl',
        title: 'High-Pressure Water Storage Cylinder',
        items: [
          { id: 'wm_a_hp_sec', label: 'Properly secured' },
          { id: 'wm_a_hp_vent', label: 'Vent plug is not ruptured or damaged' },
          { id: 'wm_a_hp_filt', label: 'Filters are clean' },
          { id: 'wm_a_hp_cap', label: 'Inspect cylinder capacity and pressure rating' },
          { id: 'wm_a_hp_comp', label: 'Check cylinder compliance specification' },
          {
            id: 'wm_a_hp_disch',
            label: 'Cylinder pressure on discharge',
            readings: [{ key: 'wm_a_hp_disch_psi', label: 'Discharge', unit: 'psi (bar)', position: 'inline' }],
          },
          { id: 'wm_a_rec_supp', label: 'Water recirculation tank supports and attachments in good condition' },
          { id: 'wm_a_rec_filt', label: 'Water recirculation tank clean filters, strainers, and cyclone separator' },
        ],
      },
      {
        id: 'wm_a_pipe',
        title: 'Piping, Tubing, and Fittings',
        items: [
          { id: 'wm_a_p_mech', label: 'Free of mechanical damage' },
          { id: 'wm_a_p_leak', label: 'Free of leakage' },
          { id: 'wm_a_p_load', label: 'Free of external loads' },
          { id: 'wm_a_p_paint', label: 'Missing or damaged paint or coatings' },
          { id: 'wm_a_p_corr', label: 'Free of corrosion or rust' },
          { id: 'wm_a_p_mis', label: 'Misalignment or trapped sections' },
          { id: 'wm_a_p_lpd', label: 'Low point drains not damaged or corroded' },
        ],
      },
      {
        id: 'wm_a_comp',
        title: 'Compressed Gas Cylinders',
        items: [
          { id: 'wm_a_cg_cap', label: 'Inspect cylinder capacity and pressure rating' },
          { id: 'wm_a_cg_comp', label: 'Check cylinder compliance specification' },
          { id: 'wm_a_cg_spec', label: 'Compressed gas meets specifications' },
        ],
      },
    ],
  },
  {
    id: 'wm_inspections_5yr',
    title: 'Inspection: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'wm_5y_items',
        items: [
          { id: 'wm_5y_al_int', label: 'Alarm valve — interior including strainers, filters, and restricted orifices' },
          { id: 'wm_5y_obst', label: 'Obstruction inspection — no foreign or obstructing material found' },
          { id: 'wm_5y_chk', label: 'Check valve — internal moves freely and in good condition' },
          { id: 'wm_5y_bf', label: 'Backflow — internal inspection' },
          { id: 'wm_5y_cg_ext', label: 'Compressed gas cylinder exterior inspection' },
        ],
      },
    ],
  },
  {
    id: 'wm_test_quarterly',
    title: 'Test: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wm_tq_items',
        items: [
          {
            id: 'wm_tq_flow',
            label: 'Water mist system operated by pressurized gas cylinders or pressurized vessels, nozzles flow upon operation',
          },
        ],
      },
    ],
  },
  {
    id: 'wm_test_semiannual',
    title: 'Test: Semiannual',
    frequency: 'Semiannual',
    applicableFrequencies: ['Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wm_ts_items',
        items: [
          { id: 'wm_ts_alarm', label: 'Alarm device — vane and pressure switch type' },
          { id: 'wm_ts_sup', label: 'Valve supervisory switch(es) function' },
          { id: 'wm_ts_pneu', label: 'Pneumatic slave valve and cycle on off valve test' },
        ],
      },
    ],
  },
  {
    id: 'wm_test_annual',
    title: 'Test: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'wm_ta_gen',
        items: [
          { id: 'wm_ta_sup', label: 'Supervisory switch(es) function' },
          {
            id: 'wm_ta_ws_test',
            label: 'Water supply tested',
            readings: [
              { key: 'wm_ta_ws_psi', label: 'psi', unit: 'psi', position: 'below' },
              { key: 'wm_ta_ws_gpm', label: 'gpm', unit: 'gpm', position: 'below' },
              { key: 'wm_ta_ws_min', label: 'minute duration', unit: 'min', position: 'below' },
            ],
          },
          { id: 'wm_ta_add_qual', label: 'Additive agent quality tested' },
          { id: 'wm_ta_add_inj', label: 'Additive agent injection — full discharge test' },
          { id: 'wm_ta_vstat', label: 'Valve status test' },
          { id: 'wm_ta_standby', label: 'Standby pump operated' },
          {
            id: 'wm_ta_cv_full',
            label: 'All control valves operated through full range of motion and returned to normal position',
          },
        ],
      },
      {
        id: 'wm_ta_bf',
        title: 'Backflow',
        items: [
          { id: 'wm_ta_bf_flow', label: 'Forward flow test at a minimum flow rate of the system demand' },
        ],
      },
      {
        id: 'wm_ta_mprv',
        title: 'Master Pressure-Regulating Valve',
        items: [{ id: 'wm_ta_mprv_full', label: 'Full flow test compared to previous test results' }],
      },
      {
        id: 'wm_ta_recirc',
        title: 'Water Recirculation Tank',
        items: [
          { id: 'wm_ta_rec_op', label: 'Operational test per manufacturers instructions' },
          { id: 'wm_ta_rec_float', label: 'Float-operated valve functions' },
          {
            id: 'wm_ta_rec_out',
            label: 'Pressure at outlet during discharge',
            readings: [{ key: 'wm_ta_rec_out_psi', label: 'Outlet', unit: 'psi', position: 'inline' }],
          },
          { id: 'wm_ta_rec_bf', label: 'Backflow preventer functions' },
        ],
      },
      {
        id: 'wm_ta_pneu',
        title: 'Pneumatic Valves',
        items: [{ id: 'wm_ta_pn_sol', label: 'Solenoid release for electronic and manual release' }],
      },
      {
        id: 'wm_ta_fft',
        title: 'Full Flow Trip Test',
        items: [
          { id: 'wm_ta_fft_noz', label: 'Unobstructed discharge from all nozzles' },
          {
            id: 'wm_ta_fft_cv_psi',
            label: 'Pressure reading at control valve',
            readings: [{ key: 'wm_ta_fft_cv_psi_val', label: 'Control Valve', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'wm_ta_fft_det_sec',
            label: 'Detection system response time',
            readings: [{ key: 'wm_ta_fft_det_sec_val', label: 'Response', unit: 'sec', position: 'inline' }],
          },
          { id: 'wm_ta_fft_nfpa72', label: 'Detection system tested in accordance with NFPA 72' },
          { id: 'wm_ta_fft_vent', label: 'Ventilation system interlocks tested' },
          { id: 'wm_ta_fft_fuel', label: 'Fuel/lubrication system interlocks tested' },
        ],
      },
    ],
  },
  {
    id: 'wm_test_5yr',
    title: 'Test: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'wm_t5_items',
        items: [
          { id: 'wm_t5_gauges', label: 'Gauges tested or replaced' },
          { id: 'wm_t5_cyl', label: 'DOT, CTC, or similar compressed gas/water cylinder retesting' },
          { id: 'wm_t5_hose', label: 'Hose hydrostatic test' },
        ],
      },
    ],
  },
  {
    id: 'wm_routine_maint',
    title: 'Routine Maintenance',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'wm_maint_items',
        items: [
          { id: 'wm_m_osy', label: 'OS&Y — stems lubricated annually' },
          { id: 'wm_m_strainer', label: 'Flush mainline strainer after each test' },
          { id: 'wm_m_add', label: 'Evaluate additives per manufacturer' },
          { id: 'wm_m_drain_tank', label: 'Drain and refill water tank annually' },
          { id: 'wm_m_rebuild_pump', label: 'Rebuild pneumatically operated standby pump every 5 years' },
          { id: 'wm_m_sample_noz', label: 'Inspect representative sample of operated water mist nozzles after activation' },
        ],
      },
    ],
  },
];
