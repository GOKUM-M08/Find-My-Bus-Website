/**
 * Single source of truth for Find My Bus website content.
 * Grounded strictly in the attached Find My Bus Overview PDF and project prompt.
 * Never includes prices, fake testimonials, certifications, or AI training explanations.
 */

export const STATUS_META = {
  available: { label: "Available", className: "badge-available" },
  planned: { label: "Planned", className: "badge-planned" },
  hardware: { label: "Hardware / Integration Dependent", className: "badge-hardware" },
};

export const PARENT_STOPS_DEMO = [
  { name: "Tiruvallur", time: "07:00 AM", status: "Departed" },
  { name: "Palavedu", time: "07:25 AM", status: "Passed" },
  { name: "Redhills", time: "07:50 AM", status: "Approaching" },
  { name: "Sholavaram", time: "08:00 AM", status: "Upcoming" },
  { name: "Karanodai", time: "08:05 AM", status: "Upcoming" },
  { name: "RMKCET", time: "08:20 AM", status: "Destination" },
];

export const PARENT_ALERTS = [
  { title: "Bus started", desc: "Know when the assigned bus begins its morning or evening trip.", icon: "play" },
  { title: "Bus approaching", desc: "Timely heads-up as the bus nears your chosen boarding area.", icon: "radio" },
  { title: "One or two stops away", desc: "Helpful proximity alert so students are ready without waiting outside.", icon: "mapPin" },
  { title: "Delay detected", desc: "Clear notification when trip progress falls behind expected timing.", icon: "clock" },
  { title: "Trip completed", desc: "Confirmation when the bus reaches the college or final stop.", icon: "checkCircle" },
];

export const TAMIL_VOICE_PROMPTS = [
  {
    ta: "எங்கே இருக்கு?",
    en: "Where is it?",
    replyTa: "TN 18 AB 6364 பேருந்து தற்போது ரெட்ஹில்ஸ் அருகே செல்கிறது.",
    replyEn: "Demo reply: Bus TN 18 AB 6364 is currently moving near Redhills.",
  },
  {
    ta: "எப்போது வரும்?",
    en: "When will it arrive?",
    replyTa: "அடுத்த நிறுத்தத்திற்கு சுமார் 8 நிமிடங்களில் வரும் என எதிர்பார்க்கப்படுகிறது.",
    replyEn: "Demo reply: Expected to reach the next stop in approximately 8 minutes.",
  },
  {
    ta: "தாமதமா?",
    en: "Is it delayed?",
    replyTa: "இந்தப் பயணம் தற்போது வழக்கமான நேரப்படி இயங்குகிறது.",
    replyEn: "Demo reply: This trip is currently progressing on its regular schedule.",
  },
  {
    ta: "எத்தனை நிறுத்தம்?",
    en: "How many stops away?",
    replyTa: "உங்கள் நிறுத்தத்திற்கு இன்னும் 2 நிறுத்தங்கள் உள்ளன.",
    replyEn: "Demo reply: There are 2 stops remaining before your selected stop.",
  },
];

export const PARENT_FEATURES = [
  {
    code: "A",
    title: "Simple and Accessible Interface",
    description: "A clean, low-interaction interface designed to reduce the effort needed for parents to check bus status during busy mornings.",
    icon: "smartphone",
    status: "available",
    note: "Currently distributed as an Android APK for institutional pilots; Play Store release is planned.",
  },
  {
    code: "B",
    title: "Live Bus Status and ETA",
    description: "Help parents see the latest reported bus position, trip direction, and estimated arrival information where route and GPS data support it.",
    icon: "mapPin",
    status: "available",
    note: "Displays update timestamps for freshness. ETA is an estimate affected by traffic, route variation, and signal quality.",
  },
  {
    code: "C",
    title: "Personalized Notifications",
    description: "Parents select their relevant bus and stop to receive focused notifications that matter—without unnecessary clutter from unrelated routes.",
    icon: "bell",
    status: "available",
    note: "Requires notification permission and institution-configured bus and route records.",
  },
  {
    code: "D",
    title: "Approach and Delay Alerts",
    description: "Structured trip alerts keep families informed at key moments: bus started, approaching, one or two stops away, delay detected, and trip completed.",
    icon: "radio",
    status: "available",
    note: "Alert delivery depends on consistent tracker reporting and active mobile notification settings.",
  },
  {
    code: "E",
    title: "Local-Language Voice Assistance",
    description: "Planned Tamil and local-language spoken updates so parents can comfortably ask where the bus is, when it will arrive, or whether it is delayed.",
    icon: "mic",
    status: "planned",
    note: "Planned capability. Sample preview shown on this site demonstrates the intended interaction experience.",
  },
  {
    code: "F",
    title: "Complaint Registration and Tracking",
    description: "A clearer communication channel for parents to submit transportation concerns and follow resolution status with the institution's transport team.",
    icon: "messageSquare",
    status: "planned",
    note: "Workflow scope and institutional handling rules are finalized during onboarding.",
  },
];

export const ADMIN_FEATURES = [
  {
    code: "A",
    title: "Live Fleet Monitoring",
    description: "View vehicle status, active trips, latest reported GPS updates, and assigned driver/route information inside one centralized web console.",
    icon: "activity",
    status: "available",
  },
  {
    code: "B",
    title: "Safety and Speed Alerts",
    description: "Log and highlight speed events above the configured threshold (e.g., 60 km/h) so transport administrators can review driver safety promptly.",
    icon: "gauge",
    status: "available",
  },
  {
    code: "C",
    title: "Route and Stop Monitoring",
    description: "Manage stops, stop order, route assignments, and road conditions while identifying route deviations and unusual or extended stops.",
    icon: "route",
    status: "available",
  },
  {
    code: "D",
    title: "Fuel Monitoring",
    description: "Configure diesel price baselines, mileage expectations, and tank capacity, and view fuel readings where compatible vehicle sensors or data sources exist.",
    icon: "fuel",
    status: "hardware",
    note: "Requires compatible vehicle sensors or reliable fuel data integration. Automated fuel-fraud detection is not currently implemented.",
  },
  {
    code: "E",
    title: "Device Health",
    description: "Track GPS tracker connectivity and surface delayed, offline, or missing location updates before they impact parents.",
    icon: "server",
    status: "available",
  },
  {
    code: "F",
    title: "Historical Analytics",
    description: "Review recorded delay patterns, fuel trends (where available), route performance summaries, and transportation complaint logs in one view.",
    icon: "barChart",
    status: "available",
    note: "Historical depth grows as validated operational records accumulate during institutional usage.",
  },
  {
    code: "G",
    title: "AI Insights",
    description: "Clear, plain-language insights connecting delays, routes, speed events, and feedback to improve daily fleet efficiency.",
    icon: "sparkles",
    status: "available",
    note: "Supports transport managers with explainable recommendations—always reviewed by staff.",
  },
  {
    code: "H",
    title: "Reminders for Bills & Certificates",
    description: "Timely expiry reminders for FC (Fitness Certificate), insurance, tax, permits, and recurring service bills so nothing is missed.",
    icon: "clipboard",
    status: "available",
    note: "Track due dates for each bus right inside the Admin Platform (FC, Insurance, Permits & Bills).",
  },
  {
    code: "I",
    title: "AIS-140 Certified Device Support",
    description: "Compatible with AIS-140 certified GPS tracking devices as well as standard tracker options based on institutional requirements.",
    icon: "shield",
    status: "available",
    note: "Device selection and compliance requirements are confirmed during pilot or quotation discussion.",
  },
];

export const DIFFERENTIATORS = [
  {
    number: "01",
    title: "Parent-First Design",
    description: "Low-interaction experience focused on clarity, calm presentation, and accessibility for everyday family use.",
    icon: "smartphone",
    status: "available",
  },
  {
    number: "02",
    title: "Personalized Alerts",
    description: "Chosen bus and relevant journey events—keeping parents informed without unnecessary updates.",
    icon: "bell",
    status: "available",
  },
  {
    number: "03",
    title: "Transport Intelligence",
    description: "Connect GPS visibility, delays, safety alerts, fuel baselines, and complaints inside a single institutional view.",
    icon: "layers",
    status: "available",
  },
  {
    number: "04",
    title: "Local-Language Access",
    description: "Planned Tamil and additional local-language experience designed for comfortable regional accessibility.",
    icon: "globe",
    status: "planned",
  },
  {
    number: "05",
    title: "Explainable Insights",
    description: "Aim to explain operational patterns and suggest practical review areas—not just display dense raw charts.",
    icon: "lightbulb",
    status: "available",
  },
  {
    number: "06",
    title: "Complaint-to-Insight Loop",
    description: "Use recurring transportation concerns to help institutions identify where routes or service reliability can improve.",
    icon: "refresh",
    status: "planned",
  },
];

export const ARCHITECTURE_STAGES = [
  {
    step: "01",
    title: "BUS & TRACKER",
    subtitle: "Trip Begins",
    description: "Compatible vehicle GPS device shares location updates during active college trips.",
    icon: "radio",
    badge: "On-Bus",
  },
  {
    step: "02",
    title: "SECURE INGESTION",
    subtitle: "Protected Gateway",
    description: "Incoming location updates are received safely through our managed cloud platform.",
    icon: "server",
    badge: "Private",
  },
  {
    step: "03",
    title: "SMART PROCESSING",
    subtitle: "Quality Checks",
    description: "Updates are validated for timing, speed, and route accuracy before display.",
    icon: "cpu",
    badge: "Real-Time",
  },
  {
    step: "04",
    title: "PROTECTED STORAGE",
    subtitle: "Controlled Access",
    description: "Routes, stops, schedules, and trip history are stored with strict access control.",
    icon: "database",
    badge: "Secured",
  },
  {
    step: "05",
    title: "APP & DASHBOARD",
    subtitle: "Clean Experience",
    description: "Latest bus location, ETA, and alerts appear clearly across mobile and web.",
    icon: "layers",
    badge: "Connected",
  },
  {
    step: "06",
    title: "PARENTS & STAFF",
    subtitle: "Right Time Visibility",
    description: "Families stay calm and institutions manage daily transport effortlessly.",
    icon: "users",
    badge: "End Users",
  },
];

export const BENEFITS = [
  {
    group: "For Parents",
    subtitle: "Clarity and confidence every morning and evening",
    icon: "users",
    accent: "#2563EB",
    items: [
      "Better awareness of the assigned bus's latest reported location",
      "Easier understanding of estimated arrival times",
      "Relevant transportation notifications for the chosen bus",
      "Clearer communication with institutional transport teams",
      "Planned, easier channel for complaint registration and tracking",
    ],
  },
  {
    group: "For Educational Institutions",
    subtitle: "Coordinated transportation oversight across campus",
    icon: "building",
    accent: "#0E7490",
    items: [
      "Centralized fleet visibility in a browser-based admin console",
      "Better monitoring of daily transportation operations",
      "Structured visibility into vehicle, route, and student records",
      "Awareness of route deviations and speed review events",
      "Improved understanding of overall transport performance",
    ],
  },
  {
    group: "For Transport Managers",
    subtitle: "Practical daily tools inside one workspace",
    icon: "clipboard",
    accent: "#10243F",
    items: [
      "Consolidated fleet activity monitoring across active trips",
      "Device health visibility to identify offline or delayed trackers",
      "Route, stop order, and extended-stop monitoring",
      "Organized trip performance and service-due review",
      "Operational information brought together in one place",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: "What is Find My Bus?",
    a: "Find My Bus is an early-stage college transportation technology platform designed to give parents clearer visibility into daily college-bus journeys and help educational institutions monitor fleet operations more effectively through a connected mobile app and web administration console.",
  },
  {
    q: "How does real-time GPS bus tracking work?",
    a: "A compatible GPS tracker on the bus securely sends location updates over mobile network to our managed cloud platform. Our system checks the update for freshness and shows the latest location and estimated arrival time in the parent app and admin dashboard. Accuracy depends on GPS signal and mobile connectivity.",
  },
  {
    q: "Can parents track their college bus?",
    a: "Yes. Parents can search or select the bus assigned to their ward, view the latest reported location on a map, check estimated arrival information where route data supports it, and opt in to approach or delay notifications. Each tracking view clearly displays the last updated timestamp.",
  },
  {
    q: "Can institutions monitor multiple buses?",
    a: "Yes. The browser-based Admin Platform is built to register, configure, and monitor multiple buses, routes, stops, student assignments, and device health statuses from a single centralized dashboard.",
  },
  {
    q: "What is the purpose of the admin platform?",
    a: "The separate web-based Admin Platform gives authorized college transport staff a dedicated workspace to manage buses, routes, stops, student rosters, speed alerts, service-due schedules, fuel baselines, device connectivity, and audit logs without mixing administrative tools into the parent mobile app.",
  },
  {
    q: "Can the system monitor route deviations?",
    a: "The platform is designed to support route and stop monitoring—helping transport teams review configured route paths, stop sequences, speed events above the set threshold, and unusual or extended stops. Exact alert rules and thresholds depend on how routes and tracking hardware are configured during implementation.",
  },
  {
    q: "Does Find My Bus support local languages?",
    a: "Tamil and additional local-language voice assistance are planned capabilities designed to make everyday bus-status checks even more accessible. Local-language features shown on this website are previews of the planned experience; availability will be confirmed during pilot discussions.",
  },
  {
    q: "Does the system support fuel monitoring?",
    a: "Find My Bus supports configuring fuel baselines (diesel price, expected mileage, and tank capacity) and displaying fuel readings where compatible vehicle sensors or reliable external data sources are available. Hardware compatibility and integration are required, and automated diesel-fraud detection is not currently implemented.",
  },
  {
    q: "How can our institution request a demonstration?",
    a: "Use the Request a Demo page from the top navigation bar to share your name, institution details, bus count, and preferred requirements. Our team will generate a unique enquiry reference ID and reach out to arrange a focused walkthrough or controlled pilot discussion.",
  },
  {
    q: "How can we request a quotation?",
    a: "Because every college fleet has different hardware, connectivity, and integration needs, we do not publish fixed online prices. Visit the Request a Quote page, describe your organization type, bus count, location, and required services, and our team will review your enquiry and follow up with a tailored proposal.",
  },
];

export const QUOTE_SERVICES = [
  "Live GPS Bus Tracking",
  "Parent Mobile Application",
  "Web Admin Fleet Platform",
  "Speed & Route Monitoring Alerts",
  "Device Health Monitoring",
  "Fuel Sensor Integration Assessment",
  "Local-Language Voice Pilot (Planned)",
  "Controlled College Pilot Setup",
];

export const FALLBACK_DEMO_FLEET = {
  disclaimer: "Interactive Demonstration – Simulated Bus Locations",
  isSimulated: true,
  buses: [
    {
      id: "demo-bus-1",
      busNumber: "TN 10 AB 6364",
      routeCode: "Route 101",
      routeName: "Tiruvallur → Redhills → College Main Gate",
      status: "Moving",
      speedKmh: 32,
      baseSpeedKmh: 32,
      color: "#2563EB",
      nextStop: "College Main Gate",
      etaMinutes: 14,
      stops: [
        { name: "Tiruvallur Bus Stand", time: "07:00 AM", lat: 13.1436, lng: 79.9089 },
        { name: "Palavedu", time: "07:25 AM", lat: 13.1731, lng: 80.0255 },
        { name: "Redhills", time: "07:50 AM", lat: 13.1865, lng: 80.1846 },
        { name: "Sholavaram", time: "08:00 AM", lat: 13.2314, lng: 80.1636 },
        { name: "Karanodai", time: "08:08 AM", lat: 13.2571, lng: 80.1550 },
        { name: "College Main Gate", time: "08:20 AM", lat: 13.2798, lng: 80.1322 },
      ],
      path: [
        [13.1436, 79.9089],
        [13.1510, 79.9410],
        [13.1620, 79.9850],
        [13.1731, 80.0255],
        [13.1795, 80.0810],
        [13.1830, 80.1340],
        [13.1865, 80.1846],
        [13.2080, 80.1740],
        [13.2314, 80.1636],
        [13.2450, 80.1590],
        [13.2571, 80.1550],
        [13.2690, 80.1430],
        [13.2798, 80.1322],
      ],
    },
    {
      id: "demo-bus-2",
      busNumber: "TN 18 AB 6364",
      routeCode: "Route 394",
      routeName: "Avadi → Ambattur → Redhills → Campus",
      status: "Approaching Stop",
      speedKmh: 24,
      baseSpeedKmh: 24,
      color: "#0EA5E9",
      nextStop: "Redhills Toll Junction",
      etaMinutes: 8,
      stops: [
        { name: "Avadi Depot", time: "07:05 AM", lat: 13.1143, lng: 80.0970 },
        { name: "Ambattur OT", time: "07:22 AM", lat: 13.1143, lng: 80.1548 },
        { name: "Puzhal Camp", time: "07:42 AM", lat: 13.1585, lng: 80.2036 },
        { name: "Redhills Toll Junction", time: "07:55 AM", lat: 13.1920, lng: 80.1870 },
        { name: "College Main Gate", time: "08:22 AM", lat: 13.2798, lng: 80.1322 },
      ],
      path: [
        [13.1143, 80.0970],
        [13.1135, 80.1280],
        [13.1143, 80.1548],
        [13.1360, 80.1820],
        [13.1585, 80.2036],
        [13.1780, 80.1940],
        [13.1920, 80.1870],
        [13.2290, 80.1650],
        [13.2571, 80.1550],
        [13.2798, 80.1322],
      ],
    },
    {
      id: "demo-bus-3",
      busNumber: "RMKCET-395",
      routeCode: "Route 395",
      routeName: "Perambur → Madhavaram → Sholavaram → Campus",
      status: "Slight Delay",
      speedKmh: 18,
      baseSpeedKmh: 18,
      color: "#22D3EE",
      nextStop: "Madhavaram Roundabout",
      etaMinutes: 19,
      stops: [
        { name: "Perambur Loco Works", time: "06:55 AM", lat: 13.1102, lng: 80.2335 },
        { name: "Madhavaram Roundabout", time: "07:18 AM", lat: 13.1488, lng: 80.2306 },
        { name: "Kavankarai", time: "07:36 AM", lat: 13.1730, lng: 80.2010 },
        { name: "Sholavaram", time: "07:58 AM", lat: 13.2314, lng: 80.1636 },
        { name: "College Main Gate", time: "08:25 AM", lat: 13.2798, lng: 80.1322 },
      ],
      path: [
        [13.1102, 80.2335],
        [13.1280, 80.2320],
        [13.1488, 80.2306],
        [13.1620, 80.2150],
        [13.1730, 80.2010],
        [13.1950, 80.1840],
        [13.2314, 80.1636],
        [13.2571, 80.1550],
        [13.2798, 80.1322],
      ],
    },
    {
      id: "demo-bus-4",
      busNumber: "TN 09 CD 2418",
      routeCode: "Route 212",
      routeName: "Gummidipoondi → Panchetty → Karanodai → Campus",
      status: "Moving",
      speedKmh: 41,
      baseSpeedKmh: 41,
      color: "#6366F1",
      nextStop: "Panchetty",
      etaMinutes: 11,
      stops: [
        { name: "Gummidipoondi", time: "07:10 AM", lat: 13.4070, lng: 80.1112 },
        { name: "Kavaraipettai", time: "07:24 AM", lat: 13.3612, lng: 80.1235 },
        { name: "Panchetty", time: "07:40 AM", lat: 13.3210, lng: 80.1380 },
        { name: "Karanodai", time: "08:02 AM", lat: 13.2571, lng: 80.1550 },
        { name: "College Main Gate", time: "08:18 AM", lat: 13.2798, lng: 80.1322 },
      ],
      path: [
        [13.4070, 80.1112],
        [13.3850, 80.1160],
        [13.3612, 80.1235],
        [13.3410, 80.1300],
        [13.3210, 80.1380],
        [13.2980, 80.1450],
        [13.2750, 80.1490],
        [13.2798, 80.1322],
      ],
    },
  ],
};
