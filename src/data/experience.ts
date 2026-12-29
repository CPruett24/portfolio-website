export type Experience = {
  year: string;
  title: string;
  company: string;
  description: string;
  technologies: string[];
};

export const experiences: Experience[] = [
  {
    year: "May 2026–Present; prior appointments: August 2023–August 2024, May–August 2025, December 2025",
    title: "Electronics Assembler / Summer Intern",
    company: "Contec Americas",
    description:
      "Assemble computers, servers, monitors, and specialized electronics to engineering specifications, processing 1–3 work orders per day depending on build complexity. Verify components and configurations against drawings, schematics, bills of materials, and work instructions. Perform functional tests and quality inspections with electronic test equipment and diagnostic tools; document nonconforming materials and support corrective actions. Use NetSuite for work orders, bills of materials, inventory, and production traceability; support kitting, packaging, and shipment preparation. Follow ESD, PPE, and contamination controls in ISO Class 8 anteroom and ISO Class 7 cleanroom environments, and participate in Kaizen initiatives.",
    technologies: ["NetSuite", "Hardware Diagnostics", "Functional Testing", "BOMs & Schematics", "ESD Controls", "ISO Class 7/8 Cleanrooms", "Quality Assurance", "Kaizen"],
  },
];
