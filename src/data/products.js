const products = [
  {
    id: "agriculture-drone",
    code: "MARCG AGR-101",
    title: "Agriculture Drone",
    description:
      "High-performance agriculture drone for precision spraying, fertilizer spreading, crop monitoring and smart farming applications.",
    images: [
      "/images/agriculture/1.jpg",
      "/images/agriculture/2.jpg",
      "/images/agriculture/3.jpg",
      "/images/agriculture/4.jpg",
      "/images/agriculture/5.jpg",
    ],
    specifications: [
      { name: "Capacity", value: "30 Litres" },
      { name: "Flight Time", value: "25 Minutes" },
      { name: "Range", value: "8 km" },
      { name: "Speed", value: "15 m/s" },
      { name: "Payload", value: "30 kg" },
      { name: "Battery", value: "30000 mAh" },
      { name: "Protection", value: "IP67" },
      { name: "GPS", value: "RTK GPS" },
    ],
    components: [
      { name: "Frame", value: "Carbon Fiber" },
      { name: "Motor", value: "T-Motor U13 II" },
      { name: "ESC", value: "Hobbywing X9" },
      { name: "Flight Controller", value: "Cube Orange+" },
      { name: "GPS", value: "Here4 RTK" },
      { name: "Battery", value: "14S Li-ion" },
      { name: "Pump", value: "Brushless Pump" },
      { name: "Nozzle", value: "Centrifugal" },
      { name: "Telemetry", value: "915 MHz" },
      { name: "Radio", value: "Herelink HD" },
    ],
    applications: [
      "Agriculture",
      "Spraying",
      "Fertilizer",
      "Crop Monitoring",
      "Survey",
    ],
  },

  {
    id: "vtol-drone",
    code: "MARCG VTOL-201",
    title: "VTOL Drone",
    description:
      "Long-range VTOL UAV designed for surveillance, mapping, inspection and defense missions.",
    images: [
      "/images/vtol/1.jpg",
      "/images/vtol/2.jpg",
      "/images/vtol/3.jpg",
      "/images/vtol/4.jpg",
    ],
    specifications: [
      { name: "Flight Time", value: "120 Minutes" },
      { name: "Range", value: "120 km" },
      { name: "Payload", value: "5 kg" },
      { name: "Speed", value: "90 km/h" },
      { name: "Wingspan", value: "2.8 m" },
      { name: "Takeoff", value: "Vertical" },
    ],
    components: [
      { name: "Frame", value: "Carbon Composite" },
      { name: "Motor", value: "Brushless Motor" },
      { name: "ESC", value: "120A ESC" },
      { name: "GPS", value: "RTK GPS" },
      { name: "Flight Controller", value: "Cube Orange+" },
      { name: "Telemetry", value: "915 MHz" },
      { name: "Radio", value: "Herelink" },
      { name: "Camera", value: "4K Gimbal" },
    ],
    applications: [
      "Border Surveillance",
      "Mapping",
      "Pipeline Inspection",
      "Powerline Inspection",
      "Forest Monitoring",
    ],
  },

  {
    id: "survey-drone",
    code: "MARCG SUR-301",
    title: "Survey Drone",
    description:
      "Professional RTK survey drone for GIS mapping, photogrammetry and topographical surveys.",
    images: [
      "/images/survey/1.jpg",
      "/images/survey/2.jpg",
      "/images/survey/3.jpg",
      "/images/survey/4.jpg",
    ],
    specifications: [
      { name: "Camera", value: "45 MP" },
      { name: "Accuracy", value: "2 cm" },
      { name: "Flight Time", value: "50 Minutes" },
      { name: "RTK", value: "Supported" },
      { name: "Speed", value: "18 m/s" },
    ],
    components: [
      { name: "Camera", value: "Sony 45MP" },
      { name: "GPS", value: "RTK Module" },
      { name: "Motor", value: "T-Motor" },
      { name: "Battery", value: "16000 mAh" },
      { name: "Flight Controller", value: "Cube Orange+" },
      { name: "Radio", value: "Herelink" },
    ],
    applications: [
      "GIS Survey",
      "Land Survey",
      "Mining",
      "Construction",
      "Photogrammetry",
    ],
  },

  {
    id: "rover",
    code: "MARCG ROV-401",
    title: "Anti Tank Mine Rover",
    description:
      "Tracked autonomous rover for mine detection, surveillance and hazardous area operations.",
    images: [
      "/images/rover/1.jpg",
      "/images/rover/2.jpg",
      "/images/rover/3.jpg",
      "/images/rover/4.jpg",
    ],
    specifications: [
      { name: "Speed", value: "8 km/h" },
      { name: "Battery", value: "6 Hours" },
      { name: "Payload", value: "40 kg" },
      { name: "Weight", value: "65 kg" },
    ],
    components: [
      { name: "Tracks", value: "Rubber Tracks" },
      { name: "Camera", value: "Thermal + Day" },
      { name: "LiDAR", value: "360°" },
      { name: "Controller", value: "Industrial PC" },
      { name: "Battery", value: "48V Lithium" },
    ],
    applications: [
      "Mine Detection",
      "Border Patrol",
      "Inspection",
      "Military",
    ],
  },

  {
    id: "scare-gun",
    code: "MARCG SCG-501",
    title: "Scare Gun",
    description:
      "Solar-powered automated scare gun for bird and wildlife deterrence in agriculture and industrial environments.",
    images: [
      "/images/scaregun/1.jpg",
      "/images/scaregun/2.jpg",
      "/images/scaregun/3.jpg",
    ],
    specifications: [
      { name: "Range", value: "300 m" },
      { name: "Battery", value: "12 Hours" },
      { name: "Solar", value: "Supported" },
      { name: "Sound", value: "120 dB" },
    ],
    components: [
      { name: "Controller", value: "Arduino" },
      { name: "Battery", value: "12V" },
      { name: "Solar Panel", value: "150W" },
      { name: "Relay Module", value: "Industrial" },
      { name: "Speaker", value: "120 dB" },
    ],
    applications: [
      "Agriculture",
      "Airports",
      "Warehouses",
      "Industrial Plants",
    ],
  },
];

export default products;