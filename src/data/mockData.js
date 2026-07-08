// Mock data for action items requiring senior ops attention at 9am
const actionItems = [
  {
    id: "ACT-1024",
    title: "Vendor invoice mismatch — ₹2.4L variance",
    context: "Delta Logistics billed ₹8.2L against PO of ₹5.8L. Finance flagged for ops review before release.",
    category: "finance",
    priority: "high",
    timestamp: Date.now() - 45 * 60 * 1000, // 45 min ago
  },
  {
    id: "ACT-1025",
    title: "SLA breach risk — Pune depot dispatch delayed",
    context: "12 shipments pending past 10am cutoff. Transporter reports vehicle breakdown. Alternate needed.",
    category: "logistics",
    priority: "critical",
    timestamp: Date.now() - 20 * 60 * 1000,
  },
  {
    id: "ACT-1026",
    title: "New client onboarding approval — MedSupply Corp",
    context: "KYC docs verified. Credit check passed. Awaiting ops sign-off to activate account and assign rep.",
    category: "onboarding",
    priority: "medium",
    timestamp: Date.now() - 120 * 60 * 1000,
  },
  {
    id: "ACT-1027",
    title: "Inventory reorder trigger — SKU #7891 below safety stock",
    context: "Current: 42 units. Safety stock: 200. Lead time: 5 days. Auto-PO draft ready for approval.",
    category: "inventory",
    priority: "high",
    timestamp: Date.now() - 90 * 60 * 1000,
  },
  {
    id: "ACT-1028",
    title: "Compliance certificate expiry — ISO 9001 renewal",
    context: "Certificate expires in 3 days. Auditor visit confirmed for tomorrow. Documentation packet needs sign-off.",
    category: "compliance",
    priority: "critical",
    timestamp: Date.now() - 10 * 60 * 1000,
  },
];

// Mock anomaly data flagged by automated monitoring
const anomalies = [
  {
    id: "ANM-501",
    source: "Warehouse Sensor Grid",
    metric: "Temperature Zone B",
    expected: "18–22°C",
    actual: "28.4°C",
    deviation: "+29%",
    severity: "high",
    detectedMinutesAgo: 8,
    description: "Cold storage Zone B temperature spike. Possible compressor failure.",
  },
  {
    id: "ANM-502",
    source: "Payment Gateway",
    metric: "Transaction failure rate",
    expected: "<2%",
    actual: "11.3%",
    deviation: "+465%",
    severity: "critical",
    detectedMinutesAgo: 3,
    description: "Payment failures surged on HDFC gateway. Fallback to Razorpay not triggered.",
  },
  {
    id: "ANM-503",
    source: "Fleet Tracking",
    metric: "Vehicle idle time",
    expected: "<15 min",
    actual: "47 min avg",
    deviation: "+213%",
    severity: "medium",
    detectedMinutesAgo: 22,
    description: "Fleet vehicles showing prolonged idle at Distribution Hub 3.",
  },
  {
    id: "ANM-504",
    source: "API Monitor",
    metric: "Response latency P99",
    expected: "<500ms",
    actual: "2,340ms",
    deviation: "+368%",
    severity: "high",
    detectedMinutesAgo: 15,
    description: "Order service P99 latency degraded. Correlated with DB connection pool saturation.",
  },
  {
    id: "ANM-505",
    source: "HR System",
    metric: "Attendance anomaly",
    expected: "0 flags",
    actual: "7 flags",
    deviation: "N/A",
    severity: "low",
    detectedMinutesAgo: 55,
    description: "7 employees clocked in from unusual locations. Possible geo-spoofing.",
  },
];

// Live metrics initial state
const liveMetrics = {
  ordersProcessing: 1247,
  ordersPerMinute: 23,
  avgProcessingTimeSec: 4.2,
  uptimePercent: 99.97,
  slaCompliancePercent: 96.8,
};

// Summary stats
const summaryStats = {
  totalPending: 18,
  resolvedToday: 43,
  escalated: 3,
};

export { actionItems, anomalies, liveMetrics, summaryStats };
