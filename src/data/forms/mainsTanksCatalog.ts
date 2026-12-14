import { ItmSection } from '../../types/itm';

export const NFPA25_PRIVATE_MAINS_SECTIONS: ItmSection[] = [
  {
    id: 'pm_inspections_weekly',
    title: 'Inspections: Weekly',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly', 'Monthly', 'Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'pm_w_cv',
        title: 'Control Valves',
        items: [
          { id: 'pm_w_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'pm_w_cv_seal', label: 'Sealed' },
          { id: 'pm_w_cv_acc', label: 'Accessible' },
          { id: 'pm_w_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'pm_w_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'pm_w_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'pm_w_bf',
        title: 'Backflow',
        items: [
          { id: 'pm_w_bf_iso', label: 'Isolation valves are in open position and locked or supervised' },
          { id: 'pm_w_bf_rpa', label: 'RPA and RPDA — differential-sensing relief valve operating correctly' },
        ],
      },
    ],
  },
  {
    id: 'pm_inspections_monthly',
    title: 'Inspections: Monthly',
    frequency: 'Monthly',
    applicableFrequencies: ['Monthly', 'Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'pm_m_cv',
        title: 'Control Valves (Locked or Supervised)',
        items: [
          { id: 'pm_m_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'pm_m_cv_lock', label: 'Locked or supervised' },
          { id: 'pm_m_cv_acc', label: 'Accessible' },
          { id: 'pm_m_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'pm_m_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'pm_m_cv_sign', label: 'Proper signage' },
        ],
      },
    ],
  },
  {
    id: 'pm_inspections_quarterly',
    title: 'Inspections: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'pm_q_cv',
        title: 'Control Valves (Electronically Supervised)',
        items: [
          { id: 'pm_q_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'pm_q_cv_sup', label: 'Electronically supervised' },
          { id: 'pm_q_cv_acc', label: 'Accessible' },
          { id: 'pm_q_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'pm_q_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'pm_q_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'pm_q_fdc',
        title: 'Fire Department Connections',
        items: [
          { id: 'pm_q_fdc_vis', label: 'Visible and accessible' },
          { id: 'pm_q_fdc_coup', label: 'Coupling/swivels operate correctly' },
          { id: 'pm_q_fdc_plugs', label: 'Plugs/caps are in place' },
          { id: 'pm_q_fdc_gask', label: 'Gaskets are not damaged' },
          { id: 'pm_q_fdc_drain', label: 'Automatic drain valve in place and operating properly' },
          { id: 'pm_q_fdc_signs', label: 'Identification signs are in place' },
          { id: 'pm_q_fdc_int', label: 'Interior is clear of obstructions (unless locked)' },
          { id: 'pm_q_fdc_clap', label: 'Clapper(s) operates correctly' },
          { id: 'pm_q_fdc_chk', label: 'Check valve not leaking' },
          { id: 'pm_q_fdc_pipe', label: 'Visible piping supplying the fire department connection is undamaged' },
        ],
      },
      {
        id: 'pm_q_hose_houses',
        title: 'Hose Houses',
        items: [
          { id: 'pm_q_hh_acc', label: 'Accessible' },
          { id: 'pm_q_hh_dmg', label: 'Free from damage or leaks' },
          { id: 'pm_q_hh_eq', label: 'No missing equipment' },
        ],
      },
      {
        id: 'pm_q_dry_hydrant',
        title: 'Dry Hydrant',
        items: [
          { id: 'pm_q_dh_ws', label: 'Water supply is not deteriorated in pond, stream, or cistern' },
          { id: 'pm_q_dh_veg', label: 'Vegetation cleared 3 ft (0.9 m) radius from hydrant' },
        ],
      },
    ],
  },
  {
    id: 'pm_inspections_semiannual',
    title: 'Inspections: Semiannual',
    frequency: 'Semiannual',
    applicableFrequencies: ['Semiannual', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'pm_s_mon',
        title: 'Monitor Nozzles',
        items: [
          { id: 'pm_s_m_leak', label: 'Not leaking' },
          { id: 'pm_s_m_dmg', label: 'Free of damage' },
          { id: 'pm_s_m_corr', label: 'Free of corrosion' },
        ],
      },
      {
        id: 'pm_s_dh',
        title: 'Dry Hydrants',
        items: [
          { id: 'pm_s_dh_sign', label: 'Reflective material marking and signage is in accordance with 8.4.7 of NFPA 1142' },
        ],
      },
    ],
  },
  {
    id: 'pm_inspections_annual',
    title: 'Inspections: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'pm_a_dry_hyd',
        title: 'Hydrants (Dry Barrel and Wall Type)',
        items: [
          { id: 'pm_a_dh_acc', label: 'Accessible' },
          { id: 'pm_a_dh_ice', label: 'Barrel is free of water and ice' },
          { id: 'pm_a_dh_drain', label: 'Barrel drains properly' },
          { id: 'pm_a_dh_leak', label: 'Not leaking' },
          { id: 'pm_a_dh_crack', label: 'Barrel is free of cracks' },
          { id: 'pm_a_dh_lub', label: 'Outlets are not excessively tight and lubricated' },
          { id: 'pm_a_dh_thr', label: 'Nozzle threads are not worn' },
          { id: 'pm_a_dh_nut', label: 'Operating nut is not worn' },
          { id: 'pm_a_dh_wr', label: 'Operating wrench is available' },
          { id: 'pm_a_dh_corr', label: 'Free of detrimental corrosion' },
        ],
      },
      {
        id: 'pm_a_wet_hyd',
        title: 'Hydrants (Wet Barrel)',
        items: [
          { id: 'pm_a_wh_acc', label: 'Accessible' },
          { id: 'pm_a_wh_leak', label: 'Not leaking' },
          { id: 'pm_a_wh_crack', label: 'Barrel is free of cracks' },
          { id: 'pm_a_wh_lub', label: 'Outlets not excessively tight and lubricated' },
          { id: 'pm_a_wh_thr', label: 'Nozzle threads are not worn' },
          { id: 'pm_a_wh_nut', label: 'Operating nut is not worn' },
          { id: 'pm_a_wh_wr', label: 'Operating wrench is available' },
        ],
      },
      {
        id: 'pm_a_fdc',
        title: 'Fire Department Connections',
        items: [
          {
            id: 'pm_a_fdc_locked',
            label: 'Interior of connection with locked plugs or caps is free of obstructions',
          },
        ],
      },
      {
        id: 'pm_a_str',
        title: 'Mainline Strainers',
        items: [
          { id: 'pm_a_str_plug', label: 'Not plugged or fouled' },
          { id: 'pm_a_str_corr', label: 'Free of corrosion' },
          { id: 'pm_a_str_dmg', label: 'No damaged parts' },
        ],
      },
      {
        id: 'pm_a_pipe',
        title: 'Pipe and Fittings (exposed)',
        items: [
          { id: 'pm_a_p_leak', label: 'Not leaking' },
          { id: 'pm_a_p_dmg', label: 'Free of damage and corrosion' },
          { id: 'pm_a_p_hang', label: 'Hangers intact and not damaged' },
        ],
      },
    ],
  },
  {
    id: 'pm_inspections_5yr',
    title: 'Inspections: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'pm_5y_items',
        items: [
          { id: 'pm_5y_bf_int', label: 'Backflow — internal inspection' },
          { id: 'pm_5y_chk', label: 'Check valve — internal moves freely and in good condition' },
          { id: 'pm_5y_bf_flow', label: 'Backflow — forward flow test at minimum flow rate of the system demand' },
        ],
      },
    ],
  },
  {
    id: 'pm_test_annual',
    title: 'Test: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'pm_ta_mon',
        title: 'Monitor Nozzles',
        items: [
          { id: 'pm_ta_mon_flow', label: 'Flow test until all foreign material has cleared (not less than one minute)' },
          { id: 'pm_ta_mon_op', label: 'Operated through full range of motion' },
        ],
      },
      {
        id: 'pm_ta_dh',
        title: 'Dry Hydrant',
        items: [{ id: 'pm_ta_dh_flow', label: 'Flow Test' }],
      },
      {
        id: 'pm_ta_hyd',
        title: 'Hydrants',
        items: [
          { id: 'pm_ta_h_flow', label: 'Flow test until all foreign material has cleared (not less than one minute)' },
          { id: 'pm_ta_h_drain', label: 'Barrel drains within 60 minutes' },
        ],
      },
      {
        id: 'pm_ta_iso',
        title: 'Hydrant Isolation Valve',
        items: [
          { id: 'pm_ta_iso_op', label: 'Operated through full range of motion' },
          { id: 'pm_ta_iso_stat', label: 'Status test (verify valve is in the open position)' },
        ],
      },
    ],
  },
  {
    id: 'pm_test_5yr',
    title: 'Test: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'pm_t5_pipe',
        title: 'Piping (Exposed and Underground)',
        items: [
          { id: 'pm_t5_p_flow', label: 'Flow test piping at rate anticipated during a fire' },
          { id: 'pm_t5_p_comp', label: 'Flow test results comparable to previous test' },
        ],
      },
      {
        id: 'pm_t5_fdc',
        title: 'Fire Department Connections',
        items: [
          {
            id: 'pm_t5_fdc_hydro',
            label:
              'Piping from fire department connection to fire department connection check valve hydrostatically tested at 150 psi (10 bar) for at least 2 hours',
          },
        ],
      },
    ],
  },
  {
    id: 'pm_maint_annual',
    title: 'Maintenance: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'pm_ma_str',
        title: 'Mainline Strainers',
        items: [{ id: 'pm_ma_str_clean', label: 'Removed, inspected, and cleaned' }],
      },
      {
        id: 'pm_ma_hyd',
        title: 'Hydrants',
        items: [
          { id: 'pm_ma_h_lub', label: 'Lubricate stems, caps, plugs, and threads' },
          { id: 'pm_ma_h_acc', label: 'Accessible (no snow, ice, or other material)' },
          { id: 'pm_ma_h_prot', label: 'Protected from damage' },
        ],
      },
      {
        id: 'pm_ma_mon',
        title: 'Monitor Nozzles',
        items: [{ id: 'pm_ma_mon_lub', label: "Lubricate per manufacturer's recommendations" }],
      },
    ],
  },
];

export const NFPA25_WATER_TANKS_SECTIONS: ItmSection[] = [
  {
    id: 'wt_inspections_daily',
    title: 'Inspections: Daily (Cold Weather/Heating Season Only)',
    frequency: 'Daily',
    applicableFrequencies: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wt_daily_items',
        items: [{ id: 'wt_d_heat', label: 'Heating system (when not supervised)' }],
      },
    ],
  },
  {
    id: 'wt_inspections_weekly',
    title: 'Inspections: Weekly',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wt_w_cv',
        title: 'Control Valves',
        items: [
          { id: 'wt_w_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'wt_w_cv_seal', label: 'Sealed' },
          { id: 'wt_w_cv_acc', label: 'Accessible' },
          { id: 'wt_w_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'wt_w_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'wt_w_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'wt_w_cold',
        title: '(Cold Weather/Heating Season Only)',
        items: [
          {
            id: 'wt_w_temp_unsup',
            label: 'Record water temperature (when not supervised)',
            readings: [{ key: 'wt_w_temp_unsup_f', label: 'Temp', unit: '°F', position: 'inline' }],
          },
          {
            id: 'wt_w_temp_sup',
            label: 'Record water temperature (supervised systems)',
            readings: [{ key: 'wt_w_temp_sup_f', label: 'Temp', unit: '°F', position: 'inline' }],
          },
        ],
      },
    ],
  },
  {
    id: 'wt_inspections_monthly',
    title: 'Inspections: Monthly',
    frequency: 'Monthly',
    applicableFrequencies: ['Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wt_m_gauges',
        items: [{ id: 'wt_m_g_ok', label: 'Gauges are in good operating condition' }],
      },
      {
        id: 'wt_m_cv',
        title: 'Control Valves (Locked or Supervised)',
        items: [
          { id: 'wt_m_cv_temp', label: 'Water temperature (supervised systems)' },
          { id: 'wt_m_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'wt_m_cv_lock', label: 'Locked or supervised' },
          { id: 'wt_m_cv_acc', label: 'Accessible' },
          { id: 'wt_m_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'wt_m_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'wt_m_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'wt_m_lvl',
        title: 'Water Level',
        items: [{ id: 'wt_m_lvl_unsup', label: 'Water level (unsupervised) full' }],
      },
    ],
  },
  {
    id: 'wt_inspections_quarterly',
    title: 'Inspections: Quarterly',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wt_q_gen',
        items: [
          { id: 'wt_q_g_water', label: 'Gauges — normal water pressure maintained' },
          { id: 'wt_q_lvl_sup', label: 'Water level (supervised) full' },
        ],
      },
      {
        id: 'wt_q_ext',
        title: 'Tank Exterior Inspection',
        items: [
          {
            id: 'wt_q_ext_cond',
            label: 'Exterior of tank, supporting structure, vents, foundation, and catwalks or ladders are in good condition',
          },
          {
            id: 'wt_q_ext_comb',
            label: 'Area is free of combustible storage, trash, debris, brush, or material that could present a fire exposure hazard',
          },
          {
            id: 'wt_q_ext_corr',
            label: 'Area is free of accumulation of material on or near parts that could result in accelerated corrosion or rot',
          },
          { id: 'wt_q_ext_ice', label: 'Tank and support are free of ice buildup' },
          {
            id: 'wt_q_ext_emb',
            label: 'Exterior sides and top of embankments supporting coated fabric tanks are free of erosion',
          },
          { id: 'wt_q_ext_heat', label: '(Cold Weather/Heating Season Only) Heating system (supervised systems)' },
        ],
      },
      {
        id: 'wt_q_cv',
        title: 'Control Valves (Electronically Supervised)',
        items: [
          { id: 'wt_q_cv_pos', label: 'In the correct (open or closed) position' },
          { id: 'wt_q_cv_sup', label: 'Electronically supervised' },
          { id: 'wt_q_cv_acc', label: 'Accessible' },
          { id: 'wt_q_cv_piv', label: 'Post Indicator Valves (PIVs) are provided with correct wrenches' },
          { id: 'wt_q_cv_dmg', label: 'Free from damage or leaks' },
          { id: 'wt_q_cv_sign', label: 'Proper signage' },
        ],
      },
      {
        id: 'wt_q_surr',
        title: 'Surrounding Area',
        items: [
          { id: 'wt_q_s_comb', label: 'Free of combustibles' },
          { id: 'wt_q_s_corr', label: 'Free of material that could accelerate corrosion or rot' },
          { id: 'wt_q_s_ice', label: 'Free of ice buildup' },
          { id: 'wt_q_s_emb', label: 'Embankments (for coated fabric tank) free of erosion' },
        ],
      },
    ],
  },
  {
    id: 'wt_inspections_annual',
    title: 'Inspections: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'wt_a_items',
        items: [
          { id: 'wt_a_hoops', label: 'Hoops and grillage (wooden tanks) are in good condition' },
          { id: 'wt_a_paint', label: 'Painted/coated surfaces are in good condition' },
          { id: 'wt_a_exp', label: 'Expansion joints are not cracked or leaking' },
        ],
      },
    ],
  },
  {
    id: 'wt_inspections_3yr',
    title: 'Inspections: Three Years — Steel Tank Interior Inspection (Without Corrosion Protection)',
    frequency: 'Five Years',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'wt_3y_items',
        items: [
          { id: 'wt_3y_silt', label: 'Silt has been removed for underwater evaluation' },
          { id: 'wt_3y_pit', label: 'Interior surfaces are free of pitting, corrosion, spalling, or other forms of deterioration' },
          { id: 'wt_3y_waste', label: 'Interior is free of waste material, aquatic growth, and debris' },
          { id: 'wt_3y_coat', label: 'Interior coating is intact' },
          { id: 'wt_3y_floor', label: 'Tank floor is free of dents' },
          { id: 'wt_3y_heat', label: 'Heating system and components are in good condition' },
          { id: 'wt_3y_vortex', label: 'Anti-vortex plate is in good condition and is not obstructed' },
        ],
      },
    ],
  },
  {
    id: 'wt_inspections_5yr',
    title: 'Inspections: Five Years — Interior Inspection (All Other Tank Types)',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'wt_5y_items',
        items: [
          { id: 'wt_5y_silt', label: 'Silt has been removed for underwater evaluation' },
          { id: 'wt_5y_pit', label: 'Interior surfaces are free of pitting, corrosion, spalling, or other forms of deterioration' },
          { id: 'wt_5y_waste', label: 'Interior is free of waste material, aquatic growth, and debris' },
          { id: 'wt_5y_coat', label: 'Interior coating is intact' },
          { id: 'wt_5y_floor', label: 'Tank floor is free of dents' },
          { id: 'wt_5y_heat', label: 'Heating system and components are in good condition' },
          { id: 'wt_5y_vortex', label: 'Anti-vortex plate is in good condition and is not obstructed' },
        ],
      },
      {
        id: 'wt_5y_chk',
        title: 'Check Valves',
        items: [{ id: 'wt_5y_chk_ok', label: 'Check valve — internal moves freely and in good condition' }],
      },
    ],
  },
  {
    id: 'wt_test_prior_heating',
    title: 'Test Prior to Heating Season — Tank Heating System',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'wt_tph_items',
        items: [
          { id: 'wt_tph_work', label: 'In proper working order' },
          { id: 'wt_tph_low', label: 'Low water temperature signals' },
          { id: 'wt_tph_high', label: 'High water temperature signals' },
        ],
      },
    ],
  },
  {
    id: 'wt_test_monthly',
    title: 'Test: Monthly — Water Temperature',
    frequency: 'Monthly',
    applicableFrequencies: ['Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wt_tm_items',
        items: [
          { id: 'wt_tm_low', label: 'Low temperature alarm is working correctly' },
          { id: 'wt_tm_high', label: 'High temperature limit switch is working correctly' },
        ],
      },
    ],
  },
  {
    id: 'wt_test_semiannual',
    title: 'Test: Semiannual',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wt_ts_items',
        items: [{ id: 'wt_ts_lvl', label: 'High and low water level signals work correctly' }],
      },
    ],
  },
  {
    id: 'wt_test_annual',
    title: 'Test: Annual',
    frequency: 'Annually',
    applicableFrequencies: ['Annually', 'Five Years'],
    subsections: [
      {
        id: 'wt_ta_vstat',
        title: 'Valve Status',
        items: [
          { id: 'wt_ta_op', label: 'Operated through its full range of motion' },
          { id: 'wt_ta_open', label: 'Status test to verify valve(s) is in the open position' },
        ],
      },
      {
        id: 'wt_ta_fill',
        title: 'Automatic Tank Fill Valve',
        items: [
          { id: 'wt_ta_fill_act', label: 'Valve actuated by lowering water level' },
          {
            id: 'wt_ta_fill_rate',
            label: 'Measure and record refill rate',
            readings: [{ key: 'wt_ta_fill_gpm', label: 'Refill Rate', unit: 'gpm', position: 'inline' }],
          },
        ],
      },
    ],
  },
  {
    id: 'wt_test_5yr',
    title: 'Test: Five Years',
    frequency: 'Five Years',
    applicableFrequencies: ['Five Years'],
    subsections: [
      {
        id: 'wt_t5_items',
        items: [
          { id: 'wt_t5_lvl', label: 'Level indicators are accurate and move freely' },
          { id: 'wt_t5_gauges', label: 'Gauges tested or replaced' },
        ],
      },
    ],
  },
  {
    id: 'wt_maintenance',
    title: 'Maintenance',
    frequency: 'Quarterly',
    applicableFrequencies: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually', 'Five Years'],
    subsections: [
      {
        id: 'wt_maint_items',
        items: [
          { id: 'wt_m_full', label: 'Tank maintained full or at designated water level' },
          {
            id: 'wt_m_hatch',
            label: 'Hatch covers in the roofs and the door at the top of frost-proof castings kept securely fastened',
          },
          { id: 'wt_m_waste', label: 'Waste material in or on the tank (clear)' },
          { id: 'wt_m_strainer', label: 'Clean strainers quarterly' },
        ],
      },
    ],
  },
];
