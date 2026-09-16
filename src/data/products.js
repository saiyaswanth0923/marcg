const products = [
  {
    id: "agriculture-drone",
    code: "MARCG AGR-101",
    title: "Surveillance Drone",
    description:
      "High-performance agriculture drone for precision spraying, fertilizer spreading, crop monitoring and smart farming applications.",
    images: [
      "/images/surveillance-drone.png",
      "/images/3axis-gimbal.jpg",
    
    ],
    specifications: [
      { name: "Flight Time", value: "35-45 Minutes" },
      { name: "Range", value: "15 km" },
      { name: "Speed", value: "15 m/s" },
      { name: "Payload", value: "2.9 kg" },
      { name: "Battery", value: "15000 mAh" },
    ],
    applications: [
      "Security Surveillance",
      "GSARP",
      "Inspection",
      "Oil Spilling detection with Thermal Camera",
    ],
  },

  {
    id: "arjuna-10l",
    code: "DRONE-10L",
    title: "10L ARJUNA",
    subtitle: "Spraying Drone Series",
    description: "Compact and agile 10L agricultural spraying drone designed for precision spraying on small to medium farmlands.",
    images: [
      "/images/10liter.png",
    
    ],
    specifications: [
      { name: "Tank Capacity", value: "10 Liters" },
      { name: "Payload Capacity", value: "10 - 12 kg" },
      { name: "Flight Time", value: "15 - 20 Minutes" },
      { name: "Spray Flow Rate", value: "2.0 - 2.5 L/min" },
      { name: "Coverage", value: "2 - 3 Acres/Flight" },
      { name: "Operating Speed", value: "5 - 7 m/s" },
      { name: "Battery", value: "14S 12000 mAh" },
      { name: "Range (Control)", value: "Up to 2 km" },
      { name: "Dimensions (L×W×H)", value: "900 × 900 × 600 mm" },
      { name: "Weight (Without Battery)", value: "9.5 kg" },
      { name: "Max Takeoff Weight", value: "25 kg" },
      { name: "Spray System", value: "Centrifugal / Diaphragm Pump" },
      { name: "Nozzle Type", value: "Twin / Quad Nozzles" },
      { name: "IP Rating", value: "IP65" },
      { name: "Operating Temperature", value: "0°C to 45°C" }
    ],
    components: [
      { name: "Frame", value: "Carbon Fiber Composite" },
      { name: "Motor", value: "High-Thrust Brushless Motors" },
      { name: "Pump", value: "Diaphragm / Centrifugal" },
      { name: "Battery", value: "14S Lithium Polymer" },
      { name: "Flight Controller", value: "Advanced Aerial Control" },
      { name: "GPS", value: "Dual GNSS Navigation" },
      { name: "Spray Nozzles", value: "Twin / Quad Setup" },
      { name: "Telemetry", value: "Long-Range Ground Station" }
    ],
    applications: [
      "Precision Crop Spraying",
      "Pesticide Application",
      "Small-Scale Farmlands",
      "Liquid Fertilizer Distribution"
    ]
  },
  {
    id: "nakula-20l",
    code: "DRONE-20L",
    title: "20L NAKULA",
    subtitle: "Spraying Drone Series",
    description: "High-performance 20L agricultural spraying drone optimized for balanced coverage and payload efficiency.",
    images: [
      "/images/nakula-20l.png"
    ],
    specifications: [
      { name: "Tank Capacity", value: "20 Liters" },
      { name: "Payload Capacity", value: "20 - 22 kg" },
      { name: "Flight Time", value: "18 - 22 Minutes" },
      { name: "Spray Flow Rate", value: "3.0 - 4.0 L/min" },
      { name: "Coverage", value: "3 - 5 Acres/Flight" },
      { name: "Operating Speed", value: "5 - 8 m/s" },
      { name: "Battery", value: "14S 18000 mAh" },
      { name: "Range (Control)", value: "Up to 3 km" },
      { name: "Dimensions (L×W×H)", value: "1050 × 1050 × 650 mm" },
      { name: "Weight (Without Battery)", value: "12.5 kg" },
      { name: "Max Takeoff Weight", value: "40 kg" },
      { name: "Spray System", value: "Centrifugal / Diaphragm Pump" },
      { name: "Nozzle Type", value: "Twin / Quad Nozzles" },
      { name: "IP Rating", value: "IP65" },
      { name: "Operating Temperature", value: "0°C to 45°C" }
    ],
    components: [
      { name: "Frame", value: "Reinforced Carbon Fiber" },
      { name: "Motor", value: "High-Thrust Brushless" },
      { name: "Pump", value: "Dual-Mode Spray Pump" },
      { name: "Battery", value: "14S 18000 mAh" },
      { name: "Flight Controller", value: "Precision Navigation" },
      { name: "GPS", value: "RTK + GNSS" },
      { name: "Spray Nozzles", value: "Quad Nozzle Array" },
      { name: "Telemetry", value: "Long Range Link" }
    ],
    applications: [
      "Commercial Agriculture",
      "Orchard & Plantation Spraying",
      "Mid-Size Farmlands",
      "Targeted Crop Protection"
    ]
  },
  {
    id: "karna-30l",
    code: "DRONE-30L",
    title: "30L KARNA",
    subtitle: "Spraying Drone Series",
    description: "Heavy-duty 30L spraying drone designed for demanding agricultural missions with high flow rates.",
    images: [
      "/images/karna-30l.png"
    ],
    specifications: [
      { name: "Tank Capacity", value: "30 Liters" },
      { name: "Payload Capacity", value: "30 - 32 kg" },
      { name: "Flight Time", value: "20 - 25 Minutes" },
      { name: "Spray Flow Rate", value: "4.0 - 6.0 L/min" },
      { name: "Coverage", value: "5 - 7 Acres/Flight" },
      { name: "Operating Speed", value: "5 - 10 m/s" },
      { name: "Battery", value: "14S 22000 mAh" },
      { name: "Range (Control)", value: "Up to 3 km" },
      { name: "Dimensions (L×W×H)", value: "1150 × 1150 × 700 mm" },
      { name: "Weight (Without Battery)", value: "15.5 kg" },
      { name: "Max Takeoff Weight", value: "55 kg" },
      { name: "Spray System", value: "Centrifugal / Diaphragm Pump" },
      { name: "Nozzle Type", value: "Twin / Quad Nozzles" },
      { name: "IP Rating", value: "IP65" },
      { name: "Operating Temperature", value: "0°C to 45°C" }
    ],
    components: [
      { name: "Frame", value: "Heavy-Duty Carbon Frame" },
      { name: "Motor", value: "Industrial Brushless" },
      { name: "Pump", value: "High-Flow Diaphragm" },
      { name: "Battery", value: "14S 22000 mAh" },
      { name: "Flight Controller", value: "Autonomous Flight Stack" },
      { name: "GPS", value: "RTK Navigation" },
      { name: "Spray Nozzles", value: "Precision Flow Control" },
      { name: "Telemetry", value: "Dual-Band Signal Link" }
    ],
    applications: [
      "Large-Scale Agriculture",
      "Dense Crop Canopy Spraying",
      "Obstacle Avoidance Operations",
      "Rapid Field Coverage"
    ]
  },
  {
    id: "sugriva-50l",
    code: "DRONE-50L",
    title: "50L SUGRIVA",
    subtitle: "Spraying Drone Series",
    description: "Flagship 50L heavy-payload drone built for maximum coverage and endurance in large-scale operations.",
    images: [
      "/images/sugriva-50l.png"
    ],
    specifications: [
      { name: "Tank Capacity", value: "50 Liters" },
      { name: "Payload Capacity", value: "50 - 55 kg" },
      { name: "Flight Time", value: "20 - 25 Minutes" },
      { name: "Spray Flow Rate", value: "6.0 - 8.0 L/min" },
      { name: "Coverage", value: "8 - 10 Acres/Flight" },
      { name: "Operating Speed", value: "5 - 10 m/s" },
      { name: "Battery", value: "18S 22000 mAh" },
      { name: "Range (Control)", value: "Up to 3 km" },
      { name: "Dimensions (L×W×H)", value: "1300 × 1300 × 750 mm" },
      { name: "Weight (Without Battery)", value: "18.5 kg" },
      { name: "Max Takeoff Weight", value: "85 kg" },
      { name: "Spray System", value: "Centrifugal / Diaphragm Pump" },
      { name: "Nozzle Type", value: "Twin / Quad Nozzles" },
      { name: "IP Rating", value: "IP65" },
      { name: "Operating Temperature", value: "0°C to 45°C" }
    ],
    components: [
      { name: "Frame", value: "Industrial Carbon Structure" },
      { name: "Motor", value: "Heavy-Lift Brushless" },
      { name: "Pump", value: "High-Flow Spray Module" },
      { name: "Battery", value: "18S 22000 mAh" },
      { name: "Flight Controller", value: "Mission-Critical Navigation" },
      { name: "GPS", value: "Multi-Band RTK" },
      { name: "Spray Nozzles", value: "High-Capacity Output" },
      { name: "Telemetry", value: "Industrial Ground Station" }
    ],
    applications: [
      "Industrial Agriculture",
      "Massive Acreage Coverage",
      "Heavy Payload Operations",
      "High-Flow Rate Spraying"
    ]
  },
  {
    id: "rescue-drone",
    code: "DRONE-RES-01",
    title: "Rescue Drone",
    subtitle: "Emergency Response UAV",
    description: "High-capacity rescue drone built for emergency response, medical supply delivery, search and rescue operations, and critical access missions in difficult terrain.",
    images: [
      "/images/rescue-drone.png",
      
    ],
    specifications: [
      { name: "Payload Capacity", value: "300 kg" },
      { name: "Flight Time", value: "25 - 35 Minutes" },
      { name: "Range (Control)", value: "Up to 5 km" },
      { name: "Cruise Speed", value: "18 - 24 m/s" },
      { name: "Operating Altitude", value: "Up to 150 m" },
      { name: "Wind Resistance", value: "Up to 20 km/h" },
      { name: "Battery", value: "18S 22000 mAh" },
      { name: "Takeoff", value: "VTOL / Vertical" },
      { name: "Temperature Range", value: "0°C to 45°C" }
    ],
    components: [
      { name: "Frame", value: "Carbon Composite Structure" },
      { name: "Motor", value: "High Torque Brushless" },
      { name: "Battery", value: "18S Smart Li-ion" },
      { name: "Payload Bay", value: "Medical / Relief Cargo" },
      { name: "Flight Controller", value: "Autonomous Rescue Flight Stack" },
      { name: "GPS", value: "Dual GNSS + RTK" },
      { name: "Thermal Camera", value: "Night Search & Rescue" },
      { name: "Communication", value: "Long Range Telemetry" }
    ],
    applications: [
      "Emergency Medical Delivery",
      "Search & Rescue",
      "Disaster Response",
      "Remote Supply Transport"
    ]
  },
  {
    id: "heavy-payload-drone",
    code: "DRONE-HP-01",
    title: "Heavy Payload Drone",
    subtitle: "Industrial Lift UAV",
    description: "Heavy-lift unmanned aircraft designed for transporting equipment, emergency loads, and mission-critical payloads in industrial and rescue operations.",
    images: [
      "/images/heavy-payload.jpeg",
     
    ],
    specifications: [
      { name: "Payload Capacity", value: "100 kg" },
      { name: "Flight Time", value: "20 - 30 Minutes" },
      { name: "Range (Control)", value: "Up to 6 km" },
      { name: "Cruise Speed", value: "20 - 28 m/s" },
      { name: "Lift Capacity", value: "100 kg at altitude" },
      { name: "Wind Resistance", value: "Up to 25 km/h" },
      { name: "Battery", value: "18S 26000 mAh" },
      { name: "Takeoff", value: "VTOL / Vertical" },
      { name: "Temperature Range", value: "-5°C to 45°C" }
    ],
    components: [
      { name: "Frame", value: "Heavy Lift Composite" },
      { name: "Motor", value: "Industrial Dual-Motor" },
      { name: "Battery", value: "18S High Capacity" },
      { name: "Cargo Bay", value: "Secure Payload Module" },
      { name: "Flight Controller", value: "Mission Payload Navigation" },
      { name: "GPS", value: "RTK + GNSS" },
      { name: "Safety", value: "Redundant Fail-Safe" },
      { name: "Telemetry", value: "Long Range Link" }
    ],
    applications: [
      "Heavy Payload Transport",
      "Emergency Relief",
      "Industrial Logistics",
      "Remote Equipment Delivery"
    ]
  }

];

export default products;