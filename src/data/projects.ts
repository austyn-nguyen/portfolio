export interface Project {
  title: string;
  affiliation: string;
  date: string;
  description: string;
  longDescription: string;
  tags: string[];
  link: string;
  sampleLink?: string;
  driveLink?: string;
  githubLink?: string;
  devpostLink?: string;
  image: string;
  liveLink?: string;
  featured?: boolean;
  role?: string;
  outcome?: string;
}

export const projects: Project[] = [
  {
    title: "Making account verification easier",
    affiliation: "Capital One",
    date: "Shipped",
    description: "I led the launch of a Help Center page that walks customers through getting proof of funds and coordinated testing for the account verification feature.",
    longDescription: "Customers needed to know which accounts qualified, how to generate a document and what it would include. I designed and launched a Help Center page that answered those questions. I also wrote 125 test cases and coordinated 20 associate testers to check the feature before launch. After launch, 1,000 users per day clicked through to the verification of deposit (VOD) product.",
    tags: ["Product Management", "Customer Experience", "UAT"],
    link: "https://www.linkedin.com/in/austyn-an-nguyen/",
    liveLink: "https://www.capitalone.com/help-center/checking-savings/account-verification-document/",
    image: "/images/projects/capital-one-account-verification.png",
    featured: true,
    role: "Help Center page lead · Feature UAT lead",
    outcome: "1,000 users per day clicked through to the verification of deposit product.",
  },
  {
    title: "betBetter",
    affiliation: "University of Michigan · EECS 449",
    date: "Oct 2026 – Dec 2026",
    description:
      "A web and mobile app that uses Michigan Lottery data to compare scratch-off games and show how much a jackpot can skew the average payout.",
    longDescription:
      "How much of a scratch-off ticket’s expected payout comes from the jackpot? Our team built betBetter so people could compare games and see what the smaller prizes alone contribute. The Michigan Lottery publishes remaining prize counts but doesn’t say how many tickets are still for sale. We used lower-tier prize counts to estimate that missing number. I built the React Native app, redesigned the web dashboard to explain the uncertainty alongside each ranking, and restored the connection to the Lottery’s live data.",
    tags: ["React Native", "TypeScript", "Jac", "Python", "Data Analysis"],
    link: "https://www.linkedin.com/in/austyn-an-nguyen/",
    githubLink: "https://github.com/elihelzberg/betbetter",
    liveLink: "https://betbetter-lilac.vercel.app/",
    image: "/images/projects/betbetter.png",
  },
  {
    title: "Sorting customer feedback in minutes",
    affiliation: "Capital One",
    date: "Jun 2026 – Jul 2026",
    description: "A senior manager spent 6–7 hours each month sorting customer feedback. I built a Python classifier that brought the review down to minutes.",
    longDescription: "I built a two-stage classifier in Python with scikit-learn to sort 472 customer comments. The first stage matched familiar phrases. The second used machine learning to handle less predictable wording. I compared five approaches, including TF-IDF, BERT and DistilBERT. Precision rose from 67.2% to 86.4%, and false positives fell by 86.5%. A senior manager could finish the monthly review in minutes.",
    tags: ["Python", "scikit-learn", "NLP", "DistilBERT"],
    link: "https://www.linkedin.com/in/austyn-an-nguyen/",
    image: "/images/projects/feedback-precision.svg",
  },
  {
    title: "To Drink or Not to Drink",
    affiliation: "Policy & Economic Analysis",
    date: "Feb 2026",
    description:
      "A structured policy and economic analysis assessing the impact of Maryland's alcohol retail restrictions on state revenue and consumer behavior",
    longDescription:
      "Conducted a structured policy and economic analysis evaluating Maryland's Alcoholic Beverages Section 4-205 through cross-state benchmarking, per-capita tax revenue analysis, licensing data, and public testimony. Identified over $1.6M in unrealized annual revenue driven by cross-border purchasing and constrained retail access. Synthesized findings into an executive-ready narrative linking policy outcomes to key state budget priorities — including healthcare, education, transportation, and public safety — and delivered a data-backed recommendation to modernize alcohol retail policy while balancing regulatory and public health considerations.",
    tags: ["Policy Analysis", "Economic Research", "Data Analysis", "Public Health"],
    link: "https://www.linkedin.com/in/austyn-an-nguyen/",
    driveLink: "https://docs.google.com/presentation/d/1gM40ZbfNSMu-udQki7lpNhiOmLe5R0KdEg9f332_0GI/edit?usp=sharing",
    image: "/images/projects/maryland-alcohol-policy.png",
  },
  {
    title: "Modeling single-payer healthcare costs",
    affiliation: "Kite & Key Partners",
    date: "Jan 2026 – Apr 2026",
    description:
      "Our team built a workflow that turns state health spending data into a report. We tested it against published studies and generated reports for Ohio and Michigan.",
    longDescription:
      "How closely could an automated analysis reproduce an economist’s findings? I mapped how demographics, coverage and spending feed into a state’s baseline costs. Our team used n8n to run seven stages of Python calculations and reporting. We used retrieval-augmented generation and the Gemini API to draft the narrative from those results, cutting turnaround from weeks to hours. In Ohio, our estimate of spending after reform came within 0.5% of the published estimate. Gross savings differed by 20.5%, largely because the two models used different assumptions about administrative costs. We documented those differences in this unpublished University of Michigan course paper, which has not undergone peer review.",
    tags: ["Python", "n8n", "Gemini API", "Docker", "Policy Analysis"],
    link: "https://www.linkedin.com/in/austyn-an-nguyen/",
    sampleLink: "/single-payer-work-sample.pdf",
    image: "/images/projects/single-payer.svg",
  },
  {
    title: "Personal Portfolio",
    affiliation: "~Me, Myself, and I!~",
    date: "Dec 2025 – Present",
    description:
      "A high-performance, theme-aware professional portfolio featuring custom interactive galleries and musical journey timelines",
    longDescription:
      "A bespoke digital portfolio built to showcase technical and creative milestones. This project features a custom-engineered 'Musical Journey' timeline, a hybrid lightbox gallery system for projects and photos, and a sophisticated theme engine that swaps between 'Space' and 'Light' modes using CSS variables and LocalStorage. The site is optimized for performance with Next.js App Router and utilizes Framer Motion for hardware-accelerated animations.",
    tags: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ],
    link: "https://www.linkedin.com/in/austyn-an-nguyen/",
    githubLink: "https://github.com/austyn-nguyen/portfolio",
    image: "/images/projects/personal-portfolio.png",
  },
  {
    title: "Forecasting tomorrow’s electricity prices",
    featured: true,
    role: "Machine learning & energy market analysis",
    outcome: "Day-ahead forecasts for 10 California cities",
    affiliation: "ElectricFish",
    date: "Aug 2025 – Dec 2025",
    description:
      "ElectricFish needed to set EV charging rates a day ahead. We built a pipeline to forecast what electricity would cost in each city.",
    longDescription:
      "We combined three models in Azure ML Studio. XGBoost estimated baseline prices, LightGBM flagged spikes and NGBoost estimated uncertainty. I validated the forecasts on three years of CAISO data, holding out the most recent 20%. Across cities, pricing zones and peak periods, we met all three client targets (R² above 0.9, RMSE below 10 and sMAPE below 25).",
    tags: ["Python", "Machine Learning", "XGBoost", "Data Science"],
    link: "https://www.linkedin.com/in/austyn-an-nguyen/",
    image: "/images/projects/electricity-price-forecaster.png",
  },
  {
    title: "Infusion Workflow Optimization",
    featured: true,
    role: "Workflow research & process mapping",
    outcome: "177 of 545 orders needed follow-up",
    affiliation: "CHEPS / Brighton Center for Specialty Care",
    date: "Aug 2025 – Oct 2025",
    description:
      "I shadowed infusion nurses to see what stopped them from acting on medication orders.",
    longDescription:
      "The nurses at Brighton Center for Specialty Care (BCSC) Infusion Clinic flagged delays caused by unactionable medication orders. Using process mapping, shadowing, and intensive data collection, I documented the infusion order checking workflow. Our team found that 177 of 545 orders needed follow-up. Missing provider signatures were the most common issue, giving the team a clear place to start improving the process.",
    tags: ["Healthcare Engineering", "Process Mapping", "Data Collection"],
    link: "https://www.linkedin.com/in/austyn-an-nguyen/",
    image: "/images/projects/infusion-workflow-poster.png",
  },
  {
    title: "The WiLi Watch",
    affiliation: "MHacks (University of Michigan)",
    date: "Sep 2024",
    description:
      "A smart home wristband utilizing cloud-based LLMs for wireless environment control and voice-automated tasks",
    longDescription:
      "Collaborated with a team of 3 to develop a wearable device enabling wireless interaction with smart home environments. The system uses a cloud-based LLM to predict user needs based on verbal cues. Integrated a Free WiLi device with an Orange Pi 5 and Arduino Nano, using Groq, Whisper, and Cartesia for speech-to-text interfacing.",
    tags: ["Python", "LLM", "Arduino", "Hardware"],
    link: "https://www.linkedin.com/in/austyn-an-nguyen/",
    devpostLink: "https://devpost.com/software/wili-watch",
    image: "/images/projects/wili-watch.png",
  },
  {
    title: "Beverage Delivery Robot",
    affiliation: "University of Michigan · ENGR 100 850",
    date: "Aug 2024 – Dec 2024",
    description:
      "An autonomous omnidirectional robot and Java simulation designed to serve students in the Duderstadt Library",
    longDescription:
      "Developed a beverage delivery bot for the Duderstadt Library. Modified a VANLINNY omnidirectional robot for autonomous patrolling and developed a Java-based computer simulation to model robot navigation across various floors of the library. Conducted user interviews and surveys to gain insights into study habits and ethical opinions.",
    tags: ["Java", "C++", "CAD", "Robotics"],
    link: "https://www.linkedin.com/in/austyn-an-nguyen/",
    image: "/images/projects/beverage-delivery-robot.png",
  },
  {
    title: "FAIR-Compliant Metadata Standard",
    affiliation: "National Institute of Standards and Technology (NIST)",
    date: "May 2024 – Aug 2024",
    description:
      "Developing machine-ready RO-Crate standards for phase field simulations to enhance research data portability",
    longDescription:
      "Discusses the adoption of the RO-Crate standard to describe phase field simulations in computational materials science. Used software libraries to demonstrate how simulations can be packaged with metadata including computational environments, numerical schemes, and problem specifications, addressing deficiencies in machine-ready semantic web standards.",
    tags: [
      "Python",
      "Shell Scripting",
      "Unix/Linux",
      "Pandas",
      "Matplotlib",
      "Git",
      "GitHub",
    ],
    link: "https://www.linkedin.com/in/austyn-an-nguyen/",
    githubLink: "https://github.com/austyn-nguyen/RO-Crate",
    image: "/images/projects/fair-metadata-standard.png",
  },
];

