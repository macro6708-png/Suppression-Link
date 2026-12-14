import { ItmSection } from '../../types/itm';

export const NFPA25_FOAM_WATER_SECTIONS: ItmSection[] = [
  {
    id: 'fw_inspections_daily',
    title: 'Inspections: Daily',
    frequency: 'Daily',
    applicableFrequencies: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'fw_daily_valve',
        title: 'Valve (Cold Weather/Heating Season Only)',
        items: [
          {
            id: 'fw_d_enclosure',
            label:
              'Enclosure, not equipped with a low temperature alarm, is inspected during cold weather to verify a minimum temperature of 40°F (4°C)',
          },
        ],
      },
    ],
  },
  {
    id: 'fw_inspections_weekly',
    title: 'Inspections: Weekly',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'fw_w_bf',
        title: 'Backflow',
        items: [
          { id: 'fw_w_bf_iso', label: 'Isolation valves — open position and locked or supervised' },
          { id: 'fw_w_bf_rpa', label: 'RPA and RPDA — differential-sensing relief valve operating correctly' },
        ],
      },
      {
        id: 'fw_w_cv',
        title: 'Control Valves',
        items: [
          { id: 'fw_w_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'fw_w_cv_seal', label: 'Sealed' },
          { id: 'fw_w_cv_acc', label: 'Accessible' },
          { id: 'fw_w_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'fw_w_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'fw_w_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'fw_w_dp',
        title: 'Deluge/Preaction Valve',
        items: [
          {
            id: 'fw_w_dp_enc',
            label:
              'Enclosure, where equipped with low temperature alarm, is inspected during cold weather to verify a minimum temperature of 40°F (4°C)',
          },
        ],
      },
      {
        id: 'fw_w_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [
          {
            id: 'fw_w_prv_down',
            label: 'Downstream pressures are in accordance with design criteria',
            readings: [{ key: 'fw_w_prv_down_psi', label: 'Downstream', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'fw_w_prv_sup',
            label: 'Supply pressure is in accordance with design criteria',
            readings: [{ key: 'fw_w_prv_sup_psi', label: 'Supply', unit: 'psi', position: 'inline' }],
          },
          { id: 'fw_w_prv_dmg', label: 'Free of damage or leaks' },
          { id: 'fw_w_prv_trim', label: 'Trim in good operating condition' },
        ],
      },
    ],
  },
  {
    id: 'fw_inspections_monthly',
    title: 'Inspections: Monthly',
    frequency: 'Monthly',
    applicableFrequencies: ['Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'fw_m_gauges',
        items: [
          { id: 'fw_m_g_ok', label: 'Gauges are in good operating condition' },
          {
            id: 'fw_m_g_air',
            label:
              'Gauges — normal air or nitrogen pressure maintained when not supervised at a constantly attended location',
            readings: [{ key: 'fw_m_air_psi', label: 'Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'fw_m_g_sys',
            label:
              'Gauge on system side of dry valve reads proper ratio of air or nitrogen when not supervised at a constantly attended location',
            readings: [{ key: 'fw_m_sys_psi', label: 'System Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'fw_m_g_qod',
            label:
              'Gauge on quick-opening device reads the same as system side dry valve gauge when not supervised at a constantly attended location',
            readings: [{ key: 'fw_m_qod_psi', label: 'QOD', unit: 'psi', position: 'inline' }],
          },
        ],
      },
      {
        id: 'fw_m_cv',
        title: 'Control Valves (locked or supervised)',
        items: [
          { id: 'fw_m_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'fw_m_cv_lock', label: 'Locked or supervised' },
          { id: 'fw_m_cv_acc', label: 'Accessible' },
          { id: 'fw_m_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'fw_m_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'fw_m_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'fw_m_dp',
        title: 'Deluge/Preaction Valve',
        items: [
          { id: 'fw_m_dp_dmg', label: 'Free from physical damage or leaks' },
          { id: 'fw_m_dp_elec', label: 'Electrical components are in service' },
          { id: 'fw_m_dp_seal', label: 'Valve seal not leaking' },
          { id: 'fw_m_dp_trim', label: 'Trim valves are in the correct (open or closed) position' },
        ],
      },
      {
        id: 'fw_m_prop',
        title: 'Proportioning System(s)',
        items: [
          { id: 'fw_m_prop_qty', label: 'Foam concentrate quantity meets original design requirements' },
          { id: 'fw_m_prop_str', label: 'Strainers inspected' },
          { id: 'fw_m_prop_vent', label: 'Pressure vacuum vent is operating freely' },
          { id: 'fw_m_prop_g', label: 'Gauges are in good operating condition' },
          { id: 'fw_m_prop_sense', label: 'Sensing line valves are open' },
          { id: 'fw_m_prop_pwr', label: 'Foam liquid pump provided with power' },
          { id: 'fw_m_prop_corr', label: 'Free of corrosion' },
          { id: 'fw_m_prop_drain', label: 'Automatic drain valves are free and opened' },
          { id: 'fw_m_prop_val', label: 'Valves in correct position' },
        ],
      },
      {
        id: 'fw_m_noz',
        title: 'Nozzles',
        items: [
          { id: 'fw_m_n_aim', label: 'In place, aimed, and pointed in the direction intended' },
          { id: 'fw_m_n_load', label: 'Free from external loading and corrosion' },
          { id: 'fw_m_n_caps', label: 'Caps or plugs are in place (where required)' },
        ],
      },
    ],
  },
  {
    id: 'fw_inspections_quarterly',
    title: 'Inspections: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'fw_q_gen',
        items: [
          {
            id: 'fw_q_g_air',
            label:
              'Gauges — normal air or nitrogen pressure maintained when supervised at a constantly attended location',
            readings: [{ key: 'fw_q_air_psi', label: 'Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'fw_q_g_sys',
            label:
              'Gauge on system side of dry valve reads proper ratio of air or nitrogen when supervised at a constantly attended location',
            readings: [{ key: 'fw_q_sys_psi', label: 'System Air/N2', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'fw_q_g_qod',
            label:
              'Gauge on quick-opening device reads the same as system side dry valve gauge when supervised at a constantly attended location',
            readings: [{ key: 'fw_q_qod_psi', label: 'QOD', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'fw_q_g_sup',
            label: 'Gauge on supply side of valve reads normal',
            readings: [{ key: 'fw_q_sup_psi', label: 'Supply', unit: 'psi', position: 'inline' }],
          },
          { id: 'fw_q_al_dmg', label: 'Alarm devices — free of damage' },
          { id: 'fw_q_hyd_sign', label: 'Hydraulic design information sign is securely attached to riser and legible' },
        ],
      },
      {
        id: 'fw_q_alarm',
        title: 'Alarm Valves/Riser Check',
        items: [
          { id: 'fw_q_av_pos', label: 'In appropriate open or closed position' },
          { id: 'fw_q_av_dmg', label: 'Free of damage' },
          { id: 'fw_q_av_acc', label: 'Accessible' },
          { id: 'fw_q_av_ret', label: 'Retard chamber/alarm drains not leaking' },
        ],
      },
      {
        id: 'fw_q_prv',
        title: 'Pressure-Reducing Valve',
        items: [
          { id: 'fw_q_prv_open', label: 'In the open position and not leaking' },
          { id: 'fw_q_prv_maint', label: 'Maintaining downstream pressure' },
          { id: 'fw_q_prv_wheel', label: 'In good condition, with handwheels installed and unbroken' },
        ],
      },
      {
        id: 'fw_q_strainer',
        title: 'Foam Concentrate Strainer(s)',
        items: [{ id: 'fw_q_str_blow', label: 'Blow-down valve closed and plugged' }],
      },
      {
        id: 'fw_q_drain',
        title: 'Drainage',
        items: [
          { id: 'fw_q_dr_meth', label: 'Method — in good operating condition' },
          { id: 'fw_q_dr_dike', label: 'Retention embankments or dikes are in good condition' },
        ],
      },
      {
        id: 'fw_q_cv',
        title: 'Control Valves (Electronically Supervised)',
        items: [
          { id: 'fw_q_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'fw_q_cv_sup', label: 'Electronically supervised' },
          { id: 'fw_q_cv_acc', label: 'Accessible' },
          { id: 'fw_q_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'fw_q_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'fw_q_cv_sign', label: 'Proper signage' },
        ],
      },
    ],
  },
  {
    id: 'fw_inspections_annual',
    title: 'Inspections: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'fw_a_gen',
        items: [{ id: 'fw_a_lowtemp', label: 'Low temperature alarm free of damage' }],
      },
      {
        id: 'fw_a_supp',
        title: 'Support/Hangers',
        items: [
          { id: 'fw_a_h_cond', label: 'In good condition (no missing or damaged paint or coating, rust, or corrosion)' },
          { id: 'fw_a_h_miss', label: 'No damaged or missing hangers, bracing and support' },
          { id: 'fw_a_h_att', label: 'Securely attached to structure and piping' },
        ],
      },
      {
        id: 'fw_a_pipe',
        title: 'Pipes and Fittings',
        items: [
          { id: 'fw_a_p_cond', label: 'In good condition and no external corrosion' },
          { id: 'fw_a_p_leak', label: 'No leaks or mechanical damage' },
          { id: 'fw_a_p_align', label: 'Correct alignment — no external loads' },
          { id: 'fw_a_p_lpd', label: 'Low point drains maintained and in proper working order' },
          { id: 'fw_a_p_gask', label: 'Rubber-gasketed fittings in good condition' },
        ],
      },
      {
        id: 'fw_a_spr',
        title: 'Sprinklers (visible)',
        items: [
          { id: 'fw_a_s_dmg', label: 'No damage or leaks' },
          { id: 'fw_a_s_corr', label: 'Free of corrosion, foreign material, or paint' },
          { id: 'fw_a_s_bulb', label: 'Fluid in glass bulbs' },
          { id: 'fw_a_s_spare', label: 'Spare sprinklers — proper number and type, including installation wrench' },
          { id: 'fw_a_s_load', label: 'Loading — sprinklers are free of dust' },
          { id: 'fw_a_s_esc', label: 'Escutcheons/cover plates are present and installed correctly' },
          { id: 'fw_a_s_clear', label: 'Clearance — minimum clearance between sprinklers and storage' },
        ],
      },
      {
        id: 'fw_a_bladder',
        title: 'Bladder Tank',
        items: [{ id: 'fw_a_blad_foam', label: 'Presence of foam in water surrounding bladder' }],
      },
      {
        id: 'fw_a_deluge',
        title: 'Deluge Valve',
        items: [
          { id: 'fw_a_del_int', label: 'Interior is in good working condition' },
          { id: 'fw_a_del_det', label: 'Detection device in good condition' },
        ],
      },
    ],
  },
  {
    id: 'fw_inspections_5yr',
    title: 'Inspections: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'fw_5y_items',
        items: [
          { id: 'fw_5y_str', label: "Strainers — per manufacturer's instructions" },
          { id: 'fw_5y_al', label: 'Alarm valve interior in good condition' },
          { id: 'fw_5y_chk', label: 'Check valve — internal moves freely and in good condition' },
          { id: 'fw_5y_obst', label: 'Obstruction inspection — no foreign or obstructing material found' },
          { id: 'fw_5y_bf', label: 'Backflow — internal inspection' },
          {
            id: 'fw_5y_del_str',
            label: 'Internal inspection of deluge valve strainers, filters, restricted orifices, and diaphragm chambers',
          },
        ],
      },
    ],
  },
  {
    id: 'fw_test_quarterly',
    title: 'Test: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'fw_tq_items',
        items: [
          { id: 'fw_tq_gong', label: 'Alarm devices — water motor gong' },
          { id: 'fw_tq_priming', label: 'Priming water level tested' },
          { id: 'fw_tq_lowair', label: "Low air alarm tested per manufacturer's instructions" },
          {
            id: 'fw_tq_main_drain',
            label: 'Main drain tested if sole supply is through a backflow preventer or pressure-reducing valve',
            readings: [
              { key: 'fw_tq_static_psi', label: 'Static psi', unit: 'psi', position: 'below' },
              { key: 'fw_tq_residual_psi', label: 'Residual psi', unit: 'psi', position: 'below' },
            ],
          },
          {
            id: 'fw_tq_md_diff',
            label: 'Do main drain test results differ more than 10% from previous test?',
            isMainDrainDiffCheck: true,
            mainDrainStaticKey: 'fw_tq_static_psi',
            mainDrainResidualKey: 'fw_tq_residual_psi',
          },
        ],
      },
      {
        id: 'fw_tq_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [{ id: 'fw_tq_mprv_part', label: 'Partial flow test performed to exercise valve' }],
      },
    ],
  },
  {
    id: 'fw_test_semiannual',
    title: 'Test: Semiannual',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'fw_ts_items',
        items: [
          { id: 'fw_ts_sup', label: 'Valve supervisory switch(es) function' },
          { id: 'fw_ts_alarm', label: 'Alarm devices (vane and pressure switch type) tested and functioning correctly' },
        ],
      },
    ],
  },
  {
    id: 'fw_test_annual',
    title: 'Test: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'fw_ta_gen',
        items: [
          {
            id: 'fw_ta_cv_full',
            label: 'All control valves operated through full range of motion and returned to normal position',
          },
          { id: 'fw_ta_vstat', label: 'Valve status test performed' },
          { id: 'fw_ta_sup', label: 'Supervisory switch(es) function' },
          { id: 'fw_ta_lowtemp', label: 'Low temp alarm (if installed) at the beginning of heating season' },
        ],
      },
      {
        id: 'fw_ta_main_drain',
        title: 'Main Drain Test',
        headerReadings: [
          { key: 'fw_ta_static_psi', label: 'Static psi', unit: 'psi', position: 'above' },
          { key: 'fw_ta_residual_psi', label: 'Residual psi', unit: 'psi', position: 'above' },
        ],
        items: [
          {
            id: 'fw_ta_md_diff',
            label: 'Do main drain test results differ more than 10% from previous test?',
            isMainDrainDiffCheck: true,
            mainDrainStaticKey: 'fw_ta_static_psi',
            mainDrainResidualKey: 'fw_ta_residual_psi',
          },
        ],
      },
      {
        id: 'fw_ta_bf',
        title: 'Backflow Preventer',
        items: [{ id: 'fw_ta_bf_flow', label: 'Forward flow test at a minimum flow rate of the system demand' }],
      },
      {
        id: 'fw_ta_mprv',
        title: 'Master Pressure-Regulating Device',
        items: [{ id: 'fw_ta_mprv_full', label: 'Full flow test compared to previous test results' }],
      },
      {
        id: 'fw_ta_del_fft',
        title: 'Full Flow Test (Deluge Valve)',
        items: [
          { id: 'fw_ta_del_noz', label: 'Unobstructed discharge from all nozzles/position correctly' },
          {
            id: 'fw_ta_del_val_psi',
            label: 'Pressure reading at deluge valve',
            readings: [{ key: 'fw_ta_del_val_psi_v', label: 'Deluge', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'fw_ta_del_rem_psi',
            label: 'Pressure reading at most remote nozzle or sprinkler',
            readings: [{ key: 'fw_ta_del_rem_psi_v', label: 'Remote', unit: 'psi', position: 'inline' }],
          },
          { id: 'fw_ta_del_air', label: 'Air maintenance functions correctly (if provided)' },
        ],
      },
      {
        id: 'fw_ta_pre_pt',
        title: 'Preaction Partial Trip Test',
        headerReadings: [
          { key: 'fw_ta_pre_w_psi', label: 'Water pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'fw_ta_pre_a_psi', label: 'Air pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'fw_ta_pre_trip_psi', label: 'Tripping air pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'fw_ta_pre_time', label: 'Trip time', unit: 'sec', unitSuffix: '(sec)', position: 'above' },
          { key: 'fw_ta_pre_deliv', label: 'Water delivery time', unit: 'min/sec', unitSuffix: '(min/sec)', position: 'above' },
        ],
        items: [],
      },
      {
        id: 'fw_ta_conc_str',
        title: 'Foam Concentrate Strainer(s)',
        items: [{ id: 'fw_ta_str_ok', label: 'In proper working condition' }],
      },
      {
        id: 'fw_ta_op_test',
        title: 'Operational Test',
        items: [
          {
            id: 'fw_ta_op_resp',
            label: 'Foam-water system(s) responded as designed',
            readings: [{ key: 'fw_ta_op_disch', label: 'Discharge time (min/sec)', unit: 'min/sec', position: 'below' }],
          },
          { id: 'fw_ta_op_man', label: 'Manual actuation device functions as intended' },
        ],
      },
      {
        id: 'fw_ta_conc_test',
        title: 'Concentration Test',
        items: [
          { id: 'fw_ta_ct_meas', label: 'Foam sample measured' },
          { id: 'fw_ta_ct_10pct', label: 'Foam concentration within 10% of acceptance test results' },
          { id: 'fw_ta_ct_min', label: 'Foam concentrate not more than 10% below minimum design standard' },
        ],
      },
    ],
  },
  {
    id: 'fw_test_3yr',
    title: 'Test: Three Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'fw_t3_pre',
        title: 'Preaction Valve Trip Test Open Control Valve',
        headerReadings: [
          { key: 'fw_t3_w_psi', label: 'Water pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'fw_t3_a_psi', label: 'Air pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'fw_t3_trip_psi', label: 'Tripping air pressure', unit: 'psi', unitSuffix: '(psi)', position: 'above' },
          { key: 'fw_t3_time', label: 'Trip time', unit: 'sec', unitSuffix: '(sec)', position: 'above' },
          { key: 'fw_t3_deliv', label: 'Water delivery time', unit: 'min', unitSuffix: '(min.)', position: 'above' },
        ],
        items: [
          { id: 'fw_t3_comp', label: 'Results compared to previous results' },
          { id: 'fw_t3_leak', label: 'Preaction system tested for air leakage' },
        ],
      },
    ],
  },
  {
    id: 'fw_test_5yr',
    title: 'Test: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'fw_t5_items',
        items: [{ id: 'fw_t5_gauges', label: 'Gauges tested or replaced' }],
      },
    ],
  },
  {
    id: 'fw_routine_maint',
    title: 'Routine Maintenance',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'fw_maint_items',
        items: [
          { id: 'fw_m_osy', label: 'OS&Y — stems lubricated annually' },
          {
            id: 'fw_m_ball_drip',
            label: 'Proportioned ball drip disassembled, cleaned, and reassembled every five years',
            readings: [{ key: 'fw_m_ball_date', label: 'Date', unit: '', position: 'inline' }],
          },
          {
            id: 'fw_m_tank_drain',
            label: 'Foam concentrate tank drained and flushed every ten years',
            readings: [{ key: 'fw_m_drain_date', label: 'Date', unit: '', position: 'inline' }],
          },
          {
            id: 'fw_m_tank_corr',
            label: 'Foam concentrate tank inspected internally and externally for corrosion every ten years',
            readings: [{ key: 'fw_m_corr_date', label: 'Date', unit: '', position: 'inline' }],
          },
          {
            id: 'fw_m_tank_hydro',
            label: 'Foam concentrate tank hydrostatically tested every ten years',
            readings: [{ key: 'fw_m_hydro_date', label: 'Date', unit: '', position: 'inline' }],
          },
          {
            id: 'fw_m_sight_glass',
            label: 'Bladder tank proportioner sight glass cleaned every ten years',
            readings: [{ key: 'fw_m_sight_date', label: 'Date', unit: '', position: 'inline' }],
          },
          {
            id: 'fw_m_diaphragm',
            label: 'Balancing valve diaphragm flushed every five years',
            readings: [{ key: 'fw_m_diaph_date', label: 'Date', unit: '', position: 'inline' }],
          },
          {
            id: 'fw_m_vac_vents',
            label: 'Pressure vacuum vents serviced every five years',
            readings: [{ key: 'fw_m_vent_date', label: 'Date', unit: '', position: 'inline' }],
          },
        ],
      },
    ],
  },
];
