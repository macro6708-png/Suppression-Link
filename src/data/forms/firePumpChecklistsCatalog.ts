import { ItmSection } from '../../types/itm';

export const NFPA25_PUMP_WEEKLY_INSP_SECTIONS: ItmSection[] = [
  {
    id: 'pwi_pump_house',
    title: 'Inspections: Weekly — Pump House',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly'],
    subsections: [
      {
        id: 'pwi_ph_items',
        items: [
          { id: 'pwi_ph_heat40', label: 'Heat in pump room is 40°F (4°C) or higher' },
          { id: 'pwi_ph_vent', label: 'Ventilation louvers are free to operate' },
          { id: 'pwi_ph_water', label: 'Excessive water does not appear on the floor' },
          { id: 'pwi_ph_guard', label: 'Coupling guard is in place' },
          {
            id: 'pwi_ph_heat70',
            label: 'Heat in pump room is not less than 70°F (21°C) for diesel engine pump without engine heater',
          },
        ],
      },
    ],
  },
  {
    id: 'pwi_pump_systems',
    title: 'Pump Systems',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly'],
    subsections: [
      {
        id: 'pwi_ps_items',
        items: [
          { id: 'pwi_ps_valves', label: 'Pump suction, discharge, and bypass valves are open' },
          { id: 'pwi_ps_leaks', label: 'No piping or hoses leak' },
          { id: 'pwi_ps_seals', label: 'Fire pump leaking one drop of water per second at seals' },
          {
            id: 'pwi_ps_suc',
            label: 'Suction line pressure is within acceptable range',
            readings: [{ key: 'pwi_ps_suc_psi', label: 'Suction', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'pwi_ps_sys',
            label: 'System line pressure is within acceptable range',
            readings: [{ key: 'pwi_ps_sys_psi', label: 'System', unit: 'psi', position: 'inline' }],
          },
          { id: 'pwi_ps_res', label: 'Suction reservoir is full' },
          { id: 'pwi_ps_scr', label: 'Wet pit suction screens are unobstructed and in place' },
          {
            id: 'pwi_ps_testv',
            label: 'Waterflow test valves are in closed position, hose connection valve is closed, and the line to test valves is free of water',
          },
        ],
      },
    ],
  },
  {
    id: 'pwi_electrical',
    title: 'Electrical Systems',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly'],
    subsections: [
      {
        id: 'pwi_el_items',
        items: [
          { id: 'pwi_el_pilot', label: 'Controller pilot light (power on) is illuminated' },
          { id: 'pwi_el_xfer', label: 'Transfer switch normal power light is illuminated' },
          { id: 'pwi_el_iso', label: 'Isolating switch for standby power is closed' },
          { id: 'pwi_el_rev', label: 'Reverse-phase alarm light is not illuminated' },
          { id: 'pwi_el_norm', label: 'Normal-phase rotation light is illuminated' },
          { id: 'pwi_el_oil', label: 'Oil level in vertical motor sight glass is within acceptable range' },
          { id: 'pwi_el_jockey', label: 'Pressure maintenance (jockey) pump has power' },
        ],
      },
    ],
  },
  {
    id: 'pwi_diesel',
    title: 'Diesel Engine Systems',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly'],
    subsections: [
      {
        id: 'pwi_de_items',
        items: [
          { id: 'pwi_de_fuel', label: 'Diesel fuel tank is at least two-thirds full' },
          { id: 'pwi_de_auto', label: 'Controller selector switch is in "auto" position' },
          {
            id: 'pwi_de_volt',
            label: 'Voltage readings for batteries (2) are within acceptable range',
            readings: [{ key: 'pwi_de_volt_v', label: 'Volts', unit: 'V', position: 'inline' }],
          },
          {
            id: 'pwi_de_chg',
            label: 'Charging current readings are within acceptable range for batteries',
            readings: [{ key: 'pwi_de_chg_a', label: 'Amps', unit: 'A', position: 'inline' }],
          },
          { id: 'pwi_de_bat_lt', label: 'Pilot lights for batteries are "on" or battery failure pilot lights are "off"' },
          { id: 'pwi_de_alarm_lt', label: 'All alarm pilot lights are "off"' },
          {
            id: 'pwi_de_hours',
            label: 'Record engine running time from meter',
            readings: [{ key: 'pwi_de_hours_val', label: 'Hours', unit: 'hrs', position: 'inline' }],
          },
          { id: 'pwi_de_gear_oil', label: 'Oil level is within acceptable range in right angle gear drive pumps' },
          { id: 'pwi_de_crank', label: 'Crankcase oil level is within acceptable range' },
          { id: 'pwi_de_cool', label: 'Cooling water level is within acceptable range' },
          { id: 'pwi_de_elec_lvl', label: 'Electrolyte level in batteries is within acceptable range' },
          { id: 'pwi_de_term', label: 'Battery terminals are free of corrosion' },
          { id: 'pwi_de_wj', label: 'Water-jacket heater is operational' },
          {
            id: 'pwi_de_crank_v',
            label:
              'Battery cranking voltage exceeds 9 volts for a 12 volt system and 18 volts for a 24 volt system (Alternative ITM A.8.1.1.2)',
          },
          { id: 'pwi_de_wpump', label: 'Water pump(s) is not leaking (Alternative ITM A.8.1.1.2)' },
          { id: 'pwi_de_jw2', label: 'Jacket water heater operational (Alternative ITM A.8.1.1.2)' },
          { id: 'pwi_de_hose', label: 'Flexible hose and connections are in good operating condition (Alternative ITM A.8.1.1.2)' },
          { id: 'pwi_de_lube_ht', label: 'Check lube oil heater for operation (Alternative ITM A.8.1.1.2)' },
          { id: 'pwi_de_lube_lvl', label: 'Oil lube level is within acceptable range (Alternative ITM A.8.1.1.2)' },
          { id: 'pwi_de_tank_h2o', label: 'Check for water in diesel fuel tank (Alternative ITM A.8.1.1.2)' },
        ],
      },
    ],
  },
  {
    id: 'pwi_steam',
    title: 'Steam System',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly'],
    subsections: [
      {
        id: 'pwi_st_items',
        items: [{ id: 'pwi_st_psi', label: 'For steam-driven pumps, steam pressure is within acceptable range' }],
      },
    ],
  },
  {
    id: 'pwi_exhaust',
    title: 'Exhaust System',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly'],
    subsections: [
      {
        id: 'pwi_ex_items',
        items: [
          { id: 'pwi_ex_leak', label: 'Examine exhaust system for leaks (Alternative ITM A.8.1.1.2)' },
          { id: 'pwi_ex_trap', label: 'Drain condensate trap (Alternative ITM A.8.1.1.2)' },
        ],
      },
    ],
  },
];

export const NFPA25_PUMP_WEEKLY_TEST_SECTIONS: ItmSection[] = [
  {
    id: 'pwt_pump_systems',
    title: 'Inspections: Weekly — Pump Systems',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly'],
    subsections: [
      {
        id: 'pwt_ps_items',
        items: [
          {
            id: 'pwt_ps_start_psi',
            label: 'Record pump starting pressure',
            readings: [{ key: 'pwt_ps_start_psi_v', label: 'Start', unit: 'psi', position: 'inline' }],
          },
          { id: 'pwt_ps_run', label: 'Operate fire pump for 10 minutes (30 minutes for diesel pump)' },
          { id: 'pwt_ps_pack', label: 'Check packing gland tightness (slight leak at no flow)' },
          {
            id: 'pwt_ps_suc_psi',
            label: 'Record suction pressure from gauge in',
            readings: [{ key: 'pwt_ps_suc_psi_v', label: 'Suction', unit: 'psi', position: 'inline' }],
          },
          {
            id: 'pwt_ps_dis_psi',
            label: 'Record discharge pressure from gauge in',
            readings: [{ key: 'pwt_ps_dis_psi_v', label: 'Discharge', unit: 'psi', position: 'inline' }],
          },
          { id: 'pwt_ps_nuts', label: 'Adjust gland nuts if necessary' },
          { id: 'pwt_ps_noise', label: 'Check for unusual noise or vibration' },
          { id: 'pwt_ps_heat', label: 'Check packing boxes, bearings, or pump casing for overheating' },
          {
            id: 'pwt_ps_trans',
            label: 'Record pressure switch or pressure transducer and compare with pump discharge gauge',
          },
          {
            id: 'pwt_ps_highlow',
            label: 'Record pumps highest and lowest pressure on the fire pump control log',
            readings: [
              { key: 'pwt_ps_high_psi', label: 'Highest psi', unit: 'psi', position: 'below' },
              { key: 'pwt_ps_low_psi', label: 'Lowest psi', unit: 'psi', position: 'below' },
            ],
          },
          { id: 'pwt_ps_circ', label: 'Circulation relief valve functions correctly' },
          { id: 'pwt_ps_sol', label: 'Check fuel system solenoids for proper operation (Alternative ITM A.8.1.1.2)' },
          { id: 'pwt_ps_float', label: 'Check tank float switch for proper operation (Alternative ITM A.8.1.1.2)' },
        ],
      },
    ],
  },
  {
    id: 'pwt_electrical',
    title: 'Electrical Systems',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly'],
    subsections: [
      {
        id: 'pwt_el_items',
        items: [
          {
            id: 'pwt_el_step1',
            label: 'Record time controller is on first step (for reduced voltage or reduced current starting)',
            readings: [{ key: 'pwt_el_step1_sec', label: 'Time', unit: 'sec', position: 'inline' }],
          },
          {
            id: 'pwt_el_accel',
            label: 'Observe time for motor to accelerate to full speed',
            readings: [{ key: 'pwt_el_accel_sec', label: 'Time', unit: 'sec', position: 'inline' }],
          },
          {
            id: 'pwt_el_autostop',
            label: 'Record time pump runs after starting for pumps having automatic stop feature',
            readings: [{ key: 'pwt_el_stop_min', label: 'Run Time', unit: 'min', position: 'inline' }],
          },
        ],
      },
    ],
  },
  {
    id: 'pwt_diesel',
    title: 'Diesel Engine Systems',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly'],
    subsections: [
      {
        id: 'pwt_de_items',
        items: [
          {
            id: 'pwt_de_crank',
            label: 'Record time for diesel engine to crank',
            readings: [{ key: 'pwt_de_crank_sec', label: 'Crank', unit: 'sec', position: 'inline' }],
          },
          {
            id: 'pwt_de_runspd',
            label: 'Record time for diesel engine to reach running speed',
            readings: [{ key: 'pwt_de_runspd_sec', label: 'Run Speed', unit: 'sec', position: 'inline' }],
          },
          {
            id: 'pwt_de_gauges',
            label: 'Check oil pressure gauge, speed indicator and water and oil temperatures while engine is running',
          },
          { id: 'pwt_de_hx', label: 'Check heat exchanger for cooling water flow' },
          { id: 'pwt_de_gov', label: 'Operate speed governor (internal combustion engine only)' },
        ],
      },
    ],
  },
  {
    id: 'pwt_steam',
    title: 'Steam System',
    frequency: 'Weekly',
    applicableFrequencies: ['Weekly'],
    subsections: [
      {
        id: 'pwt_st_items',
        items: [
          { id: 'pwt_st_turb', label: 'Observe the time for turbine to reach running speed' },
          {
            id: 'pwt_st_psi',
            label: 'Record steam pressure for steam-operated pumps',
            readings: [{ key: 'pwt_st_psi_v', label: 'Steam', unit: 'psi', position: 'inline' }],
          },
          { id: 'pwt_st_trap', label: 'Check steam trap' },
          { id: 'pwt_st_rel', label: 'Check steam relief valve' },
        ],
      },
    ],
  },
];

export const NFPA25_PUMP_MONTHLY_SECTIONS: ItmSection[] = [
  {
    id: 'pmo_electric_pump',
    title: 'Frequency: Monthly — Electric Fire Pump',
    frequency: 'Monthly',
    applicableFrequencies: ['Monthly'],
    subsections: [
      {
        id: 'pmo_ep_items',
        items: [
          { id: 'pmo_ep_nonflow', actionLabel: 'Test', label: 'Non-flow test — operate 10 minutes' },
          {
            id: 'pmo_ep_start',
            actionLabel: 'Test',
            label: 'Record pump starting pressure',
            readings: [{ key: 'pmo_ep_start_psi', label: 'Start', unit: 'psi', position: 'inline' }],
          },
          { id: 'pmo_ep_pack', actionLabel: 'Test', label: 'Check packing gland tightness (slight leak at no flow)' },
          {
            id: 'pmo_ep_suc',
            actionLabel: 'Test',
            label: 'Record suction pressure from gauge',
            readings: [{ key: 'pmo_ep_suc_psi', label: 'Suction', unit: 'psi (bar)', position: 'inline' }],
          },
          {
            id: 'pmo_ep_dis',
            actionLabel: 'Test',
            label: 'Record discharge pressure from gauge',
            readings: [{ key: 'pmo_ep_dis_psi', label: 'Discharge', unit: 'psi (bar)', position: 'inline' }],
          },
          { id: 'pmo_ep_nuts', actionLabel: 'Test', label: 'Adjust gland nuts if necessary' },
          { id: 'pmo_ep_noise', actionLabel: 'Test', label: 'Check for unusual noise or vibration' },
          {
            id: 'pmo_ep_trans',
            actionLabel: 'Test',
            label: 'Record pressure switch or pressure transducer and compare with pump discharge gauge',
          },
          {
            id: 'pmo_ep_hl',
            actionLabel: 'Test',
            label: 'Record pumps highest and lowest pressure on the fire pump control log',
            readings: [
              { key: 'pmo_ep_high_psi', label: 'Highest psi', unit: 'psi', position: 'below' },
              { key: 'pmo_ep_low_psi', label: 'Lowest psi', unit: 'psi', position: 'below' },
            ],
          },
          { id: 'pmo_ep_circ', actionLabel: 'Test', label: 'Circulation relief valve functions correctly' },
          {
            id: 'pmo_ep_step1',
            actionLabel: 'Test',
            label: 'Record time controller is on first step (for reduced voltage or reduced current starting)',
          },
        ],
      },
    ],
  },
  {
    id: 'pmo_electrical',
    title: 'Electrical System',
    frequency: 'Monthly',
    applicableFrequencies: ['Monthly'],
    subsections: [
      {
        id: 'pmo_el_items',
        items: [
          {
            id: 'pmo_el_iso',
            actionLabel: 'Test',
            label: 'Exercise isolating switch and circuit breaker (Alternative ITM A.8.1.1.2)',
          },
          {
            id: 'pmo_el_cb',
            actionLabel: 'Inspect',
            label: 'Circuit breakers or fuses (Alternative ITM A.8.1.1.2)',
          },
        ],
      },
    ],
  },
  {
    id: 'pmo_battery',
    title: 'Battery System',
    frequency: 'Monthly',
    applicableFrequencies: ['Monthly'],
    subsections: [
      {
        id: 'pmo_bat_items',
        items: [
          { id: 'pmo_bat_case', actionLabel: 'Inspect', label: 'Case exterior clean and dry (Alternative ITM A.8.1.1.2)' },
          { id: 'pmo_bat_sg', actionLabel: 'Test', label: 'Specific gravity or state of charge (Alternative ITM A.8.1.1.2)' },
          { id: 'pmo_bat_chg', actionLabel: 'Inspect', label: 'Charger and charge rate (Alternative ITM A.8.1.1.2)' },
          { id: 'pmo_bat_eq', actionLabel: 'Inspect', label: 'Equalize charge (Alternative ITM A.8.1.1.2)' },
        ],
      },
    ],
  },
];

export const NFPA25_PUMP_QUARTERLY_SECTIONS: ItmSection[] = [
  {
    id: 'pqu_diesel',
    title: 'Frequency: Quarterly — Diesel Engine System',
    frequency: 'Quarterly',
    applicableFrequencies: ['Quarterly'],
    subsections: [
      {
        id: 'pqu_fuel',
        title: 'Fuel',
        items: [
          {
            id: 'pqu_fuel_str',
            actionLabel: 'Clean',
            label: 'Strainer, filter, or dirt leg, or combination thereof (Alternative ITM A.8.1.1.2)',
          },
        ],
      },
      {
        id: 'pqu_lube',
        title: 'Lubrication System',
        items: [
          {
            id: 'pqu_lube_breather',
            actionLabel: 'Inspect/Change/Test',
            label: 'Crankcase breather (Alternative ITM A.8.1.1.2)',
          },
        ],
      },
      {
        id: 'pqu_cooling',
        title: 'Cooling System',
        items: [
          { id: 'pqu_cool_str', actionLabel: 'Clean', label: 'Water strainer (Alternative ITM A.8.1.1.2)' },
        ],
      },
      {
        id: 'pqu_exhaust',
        title: 'Exhaust System',
        items: [
          {
            id: 'pqu_exh_ins',
            actionLabel: 'Inspect',
            label: 'Insulation and fire hazards (Alternative ITM A.8.1.1.2)',
          },
        ],
      },
      {
        id: 'pqu_battery',
        title: 'Battery System',
        items: [
          { id: 'pqu_bat_term', actionLabel: 'Inspect', label: 'Terminals clean and tight (Alternative ITM A.8.1.1.2)' },
        ],
      },
      {
        id: 'pqu_electrical',
        title: 'Electrical System',
        items: [
          {
            id: 'pqu_el_wire',
            actionLabel: 'Inspect',
            label: 'Wire chafing where subject to movement (Alternative ITM A.8.1.1.2)',
          },
        ],
      },
    ],
  },
];

export const NFPA25_PUMP_SEMIANNUAL_SECTIONS: ItmSection[] = [
  {
    id: 'pse_electric',
    title: 'Frequency: Semiannual — Electric Fire Pump System',
    frequency: 'Semiannual',
    applicableFrequencies: ['Semiannual'],
    subsections: [
      {
        id: 'pse_el_sub',
        title: 'Electrical System',
        items: [
          {
            id: 'pse_el_man',
            actionLabel: 'Test',
            label: 'Operate manual starting means (Alternative ITM A.8.1.1.2)',
          },
        ],
      },
    ],
  },
  {
    id: 'pse_diesel',
    title: 'Diesel Engine System',
    frequency: 'Semiannual',
    applicableFrequencies: ['Semiannual'],
    subsections: [
      {
        id: 'pse_de_cool',
        title: 'Cooling System',
        items: [
          {
            id: 'pse_de_anti',
            actionLabel: 'Test',
            label: 'Antifreeze protection level (Alternative ITM A.8.1.1.2)',
          },
        ],
      },
      {
        id: 'pse_de_exh',
        title: 'Exhaust System',
        items: [
          {
            id: 'pse_de_flex',
            actionLabel: 'Inspect',
            label: 'Flexible exhaust section (Alternative ITM A.8.1.1.2)',
          },
        ],
      },
      {
        id: 'pse_de_el',
        title: 'Electrical System',
        items: [
          {
            id: 'pse_de_saf',
            actionLabel: 'Inspect/Test',
            label: 'Operation of safeties and alarms (Alternative ITM A.8.1.1.2)',
          },
          {
            id: 'pse_de_cab',
            actionLabel: 'Clean',
            label: 'Boxes, panels, and cabinets (Alternative ITM A.8.1.1.2)',
          },
        ],
      },
    ],
  },
];

export const NFPA25_PUMP_ANNUAL_SECTIONS: ItmSection[] = [
  {
    id: 'pan_electric_pump',
    title: 'Frequency: Annual — Electric Fire Pump',
    frequency: 'Annually',
    applicableFrequencies: ['Annually'],
    subsections: [
      {
        id: 'pan_ep_pump',
        title: 'Pump System',
        items: [
          { id: 'pan_ep_bear', actionLabel: 'Inspect/Change', label: 'Lubricate bearings (as needed)' },
          { id: 'pan_ep_xfer', actionLabel: 'Test', label: 'Power transfer switch' },
          { id: 'pan_ep_align', actionLabel: 'Inspect', label: 'Check parallel and angular alignment' },
          { id: 'pan_ep_mrv', actionLabel: 'Test', label: 'Main relief valve' },
          { id: 'pan_ep_hose', actionLabel: 'Inspect', label: 'Check flexible hoses and connections' },
          { id: 'pan_ep_plumb', actionLabel: 'Inspect', label: 'Check plumbing parts — inside and outside panels' },
          { id: 'pan_ep_play', actionLabel: 'Inspect', label: 'Check pump shaft end play' },
          { id: 'pan_ep_acc', actionLabel: 'Inspect/Change', label: 'Check accuracy of pressure gauges and sensors' },
          { id: 'pan_ep_coup', actionLabel: 'Inspect', label: 'Pump coupling alignment' },
        ],
      },
      {
        id: 'pan_ep_mech',
        title: 'Mechanical Transmission',
        items: [
          { id: 'pan_ep_lubc', actionLabel: 'Change', label: 'Lubricate coupling (Alternative ITM A.8.1.1.2)' },
          { id: 'pan_ep_gear', actionLabel: 'Change', label: 'Lubricate right angle gear drive (Alternative ITM A.8.1.1.2)' },
        ],
      },
      {
        id: 'pan_ep_elec',
        title: 'Electrical System',
        items: [
          { id: 'pan_ep_pcb', actionLabel: 'Inspect', label: 'Corrosion on printed circuit boards' },
          { id: 'pan_ep_insul', actionLabel: 'Inspect', label: 'Cracked cable/wire insulation' },
          { id: 'pan_ep_ecm', actionLabel: 'Test', label: 'Electronic control module (ECM)' },
          { id: 'pan_ep_anode', actionLabel: 'Maintenance', label: 'Sacrificial anode' },
          { id: 'pan_ep_cb', actionLabel: 'Test', label: 'Trip circuit breaker (Alternative ITM A.8.1.1.2)' },
          {
            id: 'pan_ep_eman',
            actionLabel: 'Inspect/Test',
            label: 'Operate emergency manual starting means (Alternative ITM A.8.1.1.2)',
          },
          {
            id: 'pan_ep_lubm',
            actionLabel: 'Inspect',
            label: 'Lubricate mechanical moving parts (except starters and relays) (Alternative ITM A.8.1.1.2)',
          },
          {
            id: 'pan_ep_cal',
            actionLabel: 'Inspect',
            label: 'Calibrate pressure switch settings (Alternative ITM A.8.1.1.2)',
          },
          { id: 'pan_ep_motb', actionLabel: 'Inspect', label: 'Lubricate motor bearings (Alternative ITM A.8.1.1.2)' },
          { id: 'pan_ep_plk', actionLabel: 'Inspect', label: 'Leaks in plumbing parts (Alternative ITM A.8.1.1.2)' },
          { id: 'pan_ep_wtr', actionLabel: 'Inspect', label: 'Signs of water on electrical parts (Alternative ITM A.8.1.1.2)' },
        ],
      },
    ],
  },
  {
    id: 'pan_diesel_engine',
    title: 'Diesel Engine System',
    frequency: 'Annually',
    applicableFrequencies: ['Annually'],
    subsections: [
      {
        id: 'pan_de_pump',
        title: 'Pump System',
        items: [{ id: 'pan_de_mrv', actionLabel: 'Test', label: 'Main relief valve' }],
      },
      {
        id: 'pan_de_fuel',
        title: 'Fuel',
        items: [
          { id: 'pan_de_dfuel', actionLabel: 'Test', label: 'Diesel fuel' },
          { id: 'pan_de_falarm', actionLabel: 'Test', label: 'Fuel pump alarm signals' },
          { id: 'pan_de_afuel', actionLabel: 'Maintenance', label: 'Active fuel maintenance system' },
          { id: 'pan_de_ffilt', actionLabel: 'Clean', label: 'Change fuel filter every 50 operating hours or annually' },
          { id: 'pan_de_wtank', actionLabel: 'Clean', label: 'Water/foreign material in tank (Alternative ITM A.8.1.1.2)' },
          { id: 'pan_de_vent', actionLabel: 'Inspect/Test', label: 'Tank vents and overflow piping unobstructed' },
          { id: 'pan_de_fpipe', actionLabel: 'Inspect', label: 'Fuel tank piping (Alternative ITM A.8.1.1.2)' },
        ],
      },
      {
        id: 'pan_de_lube',
        title: 'Lubrication System',
        items: [
          { id: 'pan_de_oil', actionLabel: 'Change', label: 'Oil change (50 hour maximum)' },
          { id: 'pan_de_ofilt', actionLabel: 'Change', label: 'Oil filter(s) (50 hour maximum)' },
        ],
      },
      {
        id: 'pan_de_cool',
        title: 'Cooling System',
        items: [
          { id: 'pan_de_cfilt', actionLabel: 'Maintenance', label: 'Replace circulating water filter' },
          { id: 'pan_de_htemp', actionLabel: 'Test', label: 'Supervisory signal for high cooling water temperature' },
          { id: 'pan_de_anti', actionLabel: 'Inspect', label: 'Antifreeze (Alternative ITM A.8.1.1.2)' },
          { id: 'pan_de_hx', actionLabel: 'Clean', label: 'Heat exchanger (Alternative ITM A.8.1.1.2)' },
          { id: 'pan_de_duct', actionLabel: 'Inspect/Change', label: 'Duct work/louvers (Alternative ITM A.8.1.1.2)' },
        ],
      },
      {
        id: 'pan_de_exh',
        title: 'Exhaust System',
        items: [
          { id: 'pan_de_cond', actionLabel: 'Inspect', label: 'Check exhaust system and drain condensate trap' },
          { id: 'pan_de_backp', actionLabel: 'Test', label: 'Check for excessive backpressure' },
          { id: 'pan_de_ehang', actionLabel: 'Inspect', label: 'Hangers and support in good condition (Alternative ITM A.8.1.1.2)' },
        ],
      },
      {
        id: 'pan_de_bat',
        title: 'Battery System',
        items: [
          { id: 'pan_de_bsg', actionLabel: 'Maintenance', label: 'Check specific gravity, state of charge, and charger rates' },
          { id: 'pan_de_bterm', actionLabel: 'Maintenance', label: 'Clean terminals' },
          {
            id: 'pan_de_bcrk',
            actionLabel: 'Maintenance',
            label: 'Check battery cranking voltage exceeds 9 volts for a 12 volt system and 18 volts for a 24 volt system',
          },
          { id: 'pan_de_bdist', actionLabel: 'Maintenance', label: 'Ensure only distilled water is used' },
        ],
      },
    ],
  },
  {
    id: 'pan_electrical_system',
    title: 'Electrical System',
    frequency: 'Annually',
    applicableFrequencies: ['Annually'],
    subsections: [
      {
        id: 'pan_el_items',
        items: [
          { id: 'pan_el_pcb', actionLabel: 'Inspect', label: 'Corrosion on printed circuit boards' },
          { id: 'pan_el_ecm', actionLabel: 'Test', label: 'Electrical control module (ECM)' },
          {
            id: 'pan_el_tight',
            actionLabel: 'Inspect',
            label: 'Tighten control and power wiring connectors (Alternative ITM A.8.1.1.2)',
          },
          {
            id: 'pan_el_volt',
            actionLabel: 'Inspect',
            label: 'Voltmeter and ammeter for accuracy (5%) (Alternative ITM A.8.1.1.2)',
          },
          { id: 'pan_el_insul', actionLabel: 'Inspect', label: 'Cracked cable/wire insulation (Alternative ITM A.8.1.1.2)' },
          { id: 'pan_el_plk', actionLabel: 'Inspect', label: 'Leaks in plumbing parts (Alternative ITM A.8.1.1.2)' },
          { id: 'pan_el_wtr', actionLabel: 'Inspect', label: 'Signs of water on electrical parts (Alternative ITM A.8.1.1.2)' },
        ],
      },
    ],
  },
];
