// Mock data for the LayerLogic Quality Assurance Testing Platform
import { format, subDays, addDays } from "date-fns";

// Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  organizationId: string;
  avatar?: string;
}

export interface Organization {
  id: string;
  name: string;
  number: string;
  ownerId: string;
  members: string[];
}

export interface TestType {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface TestGroup {
  id: string;
  name: string;
  description: string;
  criteria: string;
  testIds: string[];
  createdAt: string;
}

export interface Test {
  id: string;
  type: string;
  status: "pending" | "running" | "completed";
  result?: "positive" | "negative";
  location: string;
  notes?: string;
  images: string[];
  createdAt: string;
  completedAt?: string;
  createdBy: string;
  groupId?: string;
  isExternal?: boolean;
  confidence?: number;
  gateAnalysis?: {
    channel1: number[];
    channel2: number[];
    spikeDetected: boolean;
    spikePercentage: number;
  };
}

export interface ScheduledTest {
  id: string;
  title: string;
  date: string;
  time: string;
  frequency: "once" | "daily" | "weekly" | "monthly" | "yearly";
  location?: string;
  assignedTo?: string;
  notes?: string;
  createdBy: string;
  subscribers: string[];
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: "user-1",
    name: "Maria Jensen",
    email: "maria@freshcatch.com",
    phone: "+47 912 34 567",
    position: "Quality Assurance Manager",
    organizationId: "org-1",
    avatar: undefined,
  },
  {
    id: "user-2",
    name: "Erik Nordström",
    email: "erik@freshcatch.com",
    phone: "+47 987 65 432",
    position: "Lab Technician",
    organizationId: "org-1",
  },
];

// Mock Organizations
export const mockOrganizations: Organization[] = [
  {
    id: "org-1",
    name: "Fresh Catch Fisheries",
    number: "ORG-2024-001",
    ownerId: "user-1",
    members: ["user-1", "user-2"],
  },
];

// Test Types
export const testTypes: TestType[] = [
  {
    id: "binary",
    name: "Binary Detection",
    description:
      "Detect presence or absence of bacteria through resistance spike analysis",
    icon: "activity",
  },
  {
    id: "quantitative",
    name: "Quantitative Analysis",
    description: "Measure bacterial concentration levels (Coming Soon)",
    icon: "bar-chart",
  },
  {
    id: "species",
    name: "Species Identification",
    description: "Identify specific bacterial species (Coming Soon)",
    icon: "microscope",
  },
];

// Mock Test Groups
export const mockGroups: TestGroup[] = [
  {
    id: "group-1",
    name: "Processing Line A",
    description: "All tests from main processing line",
    criteria: "station",
    testIds: ["test-1", "test-3"],
    createdAt: format(subDays(new Date(), 7), "yyyy-MM-dd"),
  },
  {
    id: "group-2",
    name: "Cold Storage Units",
    description: "Monthly cold storage verification tests",
    criteria: "department",
    testIds: ["test-2"],
    createdAt: format(subDays(new Date(), 14), "yyyy-MM-dd"),
  },
  {
    id: "group-3",
    name: "Packaging Equipment",
    description: "Packaging machine surface tests",
    criteria: "machine",
    testIds: ["test-4", "test-5"],
    createdAt: format(subDays(new Date(), 3), "yyyy-MM-dd"),
  },
];

// Mock Tests
export const mockTests: Test[] = [
  {
    id: "test-1",
    type: "binary",
    status: "completed",
    result: "negative",
    location: "Processing Line A - Station 1",
    notes: "Routine weekly check",
    images: [],
    createdAt: format(subDays(new Date(), 1), "yyyy-MM-dd'T'HH:mm:ss"),
    completedAt: format(subDays(new Date(), 1), "yyyy-MM-dd'T'HH:mm:ss"),
    createdBy: "user-1",
    groupId: "group-1",
    gateAnalysis: {
      channel1: [100, 102, 101, 103, 102, 104, 103, 105],
      channel2: [100, 101, 102, 101, 103, 102, 104, 103],
      spikeDetected: false,
      spikePercentage: 5,
    },
  },
  {
    id: "test-2",
    type: "binary",
    status: "completed",
    result: "positive",
    location: "Cold Storage Unit B",
    notes: "Detected contamination - requires immediate cleaning",
    images: [],
    createdAt: format(subDays(new Date(), 2), "yyyy-MM-dd'T'HH:mm:ss"),
    completedAt: format(subDays(new Date(), 2), "yyyy-MM-dd'T'HH:mm:ss"),
    createdBy: "user-2",
    groupId: "group-2",
    gateAnalysis: {
      channel1: [100, 105, 115, 135, 150, 165, 170, 175],
      channel2: [100, 101, 102, 103, 104, 105, 106, 107],
      spikeDetected: true,
      spikePercentage: 68,
    },
  },
  {
    id: "test-3",
    type: "binary",
    status: "completed",
    result: "negative",
    location: "Processing Line A - Station 3",
    notes: "",
    images: [],
    createdAt: format(subDays(new Date(), 3), "yyyy-MM-dd'T'HH:mm:ss"),
    completedAt: format(subDays(new Date(), 3), "yyyy-MM-dd'T'HH:mm:ss"),
    createdBy: "user-1",
    groupId: "group-1",
    gateAnalysis: {
      channel1: [100, 98, 102, 99, 101, 100, 103, 101],
      channel2: [100, 99, 101, 100, 102, 101, 100, 102],
      spikeDetected: false,
      spikePercentage: 3,
    },
  },
  {
    id: "test-4",
    type: "binary",
    status: "completed",
    result: "negative",
    location: "Packaging Machine 1",
    notes: "Post-maintenance verification",
    images: [],
    createdAt: format(subDays(new Date(), 4), "yyyy-MM-dd'T'HH:mm:ss"),
    completedAt: format(subDays(new Date(), 4), "yyyy-MM-dd'T'HH:mm:ss"),
    createdBy: "user-2",
    groupId: "group-3",
    gateAnalysis: {
      channel1: [100, 101, 100, 102, 101, 103, 102, 104],
      channel2: [100, 100, 101, 100, 102, 101, 103, 102],
      spikeDetected: false,
      spikePercentage: 4,
    },
  },
  {
    id: "test-5",
    type: "binary",
    status: "running",
    location: "Packaging Machine 2",
    notes: "Scheduled test in progress",
    images: [],
    createdAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"),
    createdBy: "user-1",
    groupId: "group-3",
  },
  {
    id: "test-6",
    type: "binary",
    status: "completed",
    result: "negative",
    location: "External Lab - Sample #2024-156",
    notes: "Imported from legacy system",
    images: [],
    createdAt: format(subDays(new Date(), 10), "yyyy-MM-dd'T'HH:mm:ss"),
    completedAt: format(subDays(new Date(), 10), "yyyy-MM-dd'T'HH:mm:ss"),
    createdBy: "user-1",
    isExternal: true,
    confidence: 0.94,
  },
];

// Mock Scheduled Tests
export const mockScheduledTests: ScheduledTest[] = [
  {
    id: "sched-1",
    title: "Weekly Processing Line Check",
    date: format(addDays(new Date(), 2), "yyyy-MM-dd"),
    time: "09:00",
    frequency: "weekly",
    location: "Processing Line A",
    assignedTo: "user-2",
    notes: "Full line inspection",
    createdBy: "user-1",
    subscribers: ["user-1", "user-2"],
  },
  {
    id: "sched-2",
    title: "Monthly Cold Storage Verification",
    date: format(addDays(new Date(), 5), "yyyy-MM-dd"),
    time: "14:00",
    frequency: "monthly",
    location: "Cold Storage Units A-D",
    assignedTo: "user-1",
    createdBy: "user-1",
    subscribers: ["user-1"],
  },
  {
    id: "sched-3",
    title: "Equipment Maintenance Test",
    date: format(addDays(new Date(), 1), "yyyy-MM-dd"),
    time: "10:30",
    frequency: "once",
    location: "Packaging Area",
    createdBy: "user-2",
    subscribers: ["user-1", "user-2"],
  },
];

// Current user (for mock auth)
export const currentUser = mockUsers[0];
export const currentOrganization = mockOrganizations[0];

// Statistics calculations
export const getTestStats = () => {
  const total = mockTests.filter((t) => t.status === "completed").length;
  const positive = mockTests.filter((t) => t.result === "positive").length;
  const negative = mockTests.filter((t) => t.result === "negative").length;
  const pending = mockTests.filter((t) => t.status === "running").length;
  const scheduled = mockScheduledTests.length;

  return {
    total,
    positive,
    negative,
    pending,
    scheduled,
    positiveRate: total > 0 ? ((positive / total) * 100).toFixed(1) : "0",
    negativeRate: total > 0 ? ((negative / total) * 100).toFixed(1) : "0",
  };
};
