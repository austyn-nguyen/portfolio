interface Project {
  title: string;
  bullets: string[];
}

interface Role {
  title: string;
  date: string;
  highlight: string;
  description: string[];
  projects?: Project[];
}

export interface Experience {
  company: string;
  location: string;
  logo: string;
  roles: Role[];
}

export const experiences: Experience[] = [
  {
    company: "CHEPS",
    location: "Ann Arbor, MI",
    logo: "/images/organizations/cheps-logo.png",
    roles: [
      {
        title: "Undergraduate Research Assistant, Operation Analytics",
        date: "Aug 2025 – Dec 2026",
        highlight: "I worked with Michigan Medicine teams on surgical scheduling, urgent MRI access and cancer care referrals.",
        description: [
          "At the Center for Healthcare Engineering & Patient Safety, I worked with Michigan Medicine’s Chief Transformation Officer to model patient flow, capacity and costs. That work helped prioritize projects in a $50M capital portfolio.",
        ],
        projects: [
          {
            title: "SimuCore+ · Fall 2026",
            bullets: [
              "I wrote Python scripts to compare scheduled and actual operating times for 869 pediatric ear, nose and throat surgeries.",
              "The team used those comparisons to assess overtime risk and recommend 1–4 additional bookings per day to offset cancellations.",
            ],
          },
          {
            title: "Reducing Emergency Department Crowding · Winter 2026",
            bullets: [
              "On the Reducing Emergency Department Crowding (REDC) team, I analyzed 1,105 spinal surgery cases. Of 119 postoperative emergency visits, 70 involved an MRI.",
              "Surgeons sometimes needed scans within 48 hours. Outpatient appointments could take up to six weeks.",
              "Our findings helped the team assess a 48-hour outpatient MRI option for patients who could safely avoid an emergency visit.",
              "In pediatric neurology, I analyzed urgent and routine appointment availability and worked on simulation code to estimate how long it would take to clear the backlog with different numbers of weekly slots.",
            ],
          },
          {
            title: "Enhancing Cancer Center Operations · Fall 2025",
            bullets: [
              "I mapped breast cancer referrals with the Enhancing Cancer Center Operations (ECCO) team to understand where patients lost time between diagnosis and their first visit.",
              "At Rogel Cancer Center, a missed call could delay a patient’s first consultation. We proposed reserving a slot after an unanswered call so patients could confirm or reschedule.",
              "We proposed tracking calls before booking, callbacks before the first visit and call duration to see whether the change would save staff time.",
              "At Brighton Center for Specialty Care, I shadowed nurses and mapped how they checked medication orders. Our team found that 177 of 545 orders needed more work before nurses could act on them.",
            ],
          },
        ],
      }
    ]
  },
  {
    company: "Capital One",
    location: "McLean, VA",
    logo: "/images/organizations/capital-one-logo.jpeg",
    roles: [
      {
        title: "Intern, Retail Bank Product",
        date: "Jun 2026 – Aug 2026",
        highlight: "I helped launch two self-service products for more than 20 million customers and built a classifier that cut a monthly review from hours to minutes.",
        description: [
          "I defined interface, data and API requirements with four engineering leads and led sprint planning for two teams."
        ],
        projects: [
          {
            title: "Account verification",
            bullets: [
              "I led the Help Center page from design to launch and coordinated 20 associate testers across 125 verification scenarios. I presented the results to directors to clear the feature for launch across three teams.",
              "After launch, 1,000 users per day clicked through to the verification of deposit (VOD) product."
            ]
          },
          {
            title: "Bank statement redesign",
            bullets: [
              "I interviewed 28 customers and associates, reviewed support calls and compared 26 services. We used three customer journeys and four behavior patterns to shape the redesign.",
              "I scoped a statement summary with engineers and wrote product requirements, technical specifications and goals targeting $10M in savings and $475K in annual operating cost reductions."
            ]
          },
          {
            title: "Customer feedback automation",
            bullets: [
              "I built a two-stage Python classifier to sort 472 customer comments. It cut a senior manager’s monthly review from 6–7 hours to minutes."
            ]
          }
        ]
      }
    ]
  },
  {
    company: "Kite & Key Partners",
    location: "Ann Arbor, MI",
    logo: "/images/organizations/kite-and-key-partners-logo.jpeg",
    roles: [
      {
        title: "Student Consultant, AI & Economic Research Analyst",
        date: "Jan 2026 – Apr 2026",
        highlight: "Helped automate economic reports for Ohio and Michigan and benchmarked the model against published studies.",
        description: [
          "Mapped how population, coverage and spending data feed into the baseline cost model for state single-payer proposals.",
          "Gathered requirements from policymakers, advocates, clinicians and economists and reviewed progress weekly with the client.",
        ],
        projects: [
          {
            title: "Agentic AI Workflow for Economic Impact Analysis",
            bullets: [
              "I helped build a seven-stage Python and n8n workflow using retrieval-augmented generation and the Gemini API. We cut report turnaround from weeks to hours.",
              "Co-authored a course paper documenting the four-state audit. Of 496 baseline inputs, 261 were verified directly against published studies.",
              "Compared Ohio results with a published study. Net spending was within 0.5% of its estimate, while gross savings differed by 20.5% due to different assumptions about administrative costs.",
            ],
          },
        ],
      },
    ],
  },
  {
    company: "ElectricFish",
    location: "Detroit, MI",
    logo: "/images/organizations/electricfish-logo.jpeg",
    roles: [
      {
        title: "Project Manager, ML & Energy Analytics",
        date: "Aug 2025 – Dec 2025",
        highlight: "I worked on day-ahead electricity price forecasts for 10 California cities to help ElectricFish set EV charging rates.",
        description: [
          "I analyzed five years of energy market data to identify cost drivers and coordinated weekly engineering sprints in Jira."
        ],
        projects: [
          {
            title: "Forecasting and validation",
            bullets: [
              "We combined LightGBM, NGBoost and XGBoost in Azure ML Studio to model price spikes, uncertainty and baseline prices.",
              "I tested forecasts on three years of California grid data, holding out the final 20% to check how well the model handled future prices."
            ]
          }
        ]
      }
    ]
  },
  {
    company: "The Chemours Company",
    location: "Wilmington, DE",
    logo: "/images/organizations/chemours-logo.jpg",
    roles: [
      {
        title: "Intern, Data & Visualization Analytics",
        date: "May 2025 – Aug 2025",
        highlight: "I cut the time it took to refresh equipment reliability dashboards from five minutes to one across 30+ manufacturing sites.",
        description: [
          "Moving transformations to SQL and Power Query also reduced file size by 25%, from 400 MB to 300 MB."
        ],
        projects: [
          {
            title: "Trade analytics and version control",
            bullets: [
              "I modeled OneLake trade data in DAX and defined KPIs with stakeholders. Our 12-person team delivered eight Power BI dashboards to track imports and exports in real time.",
              "I connected Power BI to Git in DevOps, documented the workflow and trained six teammates to track changes to shared dashboards."
            ]
          }
        ]
      }
    ]
  },
  {
    company: "NIST",
    location: "Gaithersburg, MD",
    logo: "/images/organizations/nist-logo.png",
    roles: [
      {
        title: "Intern, Research Software Engineering",
        date: "May 2024 – Aug 2024",
        highlight: "Worked on automation for 500+ GB of simulation data and more portable research metadata.",
        description: [
          "Building scalable automation solutions for national-level simulation data processing.",
          "Bridging technical development with stakeholder roadmaps to ensure research community adoption.",
        ],
        projects: [
          {
            title: "Workflow Automation & Open Source",
            bullets: [
              "Architected a solution to process 500+ GB of simulation data.",
              "Translated complex technical workflows into actionable product roadmaps for interdisciplinary researchers.",
              "Partnered with open-source developers to establish standardized methodologies and improved documentation.",
            ],
          },
        ],
      },
    ],
  },
  {
    company: "UMBC",
    location: "Baltimore, MD",
    logo: "/images/organizations/umbc-logo.png",
    roles: [
      {
        title: "Student Researcher, Human-Computer Interaction",
        date: "June 2023 – Aug 2024",
        highlight: "Brought together insights from 1,300+ research papers on patient-facing AI and haptic therapy.",
        description: [
          "Evaluating product-market fit for patient-facing AI tools through comprehensive clinical literature synthesis.",
          "Contributing to medical-tech product development guidelines via systematic reviews.",
        ],
        projects: [
          {
            title: "AI Healthcare Research",
            bullets: [
              "Synthesized insights from 1,300+ research papers to identify AI tool opportunities.",
              "Co-authored a PRISMA-standard systematic review on AI and haptic therapy.",
              "Mapped user experience requirements for next-generation medical device interfaces.",
            ],
          },
        ],
      },
    ],
  },
];

