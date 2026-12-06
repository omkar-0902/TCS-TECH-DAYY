export interface NavItem {
  num: string;
  label: string;
  href: string;
  sectionId: string;
}

export const NAV_ITEMS: NavItem[] = [
  { num: '01', label: 'Product', href: '#approach', sectionId: 'approach' },
  { num: '02', label: 'How It Works', href: '#workflow', sectionId: 'workflow' },
  { num: '03', label: 'Capabilities', href: '#capabilities', sectionId: 'capabilities' },
  { num: '04', label: 'About', href: '#about', sectionId: 'about' },
];

export interface HeroStep {
  step: 1 | 2 | 3 | 4;
  num: string;
  label: string;
  readout: string;
  mobileReadout: string;
  tagTitle: string;
}

export const HERO_STEPS: HeroStep[] = [
  {
    step: 1,
    num: '01',
    label: 'Detect',
    readout: 'Potential pothole · 94% confidence',
    mobileReadout: 'Potential pothole · 94%',
    tagTitle: 'POTENTIAL POTHOLE DETECTED',
  },
  {
    step: 2,
    num: '02',
    label: 'Understand',
    readout: 'Estimated severity · Moderate',
    mobileReadout: 'Severity · Moderate',
    tagTitle: 'ESTIMATED SEVERITY · MODERATE',
  },
  {
    step: 3,
    num: '03',
    label: 'Prioritise',
    readout: 'Priority score 68 · High',
    mobileReadout: 'Priority score 68 · High',
    tagTitle: 'PRIORITY SCORE 68 · HIGH',
  },
  {
    step: 4,
    num: '04',
    label: 'Verify',
    readout: 'Awaiting verification · Human review',
    mobileReadout: 'Human review required',
    tagTitle: 'AWAITING VERIFICATION · HUMAN REVIEW REQUIRED',
  },
];

export const PROBLEM_CONTENT = {
  eyebrow: 'THE PROBLEM',
  headlineLines: ['Road damage is recorded', 'in too many places.'],
  body: 'Inspection photos, location details and repair updates often sit in separate tools, messages, spreadsheets or paper records. The result is a maintenance picture that is hard to see, hard to compare and hard to verify.',
  fragments: [
    {
      source: 'Inspection photo',
      channel: 'Camera roll',
      detail: 'IMG_4819.jpg · unlinked',
      offsetX: -18,
      offsetY: -12,
      rotate: -2.2,
    },
    {
      source: 'Location',
      channel: 'Message thread',
      detail: '"Near km 14 culvert, eastbound"',
      offsetX: 24,
      offsetY: 8,
      rotate: 1.6,
    },
    {
      source: 'Repair update',
      channel: 'Spreadsheet',
      detail: 'Row 84 · status pending',
      offsetX: -12,
      offsetY: 16,
      rotate: -1.3,
    },
    {
      source: 'Notes',
      channel: 'Paper record',
      detail: 'Patching scheduled · no photo',
      offsetX: 20,
      offsetY: -8,
      rotate: 2.0,
    },
  ],
  resolvedCaption: 'One record, from first inspection to final repair review.',
  consequences: [
    { num: '01', text: 'Damage is hard to see in one place.' },
    { num: '02', text: 'Urgency is hard to compare and repair progress hard to track.' },
    { num: '03', text: 'Damage that returns to the same location is easy to miss.' },
  ],
};

export interface ApproachRow {
  num: string;
  label: string;
  description: string;
  image: string;
  imageAlt: string;
  stripCaption: string;
}

export const APPROACH_CONTENT = {
  eyebrow: 'THE ROADWISE AI APPROACH',
  headlineLines: ['Detect. Understand.', 'Prioritise. Verify.'],
  footnote: 'AI results are suggestions for staff to review.',
  rows: [
    {
      num: '01',
      label: 'Detect',
      description:
        'Inspectors submit a road image with its location. A pretrained AI model suggests where potholes may be, with a confidence value.',
      image: '/images/hero-before.jpg',
      imageAlt: 'Road surface image showing a pothole for AI detection review',
      stripCaption: 'Suggested region · 94% confidence · Sample data',
    },
    {
      num: '02',
      label: 'Understand',
      description:
        'Each detection carries an estimated severity beside the annotated image, for staff to confirm or correct.',
      image: '/images/road-cracks-macro.jpg',
      imageAlt: 'Close low-angle view of fine crack networks in weathered asphalt',
      stripCaption: 'Estimated severity · Moderate · Sample data',
    },
    {
      num: '03',
      label: 'Prioritise',
      description:
        'An explainable priority score shows the points each factor contributes, so managers can see why one report ranks above another.',
      image: '/images/road-recurrence.jpg',
      imageAlt: 'High-angle view of road segment with older repair patch beside fresh damage',
      stripCaption: 'Priority score 68 / 100 · High · Sample data',
    },
    {
      num: '04',
      label: 'Verify',
      description:
        'After-repair photos and notes sit beside the original evidence. A Verification Officer makes the decision.',
      image: '/images/hero-after.jpg',
      imageAlt: 'Repaired asphalt road patch in the right lane for verification review',
      stripCaption: 'Awaiting verification · Human review · Sample data',
    },
  ] as ApproachRow[],
};

export interface CapabilityItem {
  num: string;
  id: string;
  title: string;
  description: string;
}

export const CAPABILITIES_CONTENT = {
  eyebrow: 'CORE CAPABILITIES',
  headlineLines: ['One workspace for the whole', 'road-maintenance lifecycle.'],
  items: [
    {
      num: '01',
      id: 'inspection',
      title: 'Inspection and reporting',
      description:
        'Upload a road image, record the road or segment, location, date and notes.',
    },
    {
      num: '02',
      id: 'detection',
      title: 'AI pothole detection',
      description:
        'Detected regions, confidence values and an annotated image for a person to review.',
    },
    {
      num: '03',
      id: 'priority',
      title: 'Severity and priority',
      description:
        'An estimated severity and an explainable score with the points each factor contributes.',
    },
    {
      num: '04',
      id: 'map-list',
      title: 'Road map and report list',
      description:
        'See reports on a map and in a searchable list; filter by priority, severity, status and road.',
    },
    {
      num: '05',
      id: 'responsibility',
      title: 'Road responsibility check',
      description:
        "Each road is recorded as client-owned, covered by an authorised contract, or outside the organisation's authority. Only eligible roads move into repair assignment.",
    },
    {
      num: '06',
      id: 'repair',
      title: 'Repair management',
      description:
        'Assign eligible jobs and track New, Under Review, Assigned, In Progress, Awaiting Verification, Verified, Needs Rework and Reopened.',
    },
  ] as CapabilityItem[],
  priorityFactors: [
    { factor: 'Damage severity', maxPoints: 35, samplePoints: 24 },
    { factor: 'Road importance / traffic', maxPoints: 25, samplePoints: 18 },
    { factor: 'Nearby sensitive places', maxPoints: 15, samplePoints: 10 },
    { factor: 'Repeat reports / recurrence', maxPoints: 15, samplePoints: 10 },
    { factor: 'Waiting time', maxPoints: 10, samplePoints: 6 },
  ],
  priorityBands: [
    { band: 'Low', range: '0–34' },
    { band: 'Medium', range: '35–59' },
    { band: 'High', range: '60–79' },
    { band: 'Critical', range: '80–100' },
  ],
  responsibilityRows: [
    {
      type: 'Client-owned / private',
      eligibility: 'Eligible for repair assignment',
      eligible: true,
    },
    {
      type: 'Covered by authorised contract',
      eligibility: 'Eligible for repair assignment',
      eligible: true,
    },
    {
      type: 'Outside organisation authority',
      eligibility: 'External authority / action required',
      eligible: false,
    },
  ],
  repairStatuses: [
    'New',
    'Under Review',
    'Assigned',
    'In Progress',
    'Awaiting Verification',
    'Verified',
    'Needs Rework',
    'Reopened',
  ],
  dashboardMetrics: [
    'Total reports',
    'High-priority issues',
    'Pending repairs',
    'Overdue work',
    'Verified jobs',
    'Possible recurrence cases',
  ],
};

export const VERIFICATION_CONTENT = {
  eyebrow: 'REPAIR VERIFICATION',
  headlineLines: ['Evidence first.', 'A person decides.'],
  body: "Before-and-after photographs sit beside the crew's work notes. The Verification Officer records Verified, Needs Rework or Unable to Confirm, with a reason. If the evidence is unclear, the job is not marked verified.",
  caption: 'Image comparison does not prove a repair on its own.',
  outcomes: [
    {
      label: 'Verified',
      note: 'After-repair evidence and crew notes meet review criteria.',
    },
    {
      label: 'Needs Rework',
      note: 'Repair is incomplete or surface condition requires further crew action.',
    },
    {
      label: 'Unable to Confirm',
      note: 'Submitted photo or context is unclear; job is not marked verified.',
    },
  ],
};

export interface RecurrenceEvent {
  id: string;
  chainage: string;
  date: string;
  status: string;
  note: string;
  flagged?: boolean;
}

export const RECURRENCE_CONTENT = {
  eyebrow: 'RECURRENCE INTELLIGENCE',
  headlineLines: ['Some damage comes back.', 'ROADWISE AI notices where.'],
  body: 'When a new report appears near a previously repaired location or road segment, the platform flags possible recurring damage and shows the repair history. A person reviews the match and confirms or rejects it.',
  flagLabel: 'POSSIBLE RECURRENCE · NEEDS HUMAN CONFIRMATION',
  sampleNote: 'Sample data · Segment 04 · Chainage 12+400 to 12+520',
  events: [
    {
      id: 'evt-1',
      chainage: '12+420',
      date: '14 Jan',
      status: 'Report',
      note: 'Initial pothole logged by Field Inspector',
    },
    {
      id: 'evt-2',
      chainage: '12+420',
      date: '16 Jan',
      status: 'Assigned',
      note: 'Eligible under Contract C-04 · Crew assigned',
    },
    {
      id: 'evt-3',
      chainage: '12+420',
      date: '19 Jan',
      status: 'Repaired',
      note: 'Cold-mix patch completed · Evidence uploaded',
    },
    {
      id: 'evt-4',
      chainage: '12+420',
      date: '20 Jan',
      status: 'Verified',
      note: 'Verification Officer recorded Verified',
    },
    {
      id: 'evt-5',
      chainage: '12+424',
      date: '09 Mar',
      status: 'New report nearby',
      note: '4 m from prior patch · Flagged for human confirmation',
      flagged: true,
    },
  ] as RecurrenceEvent[],
};

export interface WorkflowNode {
  step: string;
  role: string;
  description: string;
  activeStatus: string;
}

export const WORKFLOW_CONTENT = {
  eyebrow: 'OPERATIONAL WORKFLOW',
  headlineLines: ['Every handover,', 'on record.'],
  body: "Each step has a clear owner. Access follows the user's role, and each organisation's reports and images stay private to that organisation.",
  authorityNote: 'ROADWISE AI does not grant permission to work on a road.',
  gateTitle: 'Road responsibility',
  gateNote:
    'Only roads the organisation is authorised to maintain move forward. Others are marked External authority / action required.',
  nodes: [
    {
      step: '01',
      role: 'Field Inspector',
      description: 'Captures a road image and location and submits the report.',
      activeStatus: 'New',
    },
    {
      step: '02',
      role: 'AI assistance',
      description:
        'Suggests detections, confidence and estimated severity for staff to review.',
      activeStatus: 'Under Review',
    },
    {
      step: '03',
      role: 'Operations Manager',
      description:
        'Checks the image, location, road responsibility and priority, then assigns an eligible repair job.',
      activeStatus: 'Assigned',
    },
    {
      step: '04',
      role: 'Authorised Maintenance Team',
      description: 'Updates progress and uploads after-repair evidence.',
      activeStatus: 'In Progress',
    },
    {
      step: '05',
      role: 'Verification Officer',
      description:
        'Compares before and after, then records the outcome and the reason.',
      activeStatus: 'Verified / Needs Rework',
    },
  ] as WorkflowNode[],
  statusRail: [
    'New',
    'Under Review',
    'Assigned',
    'In Progress',
    'Awaiting Verification',
    'Verified / Needs Rework',
  ],
};

export const CTA_CONTENT = {
  headlineLines: ['See the whole road-maintenance', 'lifecycle in one place.'],
  body: 'ROADWISE AI is built for road maintenance contractors and infrastructure maintenance companies.',
  tagline: 'DETECT. UNDERSTAND. PRIORITISE. VERIFY.',
};

export const FOOTER_CONTENT = {
  description:
    'A web-based platform for road maintenance contractors and infrastructure maintenance companies',
  tagline: 'Detect. Understand. Prioritise. Verify.',
  disclaimer: 'Sample data and illustrations on this page are for demonstration.',
  links: [
    { label: 'Product', href: '#approach' },
    { label: 'How It Works', href: '#workflow' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Verification', href: '#verification' },
    { label: 'Recurrence', href: '#recurrence' },
    { label: 'About', href: '#about' },
  ],
};
