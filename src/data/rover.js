
const rovers = [
  {
    id: "anti-tank-mine-rover",
    title: "ANTI TANK MINE ROVER",

    heroImage: "/images/anti-tankmine.png",

    description:
      "Advanced autonomous tracked unmanned ground vehicle designed for hazardous terrain inspection, mine detection support, reconnaissance, and tactical surveillance operations.",

    details:
      "The Anti Tank Mine Rover is a rugged autonomous unmanned ground vehicle developed for defence, industrial inspection, and hazardous-environment operations. Its tracked mobility system enables operation across mud, sand, rocky surfaces, and uneven terrain while carrying mission-critical sensors and payloads. The rover is engineered to improve operator safety by allowing remote operation in dangerous environments such as minefields, disaster zones, and military reconnaissance areas.",

    specifications: {
      "Vehicle Type": "Tracked Unmanned Ground Vehicle",
      "Dimensions": "1200 × 850 × 600 mm",
      "Weight": "68 kg",
      "Payload Capacity": "25 kg",
      "Maximum Speed": "12 km/h",
      "Battery Endurance": "4–6 Hours",
      "Operating Range": "5 km LOS",
      "Navigation": "GPS + IMU + Autonomous Assistance",
      "Communication": "RF Telemetry + Remote Controller",
      "IP Rating": "IP65",
    },

    features: [
      "Tracked mobility for rough terrain",
      "Remote hazardous-area inspection",
      "Long-range telemetry system",
      "HD and thermal camera integration",
      "Autonomous navigation support",
    ],

    applications: [
      "Mine detection support",
      "Military reconnaissance",
      "Border surveillance",
      "Disaster response",
      "Industrial hazardous inspection",
    ],

    gallery: [
     
    ],
  },

  {
    id: "solar-panel-cleaning-rover",
    title: "SOLAR PANEL CLEANING ROVER",

    heroImage: "/images/solar-pannel.png",

    description:
      "Autonomous robotic rover designed for efficient cleaning of solar panels in large-scale solar power plants.",

    details:
      "The Solar Panel Cleaning Rover is an autonomous maintenance solution designed to remove dust, sand, and debris from photovoltaic panels without causing surface damage. It improves energy generation efficiency while reducing manual labour and water consumption. The rover is optimized for continuous operation in utility-scale solar parks and rooftop solar installations.",

    specifications: {
      "Vehicle Type": "Autonomous Cleaning Rover",
      "Cleaning Width": "1200 mm",
      "Weight": "42 kg",
      "Operating Speed": "0.5–1.5 m/s",
      "Battery Endurance": "5 Hours",
      "Control System": "Remote + Autonomous Mode",
      "Cleaning Method": "Dry Brush + Air Assisted",
      "IP Rating": "IP66",
    },

    features: [
      "Autonomous cleaning operation",
      "Water-saving dry cleaning mechanism",
      "Soft anti-scratch brush system",
      "Solar array navigation assistance",
      "Low maintenance design",
    ],

    applications: [
      "Utility-scale solar plants",
      "Industrial solar farms",
      "Commercial rooftop solar systems",
      "Renewable energy maintenance",
    ],

    gallery: [
     
    ],
  },

  {
    id: "grass-cutting-rover",
    title: "GRASS CUTTING ROVER",

    heroImage: "/images/grass-cutting.png",

    description:
      "Autonomous grass cutting rover for agricultural fields, industrial campuses, and large landscape maintenance operations.",

    details:
      "The Grass Cutting Rover is designed for automated vegetation management in farms, solar parks, industrial facilities, and public landscapes. It reduces manual mowing effort, improves operational safety, and provides consistent cutting performance across large outdoor areas.",

    specifications: {
      "Vehicle Type": "Autonomous Grass Cutting Rover",
      "Cutting Width": "900 mm",
      "Weight": "55 kg",
      "Maximum Speed": "8 km/h",
      "Battery Endurance": "4 Hours",
      "Drive System": "Electric Wheel Drive",
      "Control Mode": "Remote + Autonomous",
    },

    features: [
      "Automatic grass cutting",
      "Obstacle detection support",
      "Adjustable cutting height",
      "Low-noise electric operation",
      "Suitable for uneven terrain",
    ],

    applications: [
      "Agricultural farms",
      "Solar parks",
      "Industrial campuses",
      "Public parks and landscapes",
    ],

    gallery: [
   
    ],
  },

  {
    id: "water-spraying-rover",
    title: "WATER SPRAYING ROVER",

    heroImage: "/images/water-spraying.png",

    description:
      "Remote-controlled and autonomous rover for water spraying, dust suppression, sanitization, and agricultural irrigation support.",

    details:
      "The Water Spraying Rover is a versatile unmanned ground vehicle equipped with a high-efficiency spraying system for irrigation, dust suppression, sanitization, and industrial cleaning operations. It can operate in agricultural fields, construction sites, warehouses, and public infrastructure environments.",

    specifications: {
      "Tank Capacity": "50 Liters",
      "Spray Width": "3–5 meters",
      "Weight": "60 kg",
      "Battery Endurance": "3–4 Hours",
      "Drive System": "Electric Wheel Drive",
      "Control Range": "2 km",
      "Pump Type": "High-pressure Electric Pump",
    },

    features: [
      "Adjustable spray pressure",
      "Remote and autonomous operation",
      "High-capacity liquid tank",
      "Dust suppression capability",
      "Sanitization and irrigation support",
    ],

    applications: [
      "Agricultural irrigation",
      "Dust suppression",
      "Industrial cleaning",
      "Public area sanitization",
      "Construction site maintenance",
    ],

    gallery: [
      
    ],
  },

  {
    id: "paddy-installation-rover",
    title: "PADDY INSTALLATION ROVER",

    heroImage: "/images/paddy-installation.png",

    description:
      "Autonomous agricultural rover designed for precision paddy seedling installation and rice field planting operations.",

    details:
      "The Paddy Installation Rover automates the process of rice seedling transplantation, reducing labour requirements and improving planting accuracy. It is designed for wet paddy field conditions and supports uniform crop spacing for better yield management.",

    specifications: {
      "Vehicle Type": "Agricultural Planting Rover",
      "Planting Width": "1.2 meters",
      "Weight": "70 kg",
      "Battery Endurance": "5 Hours",
      "Field Compatibility": "Wet Paddy Fields",
      "Navigation": "GPS Assisted Row Guidance",
    },

    features: [
      "Precision seedling placement",
      "Uniform row spacing",
      "Wet-field mobility system",
      "Reduced labour dependency",
      "Improved planting efficiency",
    ],

    applications: [
      "Rice cultivation",
      "Precision farming",
      "Large-scale paddy fields",
      "Agricultural mechanization projects",
    ],

    gallery: [
     
    ],
  },

  {
    id: "paddy-cutting-rover",
    title: "PADDY CUTTING ROVER",

    heroImage: "/images/paddy-cutting.png",

    description:
      "Autonomous harvesting rover for efficient paddy cutting and rice crop harvesting operations.",

    details:
      "The Paddy Cutting Rover is designed for automated rice harvesting with efficient cutting, collection support, and reduced manual labour requirements. It provides reliable operation in wet agricultural environments while improving harvesting productivity and reducing operational costs.",

    specifications: {
      "Vehicle Type": "Autonomous Harvesting Rover",
      "Cutting Width": "1.5 meters",
      "Weight": "82 kg",
      "Battery Endurance": "4–5 Hours",
      "Operating Speed": "3–6 km/h",
      "Field Compatibility": "Wet and Semi-Wet Paddy Fields",
    },

    features: [
      "Automatic paddy cutting",
      "Efficient crop harvesting support",
      "Low-energy electric operation",
      "Rugged agricultural mobility system",
      "Reduced harvesting labour requirements",
    ],

    applications: [
      "Rice harvesting",
      "Agricultural automation",
      "Large-scale farming operations",
      "Precision harvesting projects",
    ],

    gallery: [
     
    ],
  },
];

export default rovers;

