"use client";

import { useState } from "react";
import Link from "next/link";
const projects = [
  {
    id: "PRJ-1042",
    title: "NTPC Pollution Control System",
    image: "/images/ntpc pollution control.png",
    description:
      "Autonomous aerial monitoring of industrial emissions.",
    details:
      "Advanced drone-based pollution monitoring system for NTPC power plants. Features AI analytics, thermal imaging, real-time reporting, environmental compliance tracking, and automated inspection workflows.",
    tags: ["UAV", "AI", "THERMAL"],
    color: "cyan",
    client: "NTPC",
  },

  {
    id: "PRJ-2187",
    title: "INS Dega Heavy Transportation Rover",
    image: "/images/dega.png",
    description:
      "Naval base heavy-load autonomous ground vehicle.",
    details:
      "Heavy-duty autonomous rover developed for INS Dega to transport equipment, tools, and payloads across naval facilities. Features autonomous navigation, obstacle avoidance, and remote command capabilities.",
    tags: ["ROBOTICS", "DEFENCE", "AUTONOMY"],
    color: "green",
    client: "INS Dega",
  },

  {
    id: "PRJ-3391",
    title: "1AER Anti-Tank Rover",
    image: "/images/anti-tankmine.png",
    description:
      "Counter-armour unmanned ground vehicle system.",
    details:
      "Advanced defence rover platform designed for reconnaissance and tactical support missions. Equipped with autonomous navigation, surveillance capabilities, and robust terrain handling systems.",
    tags: ["DEFENCE", "ROBOTICS", "COMBAT"],
    color: "purple",
    client: "1AER",
  },

  {
    id: "PRJ-4056",
    title: "Ramky Waste Management Monitoring",
    image: "/projects/project4.jpg",
    description:
      "Smart industrial waste monitoring platform.",
    details:
      "Integrated waste management solution developed for Ramky Group to monitor waste processing, landfill operations, environmental compliance, and operational efficiency using digital dashboards.",
    tags: ["ENVIRONMENT", "IOT", "ANALYTICS"],
    color: "cyan",
    client: "Ramky Group",
  },

  {
    id: "PRJ-5120",
    title: "GreenCo Solar Park Inspection",
    image: "/projects/project5.jpg",
    description:
      "Drone-based solar plant inspection solution.",
    details:
      "Automated solar panel inspection system using drones equipped with thermal cameras. Enables rapid fault detection, hotspot identification, and preventive maintenance for large-scale solar farms.",
    tags: ["DRONES", "SOLAR", "THERMAL"],
    color: "green",
    client: "GreenCo",
  },

  {
    id: "PRJ-6234",
    title: "Inventory Management System",
    image: "/projects/project6.jpg",
    description:
      "Digital warehouse and inventory tracking.",
    details:
      "Cloud-based inventory management platform enabling real-time stock monitoring, automated reporting, asset tracking, and workflow optimization for industrial facilities.",
    tags: ["SOFTWARE", "ERP", "AUTOMATION"],
    color: "purple",
    client: "Industrial Client",
  },

  {
    id: "PRJ-7345",
    title: "Scare Gun for INS Dega",
    image: "/projects/project7.jpg",
    description:
      "Airfield bird and wildlife deterrent system.",
    details:
      "Custom-designed bird-scaring system developed for INS Dega to improve runway safety. Utilizes controlled sound projection and automated activation mechanisms.",
    tags: ["DEFENCE", "SAFETY", "SECURITY"],
    color: "cyan",
    client: "INS Dega",
  },

  {
    id: "PRJ-8412",
    title: "Gas Analyzer System",
    image: "/projects/project8.jpg",
    description:
      "Industrial gas monitoring and analysis platform.",
    details:
      "Real-time gas analysis solution capable of detecting hazardous gases, monitoring air quality, and generating automated alerts to improve industrial safety standards.",
    tags: ["SENSORS", "SAFETY", "ANALYTICS"],
    color: "green",
    client: "Industrial Sector",
  },

  {
    id: "PRJ-9560",
    title: "Gas Lifting Mechanism",
    image: "/projects/project9.jpg",
    description:
      "Mechanical lifting system for dockyard operations.",
    details:
      "Specialized lifting mechanism designed for dockyard and industrial environments. Improves operational efficiency, safety, and precision during handling of heavy equipment.",
    tags: ["MECHANICAL", "DOCKYARD", "ENGINEERING"],
    color: "purple",
    client: "Naval Dockyard",
  },

  {
    id: "PRJ-1078",
    title: "Torpedo Control Panel",
    image: "/projects/project10.jpg",
    description:
      "Advanced naval weapon control interface.",
    details:
      "Custom-built control and monitoring panel for torpedo systems. Provides real-time system diagnostics, operational monitoring, and mission-ready interface capabilities.",
    tags: ["NAVAL", "CONTROL", "DEFENCE"],
    color: "cyan",
    client: "Indian Navy",
  },

  {
    id: "PRJ-1185",
    title: "Gyroscopic Sensor System",
    image: "/projects/project11.jpg",
    description:
      "Precision stabilization and orientation system.",
    details:
      "High-accuracy gyroscopic sensing platform for orientation tracking, stabilization, and navigation applications across defence and industrial sectors.",
    tags: ["SENSORS", "GYRO", "NAVIGATION"],
    color: "green",
    client: "Defence Sector",
  },

  {
    id: "PRJ-1299",
    title: "RPTO Business Center",
    image: "/projects/project12.jpg",
    description:
      "Enterprise business process automation platform.",
    details:
      "Comprehensive business management solution integrating workflow automation, analytics, reporting, and operational optimization for modern enterprises.",
    tags: ["BUSINESS", "SOFTWARE", "AUTOMATION"],
    color: "purple",
    client: "RPTO",
  },
];

export default function Projects({ preview = false }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const displayedProjects = preview ? projects.slice(0, 5) : projects;

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">
          Our Projects
        </h2>

        <div className="projects-grid">

          {displayedProjects.map((project, index) => (
            <div
              key={index}
              className={`project-card ${project.color}`}
              onClick={() => setSelectedProject(project)}
              style={{ "--card-hover-image": `url(${encodeURI(project.image)})` }}
            >
              <div className="project-content">

                <div className="card-header">
                  <span>
                    SYS.ID: {project.id}
                  </span>

                  <span className="active-status">
                    ● ACTIVE
                  </span>
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i}>
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>

        {preview && (
          <div className="view-all-wrapper">
            <Link href="/projects" className="view-all-button">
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
            <div className="modal-image">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
              />
            </div>

            <div className="modal-content">

              <h2>
                {selectedProject.title}
              </h2>

              <p>
                {selectedProject.details}
              </p>

              <div className="modal-tags">
                {selectedProject.tags.map(
                  (tag, i) => (
                    <span key={i}>
                      {tag}
                    </span>
                  )
                )}
              </div>

              <div className="modal-info">
                <strong>Client:</strong>{" "}
                {selectedProject.client}
              </div>

              <button
                onClick={() =>
                  setSelectedProject(null)
                }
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