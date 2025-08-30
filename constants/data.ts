import {
  RobotData,
  ActivityLog,
  AlertItem,
  HospitalStats,
  WardData,
  WasteBinData,
  AirQualityData,
  WardAlert,
  ActivityLogEntry,
  HealthRisk,
  DisinfectantConcentrationData,
  DisinfectantSystem,
  SprayEvent,
  WardEnvironmentalData,
} from "@/interfaces";

// Robot Management Initial Data
export const initialRobotFleet: RobotData = {
  id: "RBT-001",
  name: "MediBot Alpha",
  status: "Active",
  batteryLevel: 87,
  currentTask: "Waste Collection - Ward A",
  lastUpdate: new Date(),
  currentWard: "Ward A",
  efficiency: 94.2,
  temperature: 42,
  signalStrength: 89,
  position: { x: 120, y: 80, floor: 1 },
  route: [],
  totalDistance: 12.4,
  workingHours: 18.5,
  collectionsToday: 0,
  energySaved: 0,
  alertsActive: 0,
};

export const initialRobotActivityLogs: ActivityLog[] = [
  { id: '1', timestamp: new Date(2025, 7, 24, 4, 30), robotId: 'RBT-001', activity: 'Medical waste bin emptied successfully', status: 'Completed', duration: 120, location: 'Ward A', priority: 'Low' },
  { id: '2', timestamp: new Date(2025, 7, 24, 4, 15), robotId: 'RBT-001', activity: 'Navigation route optimized', status: 'Completed', duration: 45, location: 'Corridor B', priority: 'Low' },
  { id: '3', timestamp: new Date(2025, 7, 24, 3, 45), robotId: 'RBT-002', activity: 'Battery level critical - charging initiated', status: 'In Progress', duration: 1800, location: 'Charging Station A', priority: 'High' },
  { id: '4', timestamp: new Date(2025, 7, 24, 3, 30), robotId: 'RBT-003', activity: 'Routine diagnostic completed', status: 'Completed', duration: 300, location: 'Ward B', priority: 'Low' },
  { id: '5', timestamp: new Date(2025, 7, 24, 3, 0), robotId: 'RBT-001', activity: 'Medical waste collection cycle started', status: 'Completed', duration: 1200, location: 'Base Station', priority: 'Medium' }
];

export const initialRobotAlerts: AlertItem[] = [
  { id: '1', robotId: 'RBT-002', message: 'Critical battery level - immediate charging required', priority: 'Critical', timestamp: new Date(), resolved: false, category: 'Power', autoResolve: false },
  { id: '2', robotId: 'RBT-001', message: 'Efficiency above target - excellent performance', priority: 'Low', timestamp: new Date(Date.now() - 300000), resolved: false, category: 'Performance', autoResolve: true },
  { id: '3', robotId: 'RBT-004', message: 'Scheduled maintenance in progress', priority: 'Medium', timestamp: new Date(Date.now() - 1800000), resolved: false, category: 'Maintenance', autoResolve: false }
];


export const initialHospitalStats: HospitalStats = {
  totalRobots: 4,
  activeRobots: 2,
  collectionsToday: 24,
  efficiency: 91.5,
  uptime: 94.2,
  totalDistance: 58.5,
  energySaved: 15.7,
  alertsActive: 3,
};

// Ward Monitoring Initial Data - Simplified for actual sensors
export const initialWards: WardData[] = [
  {
    id: 'WARD-A',
    name: 'Ward A - General Medicine',
    floor: 1,
    capacity: 30,
    currentOccupancy: 24,
    lastInspection: new Date(Date.now() - 3600000),
    binId: 'BIN-A1',
    collectionPriority: 'Medium',
    priorityScore: 55,
    binCount: 1
  },
  {
    id: 'WARD-B',
    name: 'Ward B - Surgery',
    floor: 2,
    capacity: 25,
    currentOccupancy: 18,
    lastInspection: new Date(Date.now() - 7200000),
    binId: 'BIN-B1',
    collectionPriority: 'Low',
    priorityScore: 35,
    binCount: 1
  },
  {
    id: 'ICU',
    name: 'ICU - Intensive Care',
    floor: 3,
    capacity: 12,
    currentOccupancy: 10,
    lastInspection: new Date(Date.now() - 1800000),
    binId: 'BIN-ICU1',
    collectionPriority: 'High',
    priorityScore: 78,
    binCount: 1
  },
  {
    id: 'EMERGENCY',
    name: 'Emergency Department',
    floor: 1,
    capacity: 40,
    currentOccupancy: 32,
    lastInspection: new Date(Date.now() - 900000),
    binId: 'BIN-ER1',
    collectionPriority: 'Critical',
    priorityScore: 89,
    binCount: 1
  }
];

// Medical waste bins - core sensor data only
export const initialWasteBins: WasteBinData[] = [
  {
    id: 'BIN-A1',
    wardId: 'WARD-A',
    location: 'Central Medical Waste Station',
    fillLevel: 65,
    capacity: 120,
    lastEmptied: new Date(Date.now() - 14400000),
    lastDrop: new Date(Date.now() - 1800000),
    status: 'Medium',
    collectionsToday: 2,
    priorityScore: 55,
    collectionPriority: 'Medium',
    estimatedFullTime: new Date(Date.now() + 21600000),
    temperature: 0,
    weight: 0,
    segregationType: ""
  },
  {
    id: 'BIN-B1',
    wardId: 'WARD-B',
    location: 'Surgical Waste Collection Point',
    fillLevel: 45,
    capacity: 100,
    lastEmptied: new Date(Date.now() - 7200000),
    lastDrop: new Date(Date.now() - 3600000),
    status: 'Low',
    collectionsToday: 1,
    priorityScore: 35,
    collectionPriority: 'Low',
    estimatedFullTime: new Date(Date.now() + 32400000),
    temperature: 0,
    weight: 0,
    segregationType: ""
  },
  {
    id: 'BIN-ICU1',
    wardId: 'ICU',
    location: 'ICU Medical Waste Hub',
    fillLevel: 78,
    capacity: 80,
    lastEmptied: new Date(Date.now() - 10800000),
    lastDrop: new Date(Date.now() - 900000),
    status: 'High',
    collectionsToday: 3,
    priorityScore: 78,
    collectionPriority: 'High',
    estimatedFullTime: new Date(Date.now() + 10800000),
    temperature: 0,
    weight: 0,
    segregationType: ""
  },
  {
    id: 'BIN-ER1',
    wardId: 'EMERGENCY',
    location: 'Emergency Medical Waste Station',
    fillLevel: 89,
    capacity: 150,
    lastEmptied: new Date(Date.now() - 16200000),
    lastDrop: new Date(Date.now() - 600000),
    status: 'Critical',
    collectionsToday: 4,
    priorityScore: 89,
    collectionPriority: 'Critical',
    estimatedFullTime: new Date(Date.now() + 3600000),
    temperature: 0,
    weight: 0,
    segregationType: ""
  }
];

//  gas pollutant concentration
export const initialAirQuality: AirQualityData[] = [
  {
    id: 'AIR-A1',
    wardId: 'WARD-A',
    gasPollutantIndex: 82, // Air Quality Index for gas pollutants
    status: 'Good',
    lastMeasurement: new Date(Date.now() - 300000),
    pm25: 0,
    pm10: 0,
    co2: 0,
    humidity: 0,
    temperature: 0,
    voc: 0,
    airChangesPerHour: 0,
    qualityIndex: 0
  },
  {
    id: 'AIR-B1',
    wardId: 'WARD-B',
    gasPollutantIndex: 91,
    status: 'Excellent',
    lastMeasurement: new Date(Date.now() - 180000),
    pm25: 0,
    pm10: 0,
    co2: 0,
    humidity: 0,
    temperature: 0,
    voc: 0,
    airChangesPerHour: 0,
    qualityIndex: 0
  },
  {
    id: 'AIR-ICU1',
    wardId: 'ICU',
    gasPollutantIndex: 88,
    status: 'Good',
    lastMeasurement: new Date(Date.now() - 240000),
    pm25: 0,
    pm10: 0,
    co2: 0,
    humidity: 0,
    temperature: 0,
    voc: 0,
    airChangesPerHour: 0,
    qualityIndex: 0
  },
  {
    id: 'AIR-ER1',
    wardId: 'EMERGENCY',
    gasPollutantIndex: 58, // Poor air quality
    status: 'Moderate',
    lastMeasurement: new Date(Date.now() - 120000),
    pm25: 0,
    pm10: 0,
    co2: 0,
    humidity: 0,
    temperature: 0,
    voc: 0,
    airChangesPerHour: 0,
    qualityIndex: 0
  }
];

// Disinfectant systems - tank management
export const initialDisinfectantSystems: DisinfectantSystem[] = [
  {
    id: 'DIS-A1',
    wardId: 'WARD-A',
    tankLevel: 75,
    status: 'Good',
    lastRefill: new Date(Date.now() - 604800000),
    lastSpray: new Date(Date.now() - 28800000),
    sprayDuration: 30,
    sprayCount: 3,
    autoSprayEnabled: true,
    sprayThreshold: 70, // Trigger spray when AQI drops below 70
    estimatedDaysRemaining: 12
  },
  {
    id: 'DIS-B1',
    wardId: 'WARD-B',
    tankLevel: 45,
    status: 'Low',
    lastRefill: new Date(Date.now() - 1209600000),
    lastSpray: new Date(Date.now() - 14400000),
    sprayDuration: 25,
    sprayCount: 2,
    autoSprayEnabled: true,
    sprayThreshold: 65,
    estimatedDaysRemaining: 6
  },
  {
    id: 'DIS-ICU1',
    wardId: 'ICU',
    tankLevel: 92,
    status: 'Full',
    lastRefill: new Date(Date.now() - 172800000),
    lastSpray: new Date(Date.now() - 7200000),
    sprayDuration: 35,
    sprayCount: 5,
    autoSprayEnabled: true,
    sprayThreshold: 80,
    estimatedDaysRemaining: 18
  },
  {
    id: 'DIS-ER1',
    wardId: 'EMERGENCY',
    tankLevel: 25,
    status: 'Critical',
    lastRefill: new Date(Date.now() - 1814400000),
    lastSpray: new Date(Date.now() - 3600000), // 1 hour ago
    sprayDuration: 40,
    sprayCount: 8,
    autoSprayEnabled: true,
    sprayThreshold: 60,
    estimatedDaysRemaining: 3
  }
];

// NEW: Disinfectant concentration around bin areas
export const initialDisinfectantConcentration: DisinfectantConcentrationData[] = [
  {
    id: 'CON-A1',
    wardId: 'WARD-A',
    binId: 'BIN-A1',
    concentrationLevel: 45, // % concentration around bin
    concentrationStatus: 'Adequate',
    lastSprayTime: new Date(Date.now() - 28800000), // 8 hours ago
    effectiveDuration: 480, // 8 hours effectiveness
    decayRate: 2.5, // 2.5% per hour decay
    lastMeasurement: new Date(Date.now() - 300000)
  },
  {
    id: 'CON-B1',
    wardId: 'WARD-B',
    binId: 'BIN-B1',
    concentrationLevel: 65,
    concentrationStatus: 'Adequate',
    lastSprayTime: new Date(Date.now() - 14400000), // 4 hours ago
    effectiveDuration: 360,
    decayRate: 3.0,
    lastMeasurement: new Date(Date.now() - 180000)
  },
  {
    id: 'CON-ICU1',
    wardId: 'ICU',
    binId: 'BIN-ICU1',
    concentrationLevel: 85,
    concentrationStatus: 'High',
    lastSprayTime: new Date(Date.now() - 7200000), // 2 hours ago
    effectiveDuration: 600, // 10 hours effectiveness
    decayRate: 2.0,
    lastMeasurement: new Date(Date.now() - 240000)
  },
  {
    id: 'CON-ER1',
    wardId: 'EMERGENCY',
    binId: 'BIN-ER1',
    concentrationLevel: 75, // Recently sprayed
    concentrationStatus: 'High',
    lastSprayTime: new Date(Date.now() - 3600000), // 1 hour ago
    effectiveDuration: 420,
    decayRate: 3.5,
    lastMeasurement: new Date(Date.now() - 120000)
  }
];

// Combined environmental data
export const initialWardEnvironmentalData: WardEnvironmentalData[] = [
  {
    wardId: 'WARD-A',
    airQuality: initialAirQuality[0],
    disinfectantSystem: initialDisinfectantSystems[0],
    disinfectantConcentration: initialDisinfectantConcentration[0]
  },
  {
    wardId: 'WARD-B',
    airQuality: initialAirQuality[1],
    disinfectantSystem: initialDisinfectantSystems[1],
    disinfectantConcentration: initialDisinfectantConcentration[1]
  },
  {
    wardId: 'ICU',
    airQuality: initialAirQuality[2],
    disinfectantSystem: initialDisinfectantSystems[2],
    disinfectantConcentration: initialDisinfectantConcentration[2]
  },
  {
    wardId: 'EMERGENCY',
    airQuality: initialAirQuality[3],
    disinfectantSystem: initialDisinfectantSystems[3],
    disinfectantConcentration: initialDisinfectantConcentration[3]
  }
];

export const initialSprayEvents: SprayEvent[] = [
  {
    id: 'SPRAY-1',
    wardId: 'EMERGENCY',
    timestamp: new Date(Date.now() - 3600000),
    trigger: 'Automatic',
    duration: 40,
    airQualityBefore: 58,
    airQualityAfter: 75,
    concentrationAfter: 85
  },
  {
    id: 'SPRAY-2',
    wardId: 'ICU',
    timestamp: new Date(Date.now() - 7200000),
    trigger: 'Manual',
    duration: 35,
    airQualityBefore: 72,
    airQualityAfter: 88,
    concentrationAfter: 90,
    user: 'Dr. Smith'
  },
  {
    id: 'SPRAY-3',
    wardId: 'WARD-B',
    timestamp: new Date(Date.now() - 14400000),
    trigger: 'Automatic',
    duration: 25,
    airQualityBefore: 62,
    airQualityAfter: 85,
    concentrationAfter: 75
  }
];

export const initialWardAlerts: WardAlert[] = [
  {
    id: 'ALERT-1',
    wardId: 'EMERGENCY',
    type: 'Waste',
    priority: 'Critical',
    message: 'Emergency medical waste bin at 89% capacity with poor air quality - PRIORITY COLLECTION REQUIRED',
    timestamp: new Date(Date.now() - 600000),
    resolved: false,
    autoResolve: false,
    triggeredBy: 'Priority algorithm'
  },
  {
    id: 'ALERT-2',
    wardId: 'EMERGENCY',
    type: 'Disinfectant',
    priority: 'High',
    message: 'Disinfectant tank critically low (25%) - refill required within 3 days',
    timestamp: new Date(Date.now() - 1200000),
    resolved: false,
    autoResolve: false,
    triggeredBy: 'Tank level sensor'
  },
  {
    id: 'ALERT-3',
    wardId: 'ICU',
    type: 'Waste',
    priority: 'High',
    message: 'ICU medical waste bin at 78% capacity - schedule collection soon',
    timestamp: new Date(Date.now() - 900000),
    resolved: false,
    autoResolve: false,
    triggeredBy: 'Fill level sensor'
  },
  {
    id: 'ALERT-4',
    wardId: 'WARD-B',
    type: 'Disinfectant',
    priority: 'Medium',
    message: 'Disinfectant tank low (45%) - refill recommended within 6 days',
    timestamp: new Date(Date.now() - 1800000),
    resolved: false,
    autoResolve: false,
    triggeredBy: 'Tank level sensor'
  },
  {
    id: 'ALERT-5',
    wardId: 'EMERGENCY',
    type: 'Air',
    priority: 'Medium',
    message: 'Air quality improved after automatic disinfectant spray - concentration now adequate',
    timestamp: new Date(Date.now() - 3600000),
    resolved: false,
    autoResolve: true,
    triggeredBy: 'Air quality & concentration monitors'
  }
];

export const initialWardActivityLogs: ActivityLogEntry[] = [
  { id: '1', timestamp: new Date(2025, 7, 24, 4, 30), wardId: 'EMERGENCY', event: 'Automatic disinfectant spray activated', details: 'Gas pollutant threshold reached - 40 second spray cycle, concentration now at 75%', priority: 'Medium', category: 'Disinfectant System' },
  { id: '2', timestamp: new Date(2025, 7, 24, 4, 15), wardId: 'WARD-A', event: 'Medical waste disposal detected', details: 'BIN-A1 - Medical waste disposal logged, fill level now 65%', priority: 'Low', category: 'Waste Management' },
  { id: '3', timestamp: new Date(2025, 7, 24, 4, 0), wardId: 'ICU', event: 'Manual disinfectant spray triggered', details: 'Staff-initiated spray - 35 second duration, concentration increased to 85%', user: 'Dr. Smith', priority: 'Low', category: 'Disinfectant System' },
  { id: '4', timestamp: new Date(2025, 7, 24, 3, 45), wardId: 'WARD-A', event: 'Robot collection completed', details: 'Medical waste bin emptied successfully by RBT-001', user: 'RBT-001', priority: 'Low', category: 'Collection' },
  { id: '5', timestamp: new Date(2025, 7, 24, 3, 30), wardId: 'WARD-B', event: 'Environmental monitoring scan', details: 'Gas pollutant index: 91, disinfectant concentration: 65%', priority: 'Low', category: 'Environmental Monitoring' },
  { id: '6', timestamp: new Date(2025, 7, 24, 3, 15), wardId: 'EMERGENCY', event: 'Priority collection alert triggered', details: 'High fill level (89%) + poor air quality (58) = critical priority score', priority: 'High', category: 'Priority System' },
  { id: '7', timestamp: new Date(2025, 7, 24, 3, 0), wardId: 'ICU', event: 'Disinfectant tank refilled', details: 'Tank refilled to 100% capacity, estimated 18 days remaining', user: 'Maintenance Tech', priority: 'Low', category: 'Maintenance' }
];

export const initialHealthRisks: HealthRisk[] = [
  {
    id: 'RISK-1',
    type: 'Infection',
    level: 'Low',
    description: 'Standard medical waste infection control protocols in effect with active disinfectant systems',
    mitigation: 'Regular medical waste collection, gas pollutant monitoring, and automated disinfectant spraying',
    affectedAreas: ['Medical waste handling areas']
  },
  {
    id: 'RISK-2',
    type: 'Chemical',
    level: 'Low',
    description: 'Gas pollutant levels maintained within safe parameters through environmental controls',
    mitigation: 'Continuous gas pollutant monitoring and disinfectant spray protocols',
    affectedAreas: ['All ward areas']
  },
  {
    id: 'RISK-3',
    type: 'Infection',
    level: 'Medium',
    description: 'Potential airborne pathogen risk when disinfectant concentration becomes depleted',
    mitigation: 'Automated disinfectant concentration monitoring and scheduled spray cycles',
    affectedAreas: ['High-traffic areas', 'Emergency department']
  }
];

// Simulation Data Arrays
export const simulationActivities = [
  'Medical waste collection completed',
  'Disinfectant spray cycle activated',
  'Gas pollutant monitoring scan',
  'Disinfectant concentration measured',
  'Route optimization executed',
  'Sensor calibration performed',
  'Navigation checkpoint reached',
  'System diagnostic passed',
  'Battery status checked',
  'Communication test successful',
  'Task queue updated'
];

export const simulationLocations = ['Ward A', 'Ward B', 'Ward C', 'ICU', 'Emergency', 'Surgery', 'Pharmacy', 'Laboratory'];

export const robotTasks = [
  'Collecting medical waste from Ward A',
  'Collecting medical waste from Ward B', 
  'Priority collection - Emergency Dept',
  'Moving to charging station',
  'Idle - Awaiting instructions',
  'En route to Ward A',
  'Performing diagnostics',
  'Optimizing route'
];

export const wardSimulationEvents = [
  'Medical waste disposal detected',
  'Disinfectant spray triggered',
  'Gas pollutant threshold reached',
  'Disinfectant concentration measured',
  'Air quality scan completed',
  'System diagnostic performed',
  'Sensor calibration verified',
  'Priority score recalculated',
  'Collection schedule updated',
  'Environmental status updated'
];

export const wardSimulationDetails = [
  'Automatic sensor reading',
  'Environmental monitoring system',
  'IoT data collection',
  'Routine system check',
  'Quality assurance protocol',
  'Disinfectant system activation',
  'Air quality improvement cycle',
  'Priority collection algorithm',
  'Gas pollutant concentration analysis',
  'Disinfectant effectiveness monitoring'
];
