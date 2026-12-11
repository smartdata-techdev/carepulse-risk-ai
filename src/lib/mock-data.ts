export type RiskLevel = "high" | "medium" | "low";
export type PatientStatus = "stable" | "monitoring" | "critical" | "discharged";
export type UserRole = "Admin" | "Doctor" | "Nurse" | "Viewer";
export type UserStatus = "active" | "suspended" | "invited";

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "M" | "F";
  heartRate: number;
  spo2: number;
  bloodPressure: string;
  temperature: number;
  respiratoryRate: number;
  riskLevel: RiskLevel;
  riskScore: number;
  status: PatientStatus;
  lastUpdated: string;
  ward: string;
  diagnosis: string;
  doctor: string;
  allergies: string;
  medications: string;
  medicalHistory: string;
  emergencyContact: { name: string; phone: string; relation: string };
}

export interface Alert {
  id: string;
  patientId: string;
  patientName: string;
  severity: RiskLevel | "critical";
  message: string;
  timestamp: string;
  resolved: boolean;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  lastLogin: string;
  avatarColor: string;
}

const names = [
  "Emma Wilson", "James Chen", "Olivia Martinez", "Liam Patel", "Sophia Kim",
  "Noah Johnson", "Ava Garcia", "William Brown", "Isabella Davis", "Lucas Miller",
  "Mia Rodriguez", "Mason Lee", "Charlotte Taylor", "Ethan Anderson", "Amelia Thomas",
  "Logan White", "Harper Moore", "Aiden Jackson", "Evelyn Harris", "Jackson Clark",
];

const wards = ["ICU", "Cardiology", "General", "Emergency", "Pulmonology"];
const diagnoses = ["Myocardial Infarction", "Pneumonia", "Sepsis", "COPD Exacerbation", "Acute Stroke", "Diabetes T2", "Hypertension"];
export const doctors = ["Dr. Elena Reyes", "Dr. Marcus Hill", "Dr. Aisha Khan", "Dr. Daniel Park", "Dr. Sofia Romero"];

function rand(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick<T>(arr: T[]): T { return arr[rand(0, arr.length - 1)]; }

export const patients: Patient[] = names.map((name, i) => {
  const score = rand(15, 95);
  const riskLevel: RiskLevel = score >= 70 ? "high" : score >= 40 ? "medium" : "low";
  const status: PatientStatus = riskLevel === "high" ? (i % 2 === 0 ? "critical" : "monitoring") : riskLevel === "medium" ? "monitoring" : "stable";
  return {
    id: `P-${(1000 + i).toString()}`,
    name,
    age: rand(28, 86),
    gender: i % 2 === 0 ? "F" : "M",
    heartRate: rand(58, 130),
    spo2: rand(86, 99),
    bloodPressure: `${rand(100, 165)}/${rand(60, 100)}`,
    temperature: +(36 + Math.random() * 3).toFixed(1),
    respiratoryRate: rand(12, 28),
    riskLevel,
    riskScore: score,
    status,
    lastUpdated: `${rand(1, 59)} min ago`,
    ward: pick(wards),
    diagnosis: pick(diagnoses),
    doctor: pick(doctors),
    allergies: pick(["Penicillin", "None known", "Latex", "Sulfa drugs", "Peanuts"]),
    medications: pick(["Metformin 500mg", "Lisinopril 10mg", "Atorvastatin 20mg", "Aspirin 81mg"]),
    medicalHistory: pick(["Hypertension, T2D", "Asthma", "None significant", "Prior MI 2019", "CKD stage 3"]),
    emergencyContact: {
      name: pick(["John Wilson", "Maria Lopez", "David Chen", "Sarah Patel"]),
      phone: `+1 (555) ${rand(100, 999)}-${rand(1000, 9999)}`,
      relation: pick(["Spouse", "Parent", "Child", "Sibling"]),
    },
  };
});

export const alerts: Alert[] = patients.slice(0, 12).map((p, i) => ({
  id: `A-${2000 + i}`,
  patientId: p.id,
  patientName: p.name,
  severity: p.riskLevel === "high" ? (i % 2 === 0 ? "critical" : "high") : p.riskLevel,
  message: p.riskLevel === "high"
    ? `Critical vitals detected — ${p.diagnosis}`
    : p.riskLevel === "medium"
    ? `Elevated risk score — review recommended`
    : `Routine check completed`,
  timestamp: `${rand(1, 120)} min ago`,
  resolved: i > 7,
}));

export const users: UserAccount[] = [
  { id: "U-1", name: "Dr. Elena Reyes", email: "elena@carepulse.ai", role: "Admin", status: "active", lastLogin: "2 min ago", avatarColor: "from-cyan-500 to-blue-600" },
  { id: "U-2", name: "Dr. Marcus Hill", email: "marcus@carepulse.ai", role: "Doctor", status: "active", lastLogin: "1 hr ago", avatarColor: "from-purple-500 to-indigo-600" },
  { id: "U-3", name: "Dr. Aisha Khan", email: "aisha@carepulse.ai", role: "Doctor", status: "active", lastLogin: "3 hr ago", avatarColor: "from-pink-500 to-rose-600" },
  { id: "U-4", name: "Nurse Tom Becker", email: "tom@carepulse.ai", role: "Nurse", status: "active", lastLogin: "12 min ago", avatarColor: "from-emerald-500 to-teal-600" },
  { id: "U-5", name: "Dr. Daniel Park", email: "daniel@carepulse.ai", role: "Doctor", status: "suspended", lastLogin: "3 days ago", avatarColor: "from-amber-500 to-orange-600" },
  { id: "U-6", name: "Sara Lin", email: "sara@carepulse.ai", role: "Viewer", status: "invited", lastLogin: "—", avatarColor: "from-slate-500 to-zinc-600" },
  { id: "U-7", name: "Dr. Sofia Romero", email: "sofia@carepulse.ai", role: "Doctor", status: "active", lastLogin: "30 min ago", avatarColor: "from-fuchsia-500 to-purple-600" },
];

export const riskDistribution = [
  { name: "Low", value: patients.filter(p => p.riskLevel === "low").length, color: "var(--risk-low)" },
  { name: "Medium", value: patients.filter(p => p.riskLevel === "medium").length, color: "var(--risk-medium)" },
  { name: "High", value: patients.filter(p => p.riskLevel === "high").length, color: "var(--risk-high)" },
];

export const patientTrend = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  admitted: rand(80, 180),
  discharged: rand(70, 160),
}));

export const predictionAccuracy = Array.from({ length: 7 }, (_, i) => ({
  day: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i],
  accuracy: rand(88, 97),
  baseline: 85,
}));

export const weeklyMonitoring = Array.from({ length: 7 }, (_, i) => ({
  day: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i],
  patients: rand(120, 220),
  alerts: rand(8, 35),
}));

export const vitalsHistory = Array.from({ length: 24 }, (_, i) => ({
  time: `${i.toString().padStart(2, "0")}:00`,
  heartRate: rand(65, 95) + Math.sin(i / 3) * 8,
  spo2: 95 + Math.sin(i / 4) * 3,
  systolic: rand(110, 140),
  diastolic: rand(70, 90),
}));

export const shapFeatures = [
  { feature: "SpO2", impact: 0.34, direction: "negative" as const },
  { feature: "Heart Rate", impact: 0.28, direction: "negative" as const },
  { feature: "Blood Pressure", impact: 0.19, direction: "negative" as const },
  { feature: "Temperature", impact: 0.12, direction: "positive" as const },
  { feature: "Age", impact: 0.07, direction: "negative" as const },
];

export const recoveryRates = Array.from({ length: 6 }, (_, i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun"][i],
  recovery: rand(72, 92),
  readmission: rand(5, 18),
}));

export const clusterData = Array.from({ length: 40 }, () => ({
  x: rand(20, 100),
  y: rand(20, 100),
  z: rand(100, 800),
  cluster: pick(["A", "B", "C"]),
}));

// --- AI Insights & model monitoring ---
export const modelMetrics = {
  accuracy: 94.2,
  precision: 91.8,
  recall: 89.4,
  f1: 90.6,
  auc: 0.96,
  version: "v4.2.1",
  trainedOn: "2026-04-12",
  dataset: "MIMIC-IV ext. v3",
  lastRetrain: "9 days ago",
};

export const confidenceTrend = Array.from({ length: 14 }, (_, i) => ({
  day: `D${i + 1}`,
  confidence: 88 + Math.sin(i / 2) * 4 + (i % 3),
  baseline: 90,
}));

export const dailyPredictions = Array.from({ length: 14 }, (_, i) => ({
  day: `D${i + 1}`,
  total: rand(180, 320),
  highRisk: rand(20, 70),
}));

export const systemHealth = {
  apiLatency: 142,
  uptime: 99.97,
  predictionMs: 84,
  queueDepth: 3,
};

export const patientTimeline = [
  { time: "08:42", title: "Vitals captured", desc: "HR 92 · SpO2 96%", type: "vital" as const },
  { time: "09:15", title: "AI risk recalculated", desc: "Score increased to 78", type: "ai" as const },
  { time: "09:18", title: "Alert raised", desc: "Critical · low SpO2 trend", type: "alert" as const },
  { time: "10:02", title: "Doctor note added", desc: "Dr. Reyes — switched to bipap", type: "note" as const },
  { time: "11:30", title: "Vitals captured", desc: "HR 88 · SpO2 94%", type: "vital" as const },
  { time: "12:45", title: "Alert resolved", desc: "Stabilized after intervention", type: "resolved" as const },
];
