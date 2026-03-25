export type CountyTier = 'core' | 'secondary' | 'selective' | 'out_of_range';

export interface County {
  name: string;
  tier: CountyTier;
  message: string;
  flagLabel?: string;
  towns: string[];
}

export const COUNTIES: County[] = [
  {
    name: 'Gloucester County',
    tier: 'core',
    message: "Great! We serve Gloucester County.",
    towns: [
      'Washington Township (Sewell)', 'Deptford', 'Mantua', 'Glassboro',
      'Pitman', 'Turnersville', 'Woodbury', 'West Deptford', 'Clayton',
      'Paulsboro', 'Monroe Township', 'Franklin Township', 'Other'
    ],
  },
  {
    name: 'Camden County',
    tier: 'secondary',
    message: "We serve some areas of Camden County. We'll confirm availability after you complete your estimate.",
    flagLabel: '⚠️ FLAGGED — Camden County',
    towns: [
      'Blackwood', 'Gloucester Township', 'Sicklerville', 'Winslow Township',
      'Voorhees', 'Haddon Township', 'Cherry Hill', 'Other'
    ],
  },
  {
    name: 'Salem County',
    tier: 'secondary',
    message: "We serve some areas of Salem County. We'll confirm availability after you complete your estimate.",
    flagLabel: '⚠️ FLAGGED — Salem County',
    towns: ['Pennsville', 'Carneys Point', 'Salem City', 'Woodstown', 'Other'],
  },
  {
    name: 'Cumberland County',
    tier: 'selective',
    message: "We occasionally serve Cumberland County for larger jobs. Complete your estimate and we'll review.",
    flagLabel: '⚠️ LOW PRIORITY — Cumberland County',
    towns: ['Vineland', 'Millville', 'Bridgeton', 'Other'],
  },
  {
    name: 'Burlington County',
    tier: 'out_of_range',
    message: "Sorry, we don't currently serve Burlington County. We only operate in Gloucester, Camden, Salem, and Cumberland counties.",
    towns: [],
  },
  {
    name: 'Atlantic County',
    tier: 'out_of_range',
    message: "Sorry, we don't currently serve Atlantic County. We only operate in Gloucester, Camden, Salem, and Cumberland counties.",
    towns: [],
  },
  {
    name: 'Other NJ County',
    tier: 'out_of_range',
    message: "Sorry, we don't currently serve your county. We only operate in Gloucester, Camden, Salem, and Cumberland counties.",
    towns: [],
  },
  {
    name: 'Outside New Jersey',
    tier: 'out_of_range',
    message: "Sorry, we only serve South Jersey at this time.",
    towns: [],
  },
];
