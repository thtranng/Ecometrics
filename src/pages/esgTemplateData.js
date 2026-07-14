export const esgReportTemplate = {
  meta: {
    year: "",
    companyName: "",
  },
  sections: [
    {
      id: "1",
      title: "MANAGEMENT MESSAGE",
      content:
        "[Insert a formal message from the Board of Directors or CEO. This section should reflect the leadership's commitment to ESG, the vision for the upcoming year, and how sustainability is integrated into the core business model.]",
      type: "text",
    },
    {
      id: "2",
      title: "SUSTAINABILITY DEVELOPMENT STRATEGY",
      children: [
        {
          id: "i",
          title: "Aspirations and Sustainability Goals",
          content:
            "Detail the long-term vision and specific, measurable goals (KPIs) that the enterprise aims to achieve regarding environmental and social impact.",
          type: "text",
        },
        {
          id: "ii",
          title: "Materiality Assessment",
          content:
            "Description of the process used to identify and prioritize the ESG topics that are most significant to the organization and its stakeholders.",
          type: "table",
          headers: ["Material Topic", "Impact Level", "Stakeholder Concern"],
          rows: [
            ["Energy Consumption", "High", "High"],
            ["Occupational Health", "Medium", "High"],
          ],
        },
      ],
    },
    {
      id: "3",
      title: "2026 HIGHLIGHTS / ACHIEVEMENTS",
      content:
        "A summary of key milestones reached in the reporting year 2026. Focus on quantitative results and qualitative breakthroughs.",
      type: "text",
    },
    {
      id: "4",
      title: "GOVERNANCE - STRENGTHENING THE FOUNDATION FOR SUSTAINABLE GROWTH",
      content:
        "Detailed disclosures on the organizational structure and policies that ensure ethical and sustainable operations.",
      type: "list",
      items: [
        {
          label: "Role in sustainability reporting:",
          desc: "Description of the highest governance body's role in overseeing the ESG report.",
        },
        {
          label: "Conflicts of interest:",
          desc: "Processes to prevent and mitigate conflicts within the board and management.",
        },
        {
          label: "Governance structure and composition:",
          desc: "Details of the board committees and their responsibilities.",
        },
        {
          label: "Employees:",
          desc: "Breakdown of workforce data, including diversity and employment types.",
        },
        {
          label: "Reporting period, frequency and contact point:",
          desc: "Defining the annual cycle and communication channels.",
        },
        {
          label: "Entities included in reporting:",
          desc: "List of all subsidiaries or branches covered in this ESG report.",
        },
        {
          label: "Organizational details:",
          desc: "Legal name, ownership form, and headquarters location.",
        },
        {
          label: "Policy commitments:",
          desc: "Public statements on human rights, ethics, and sustainability.",
        },
        {
          label: "Statement on sustainable development strategy:",
          desc: "Formal link between governance and long-term strategy.",
        },
        {
          label: "Embedding policy commitments:",
          desc: "How policies are integrated into daily business operations.",
        },
        {
          label: "Processes to remediate negative impacts:",
          desc: "Mechanisms for addressing any harm caused by the business.",
        },
        {
          label: "Mechanisms for advice and concerns:",
          desc: "Systems for employees/stakeholders to seek advice on ethical behavior.",
        },
        {
          label: "Compliance with laws and regulations:",
          desc: "Records of legal compliance and any significant fines.",
        },
        {
          label: "Membership associations:",
          desc: "Industry groups or international bodies the enterprise is part of.",
        },
        {
          label: "Collective bargaining agreements:",
          desc: "Information on labor union participation and agreements.",
        },
      ],
    },
    {
      id: "5",
      title: "ENVIRONMENTAL - SUPPORTING OUR PLANET",
      children: [
        {
          id: "",
          title: "Optimizing Production Processes and Sustainable Supply Chain",
          content:
            "Analysis of how the organization reduces its environmental footprint through innovation and vendor management.",
          type: "text",
        },
        {
          id: "",
          title: "Sustainable Operations Indicators",
          type: "table",
          headers: ["Category", "Key Metrics & Activities"],
          rows: [
            [
              "Materials",
              "Weight/volume of materials used; recycled input materials.",
            ],
            [
              "Energy",
              "Energy consumption within the organization; renewable energy use.",
            ],
            [
              "Water and Effluents",
              "Water withdrawal, discharge, and total consumption.",
            ],
            [
              "Emissions",
              "Direct (Scope 1) and Indirect (Scope 2) GHG emissions.",
            ],
            ["Waste", "Waste generation by type and disposal method."],
            [
              "Supplier Environmental Assessment",
              "Percentage of new suppliers screened using environmental criteria.",
            ],
          ],
        },
      ],
    },
    {
      id: "6",
      title: "SOCIAL - EMPOWERING PEOPLE",
      content:
        "Focus on human capital, safety, and the organization's impact on society.",
      type: "list",
      items: [
        {
          label: "Employment:",
          desc: "New employee hires and employee turnover rates.",
        },
        {
          label: "Labor/Management Relations:",
          desc: "Minimum notice periods regarding operational changes.",
        },
        {
          label: "Occupational Health and Safety:",
          desc: "Injury rates, safety training, and health management systems.",
        },
        {
          label: "Training and Education:",
          desc: "Average hours of training per year per employee.",
        },
        {
          label: "Non-discrimination:",
          desc: "Incidents of discrimination and corrective actions taken.",
        },
        {
          label: "Customer Health and Safety:",
          desc: "Assessment of the health and safety impacts of product categories.",
        },
        {
          label: "Marketing and Labeling:",
          desc: "Compliance with regulations regarding product information and marketing.",
        },
      ],
    },
  ],
};
