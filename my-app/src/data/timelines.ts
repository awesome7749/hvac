export interface TimelinePhase {
  id: string;
  name: string;
  duration: string;
  durationWeeks: number;
  description: string;
}

export interface ServiceTimeline {
  serviceType: string;
  phases: TimelinePhase[];
  totalWeeks: number;
  notes: string[];
}

const commonPhases: Record<string, TimelinePhase> = {
  siteAssessment: {
    id: 'site-assessment',
    name: 'Site Assessment',
    duration: '3-5 days',
    durationWeeks: 0.5,
    description: 'A technician visits your home to evaluate your current system, measure spaces, and confirm equipment requirements.',
  },
  permit: {
    id: 'permit',
    name: 'Permit Application',
    duration: '1-2 weeks',
    durationWeeks: 1.5,
    description: 'We submit permit applications to your local building department. Timeline varies by municipality.',
  },
  equipmentOrder: {
    id: 'equipment-order',
    name: 'Equipment Ordering',
    duration: '1-3 weeks',
    durationWeeks: 2,
    description: 'Equipment is ordered from the manufacturer and shipped to our warehouse.',
  },
  installation: {
    id: 'installation',
    name: 'Installation',
    duration: '1-2 days',
    durationWeeks: 0.3,
    description: 'Our certified technicians install your new system. Most installations complete in a single day.',
  },
  inspection: {
    id: 'inspection',
    name: 'Inspection & Commissioning',
    duration: '3-7 days',
    durationWeeks: 0.7,
    description: 'Final inspection by local authorities and system commissioning to ensure optimal performance.',
  },
  rebateProcessing: {
    id: 'rebate-processing',
    name: 'Rebate Processing',
    duration: '4-8 weeks',
    durationWeeks: 6,
    description: 'We submit your rebate application to Mass Save. Rebates typically arrive within 4-8 weeks.',
  },
};

export const serviceTimelines: Record<string, ServiceTimeline> = {
  'new-ac': {
    serviceType: 'new-ac',
    phases: [
      commonPhases.siteAssessment,
      commonPhases.permit,
      commonPhases.equipmentOrder,
      commonPhases.installation,
      commonPhases.inspection,
    ],
    totalWeeks: 5,
    notes: [
      'AC installations are typically faster in spring and fall',
      'Complex installations may require additional time',
    ],
  },
  'replace-ac': {
    serviceType: 'replace-ac',
    phases: [
      commonPhases.siteAssessment,
      commonPhases.equipmentOrder,
      commonPhases.installation,
      commonPhases.inspection,
    ],
    totalWeeks: 4,
    notes: [
      'Replacement jobs often don\'t require new permits',
      'Same-day completion possible for straightforward replacements',
    ],
  },
  'new-heat-pump': {
    serviceType: 'new-heat-pump',
    phases: [
      commonPhases.siteAssessment,
      commonPhases.permit,
      commonPhases.equipmentOrder,
      commonPhases.installation,
      commonPhases.inspection,
      commonPhases.rebateProcessing,
    ],
    totalWeeks: 6,
    notes: [
      'Heat pump installations may require electrical upgrades',
      'Mass Save rebate processing adds 4-8 weeks for reimbursement',
    ],
  },
  'replace-heat-pump': {
    serviceType: 'replace-heat-pump',
    phases: [
      commonPhases.siteAssessment,
      commonPhases.equipmentOrder,
      commonPhases.installation,
      commonPhases.inspection,
      commonPhases.rebateProcessing,
    ],
    totalWeeks: 5,
    notes: [
      'Existing electrical infrastructure can often be reused',
      'Qualifying for rebates requires efficiency documentation',
    ],
  },
  'oil-to-heat-pump': {
    serviceType: 'oil-to-heat-pump',
    phases: [
      commonPhases.siteAssessment,
      {
        id: 'energy-audit',
        name: 'Home Energy Audit',
        duration: '1 week',
        durationWeeks: 1,
        description: 'Mass Save requires a home energy audit for fuel-switching rebates. We coordinate this free service.',
      },
      commonPhases.permit,
      {
        id: 'oil-tank-removal',
        name: 'Oil Tank Removal',
        duration: '1-2 days',
        durationWeeks: 0.3,
        description: 'Safe removal and disposal of your existing oil tank (if needed).',
      },
      commonPhases.equipmentOrder,
      {
        id: 'electrical-upgrade',
        name: 'Electrical Upgrade',
        duration: '1-2 days',
        durationWeeks: 0.3,
        description: 'Upgrade electrical panel if needed to support heat pump system.',
      },
      commonPhases.installation,
      commonPhases.inspection,
      commonPhases.rebateProcessing,
    ],
    totalWeeks: 10,
    notes: [
      'Oil-to-heat-pump conversions qualify for maximum rebates',
      'Home energy audit is free through Mass Save',
      'We handle all paperwork and coordination',
    ],
  },
  'add-zones': {
    serviceType: 'add-zones',
    phases: [
      commonPhases.siteAssessment,
      commonPhases.equipmentOrder,
      commonPhases.installation,
      commonPhases.inspection,
    ],
    totalWeeks: 3,
    notes: [
      'Adding zones to existing systems is typically straightforward',
      'May require permit depending on scope',
    ],
  },
};

export const getTimelineForService = (serviceType: string): ServiceTimeline | null => {
  return serviceTimelines[serviceType] || null;
};

export const seasonalNotes = {
  spring: 'Spring is an ideal time for installation - moderate weather and shorter wait times.',
  summer: 'Summer is our busiest season. Book early to secure your preferred installation date.',
  fall: 'Fall installations ensure your system is ready for winter. Great time for heat pump installs.',
  winter: 'Winter installations are possible but may face weather delays. Indoor work proceeds normally.',
};

export const getCurrentSeason = (): keyof typeof seasonalNotes => {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return 'spring';
  if (month >= 5 && month <= 7) return 'summer';
  if (month >= 8 && month <= 10) return 'fall';
  return 'winter';
};

