export const CARBON_DATA = {
  scope1: {
    name: 'Scope 1 (Direct Emissions)',
    baselineYear: 2019,
    baselineVal: 11409,
    currentYear: 2025,
    currentVal: 8662,
    reductionVal: 2747,
    percentReduction: 24.1,
    maxY: 15000,
    yTicks: ['15K', '10K', '5K', '0'],
    years: [
      { year: '2019', isBaseline: true, target: 11409, actual: 11409, status: 'Baseline', tagClass: 'tag-baseline', note: 'Scope 1 Target Reference Baseline' },
      { year: '2020', isBaseline: false, target: 10929, actual: 10024, status: 'Ahead of Target', tagClass: 'tag-ahead', note: '905 tCO₂e lower emissions than annual target' },
      { year: '2021', isBaseline: false, target: 10450, actual: 12862, status: 'Over Target', tagClass: 'tag-over', note: 'Post-pandemic production volume ramp-up' },
      { year: '2022', isBaseline: false, target: 9971, actual: 11673, status: 'Ahead of Prev', tagClass: 'tag-ahead', note: 'Reduction of -1,189 tCO₂e compared to 2021' },
      { year: '2023', isBaseline: false, target: 9971, actual: 9853, status: 'Ahead of Target', tagClass: 'tag-ahead', note: 'Achieved annual operational efficiency target' },
      { year: '2024', isBaseline: false, target: 9013, actual: 9556, status: 'Near Target', tagClass: 'tag-ahead', note: 'Press line energy optimization measures' },
      { year: '2025', isBaseline: false, target: 8534, actual: 8662, status: 'Record -24.1%', tagClass: 'tag-ahead', note: 'Lowest recorded: 24.1% reduction from 2019 baseline' }
    ]
  },
  scope2: {
    name: 'Scope 2 (Electricity / Renewables)',
    baselineYear: 2019,
    baselineVal: 73149,
    currentYear: 2025,
    currentVal: 0,
    reductionVal: 73149,
    percentReduction: 100.0,
    maxY: 90000,
    yTicks: ['90K', '60K', '30K', '0'],
    years: [
      { year: '2019', isBaseline: true, target: 73149, actual: 73149, status: 'Baseline', tagClass: 'tag-baseline', note: 'Conventional grid electricity consumption' },
      { year: '2020', isBaseline: false, target: 70077, actual: 60893, status: 'Ahead of Target', tagClass: 'tag-ahead', note: 'Plant-wide operational efficiency gains' },
      { year: '2021', isBaseline: false, target: 67005, actual: 85084, status: 'Over Target', tagClass: 'tag-over', note: 'Significant production volume surge' },
      { year: '2022', isBaseline: false, target: 63932, actual: 54619, status: 'Ahead of Target', tagClass: 'tag-ahead', note: 'Utility system & electric motor optimization' },
      { year: '2023', isBaseline: false, target: 60860, actual: 55264, status: 'Ahead of Target', tagClass: 'tag-ahead', note: 'ISO 50001 Energy Management standard deployment' },
      { year: '2024', isBaseline: false, target: 57788, actual: 0, status: 'Zero Emission', tagClass: 'tag-zero', note: '100% Renewable electricity via PLN REC' },
      { year: '2025', isBaseline: false, target: 54715, actual: 0, status: 'Zero Emission', tagClass: 'tag-zero', note: 'Zero Scope 2 emissions (100% Verified Renewables)' }
    ]
  },
  total: {
    name: 'Total Scope 1 + 2 (Combined)',
    baselineYear: 2019,
    baselineVal: 84558,
    currentYear: 2025,
    currentVal: 8662,
    reductionVal: 75896,
    percentReduction: 89.8,
    maxY: 105000,
    yTicks: ['100K', '75K', '50K', '0'],
    years: [
      { year: '2019', isBaseline: true, target: 84558, actual: 84558, status: 'Baseline', tagClass: 'tag-baseline', note: 'Total Scope 1 & 2 baseline emissions' },
      { year: '2020', isBaseline: false, target: 81006, actual: 70917, status: 'Ahead of Target', tagClass: 'tag-ahead', note: 'Reduction of 13,641 tCO₂e from baseline' },
      { year: '2021', isBaseline: false, target: 77455, actual: 97946, status: 'Over Target', tagClass: 'tag-over', note: 'Post-pandemic industrial recovery demand' },
      { year: '2022', isBaseline: false, target: 73903, actual: 66292, status: 'Ahead of Target', tagClass: 'tag-ahead', note: 'Reduction of -31,654 tCO₂e from 2021' },
      { year: '2023', isBaseline: false, target: 70831, actual: 65116, status: 'Ahead of Target', tagClass: 'tag-ahead', note: 'Sustained downward trend to 65,116 tCO₂e' },
      { year: '2024', isBaseline: false, target: 66801, actual: 9556, status: 'Major Leap', tagClass: 'tag-ahead', note: 'Steep drop of -55,561 tCO₂e via 100% REC' },
      { year: '2025', isBaseline: false, target: 63249, actual: 8662, status: 'Record -89.8%', tagClass: 'tag-ahead', note: 'Total 89.8% reduction from 2019 baseline' }
    ]
  }
};
