"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
const projects = [
  {
  id: "PRJ-7345",
  title: "zon Gun",
  image: "/images/projects/scare-gun.png",
  description:
    "Airfield bird and wildlife deterrent system.",
  details:
    "Custom-designed bird-scaring system developed for runway safety operations.",
  tags: ["DEFENCE", "SAFETY", "SECURITY"],
  applications: [
    "Airfield Bird Control",
    "Wildlife Deterrence",
    "Runway Safety Operations",
    "Defence Airbase Protection",
  ],
  color: "cyan",
  client: "INS Dega",
},
  {
  id: "PRJ-1042",
  title: "Pollution Control System",
  image: "/images/ntpc pollution control.png",
  description:
    "Autonomous aerial monitoring of industrial emissions.",
  details:
    "Advanced drone-based pollution monitoring system for power plants. Features AI analytics, thermal imaging, real-time reporting, environmental compliance tracking, and automated inspection workflows.",
  tags: ["UAV", "AI", "THERMAL"],
  applications: [
    "Industrial Emission Monitoring",
    "Power Plant Inspection",
    "Environmental Compliance",
    "Air Quality Assessment",
  ],
  color: "cyan",
  client: "NTPC",
},
{
  id: "PRJ-1299",
  title: "RPTO Business Center",
  image: "/images/projects/rpto.png",
  description:
    "Enterprise business process automation platform.",
  details:
    "Comprehensive business management solution integrating workflow automation, analytics, reporting, and operational optimization.",
  tags: ["BUSINESS", "SOFTWARE", "AUTOMATION"],
  applications: [
    "Business Process Automation",
    "Training Center Management",
    "Operational Analytics",
    "Enterprise Workflow Optimization",
  ],
  color: "purple",
  client: "RPTO",
},

{
  id: "PRJ-2187",
  title: "Heavy Transportation Rover",
  image: "/images/dega.png",
  description:
    "Naval base heavy-load autonomous ground vehicle.",
  details:
    "Heavy-duty autonomous rover developed for INS Dega to transport equipment, tools, and payloads across naval facilities.",
  tags: ["ROBOTICS", "DEFENCE", "AUTONOMY"],
  applications: [
    "Naval Base Logistics",
    "Equipment Transportation",
    "Autonomous Material Handling",
    "Defence Support Operations",
  ],
  color: "green",
  client: "INS Dega",
},

{
  id: "PRJ-3391",
  title: "Anti-Tank-Mine Rover",
  image: "/images/anti-tankmine.png",
  description:
    "Counter-armour unmanned ground vehicle system.",
  details:
    "Advanced defence rover platform designed for reconnaissance and tactical support missions.",
  tags: ["DEFENCE", "ROBOTICS", "COMBAT"],
  applications: [
    "Mine Detection Support",
    "Military Reconnaissance",
    "Border Surveillance",
    "Hazardous Terrain Operations",
  ],
  color: "purple",
  client: "1AER",
},

{
  id: "PRJ-4056",
  title: "Waste Management Monitoring",
  image: "/images/projects/waste.png",
  description:
    "Smart industrial waste monitoring platform.",
  details:
    "Integrated waste management solution developed for Group to monitor waste processing, landfill operations, and environmental compliance.",
  tags: ["ENVIRONMENT", "IOT", "ANALYTICS"],
  applications: [
    "Landfill Monitoring",
    "Waste Processing Management",
    "Environmental Reporting",
    "Industrial Waste Analytics",
  ],
  color: "cyan",
  client: "Ramky Group",
},

{
  id: "PRJ-5120",
  title: "Solar Park Inspection",
  image: "/images/projects/solar-park.png",
  description:
    "Drone-based solar plant inspection solution.",
  details:
    "Automated solar panel inspection system using drones equipped with thermal cameras.",
  tags: ["DRONES", "SOLAR", "THERMAL"],
  applications: [
    "Solar Panel Inspection",
    "Hotspot Detection",
    "Preventive Maintenance",
    "Renewable Energy Monitoring",
  ],
  color: "green",
  client: "Greenko",
},

{
  id: "PRJ-6234",
  title: "Inventory Management System",
  image: "/images/projects/inventory.png",
  description:
    "Digital warehouse and inventory tracking.",
  details:
    "Cloud-based inventory management platform enabling real-time stock monitoring and workflow optimization.",
  tags: ["SOFTWARE", "ERP", "AUTOMATION"],
  applications: [
    "Warehouse Management",
    "Asset Tracking",
    "Stock Monitoring",
    "Industrial Workflow Automation",
  ],
  color: "purple",
  client: "Industrial Client",
},



{
  id: "PRJ-8412",
  title: "Gas Analyzer System",
  image: "/images/projects/gas-analyser.png",
  description:
    "Industrial gas monitoring and analysis platform.",
  details:
    "Real-time gas analysis solution capable of detecting hazardous gases and monitoring air quality.",
  tags: ["SENSORS", "SAFETY", "ANALYTICS"],
  applications: [
    "Hazardous Gas Detection",
    "Industrial Safety Monitoring",
    "Air Quality Analysis",
    "Automated Safety Alerts",
  ],
  color: "green",
  client: "Industrial Sector",
},

{
  id: "PRJ-9560",
  title: "Gas Lifting Mechanism",
  image: "/images/projects/gas-lifting.png",
  description:
    "Mechanical lifting system for dockyard operations.",
  details:
    "Specialized lifting mechanism designed for dockyard and industrial environments.",
  tags: ["MECHANICAL", "DOCKYARD", "ENGINEERING"],
  applications: [
    "Dockyard Equipment Handling",
    "Industrial Lifting Operations",
    "Heavy Payload Movement",
    "Mechanical Automation Support",
  ],
  color: "purple",
  client: "Naval Dockyard",
},

{
  id: "PRJ-1078",
  title: "Torpedo Control Panel",
  image: "/images/projects/torpido.png",
  description:
    "Advanced naval weapon control interface.",
  details:
    "Custom-built control and monitoring panel for torpedo systems with real-time diagnostics and operational monitoring.",
  tags: ["NAVAL", "CONTROL", "DEFENCE"],
  applications: [
    "Naval Weapon Monitoring",
    "Mission Control Systems",
    "Defence Electronics Integration",
    "Operational Diagnostics",
  ],
  color: "cyan",
  client: "Indian Navy",
},

{
  id: "PRJ-1185",
  title: "Gyroscopic Sensor System",
  image: "/images/projects/gyroscopic.png",
  description:
    "Precision stabilization and orientation system.",
  details:
    "High-accuracy gyroscopic sensing platform for orientation tracking, stabilization, and navigation applications.",
  tags: ["SENSORS", "GYRO", "NAVIGATION"],
  applications: [
    "Orientation Tracking",
    "Navigation Stabilization",
    "Defence Sensor Systems",
    "Industrial Motion Control",
  ],
  color: "green",
  client: "Defence Sector",
},


]

export default function Projects({ preview = false }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const displayedProjects = preview
    ? projects.slice(0, 5)
    : projects;

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">
          Our Projects
        </h2>

        <div className="projects-grid">
          {displayedProjects.map((project) => (
            <div
              key={project.id}
              className={`project-card ${project.color}`}
              onClick={() => setSelectedProject(project)}
              style={{
                "--card-hover-image": `url(${encodeURI(
                  project.image
                )})`,
              }}
            >
              <div className="project-content">
                <div className="card-header">
                  <span>SYS.ID: {project.id}</span>

                  <span className="active-status">
                    ● ACTIVE
                  </span>
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {preview && (
          <div className="view-all-wrapper">
            <Link
              href="/projects"
              className="view-all-button"
            >
              View All Projects
            </Link>
          </div>
        )}
      </div>

      {selectedProject && (
        <div
          className="project-modal-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* LEFT SIDE IMAGE */}

            <div className="modal-image">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                width={900}
                height={620}
              />
            </div>

            {/* RIGHT SIDE CONTENT */}

            <div className="modal-content">
              <h2>{selectedProject.title}</h2>

              <p>{selectedProject.details}</p>

              {/* TAGS */}

              <div className="modal-tags">
                {selectedProject.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>

              {/* APPLICATIONS */}

              {selectedProject.applications && (
                <div className="modal-applications">
                  <h3>Applications</h3>

                  <ul>
                    {selectedProject.applications.map((app, i) => (
                      <li key={i}>{app}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CLIENT INFO */}

              <div className="modal-info">
                <strong>Client:</strong> {selectedProject.client}
              </div>

              {/* CLOSE BUTTON */}

              <button
                onClick={() => setSelectedProject(null)}
              >
                Close Project
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}