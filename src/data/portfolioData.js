export const portfolioData = {
  personalInfo: {
    name: "MAHEK NANDWANA",
    firstName: "MAHEK",
    lastName: "NANDWANA",
    badge: "DATA ANALYST",
    role: "Aspiring Data Analyst",
    degree: "BE Computer Science & Engineering",
    location: "India",
    email: "maheknandwana9@gmail.com",
    githubUrl: "http://github.com/maheknandwana9-pixel",
    linkedinUrl: "http://linkedin.com/in/mahek-nandwana-782a223a8/",
    statusText: "Currently exploring Data Analytics",
    summary: "Turning raw data into meaningful insights and dashboards into data-driven decisions.",
    aboutBio: "I am a BE Computer Science & Engineering student and an aspiring Data Analyst passionate about extracting insights from data. I enjoy working with data, building dashboards, performing analysis, and solving real-world business problems.",
    resumeFile: "/resume.pdf"
  },

  stats: {
    projects: "03",
    dashboards: "03",
    skills: "09+",
    certifications: "03",
    insightsCount: "120+",
    growthRate: "+18.4%"
  },

  skills: [
    { name: "Power BI", category: "Business Intelligence", icon: "BarChart3", description: "Interactive dashboards, relational data modeling, & RLS", level: "95%" },
    { name: "Data Visualization", category: "Design & Storytelling", icon: "PieChart", description: "Visual hierarchy, UI UX for analytics, executive reporting", level: "92%" },
    { name: "SQL", category: "Database & Queries", icon: "Database", description: "Complex joins, CTEs, window functions, & indexing", level: "90%" },
    { name: "Excel", category: "Spreadsheet Analytics", icon: "FileSpreadsheet", description: "Power Query, Pivot Tables, Advanced formulas, XLOOKUP", level: "88%" },
    { name: "DAX", category: "Data Analysis Expressions", icon: "Calculator", description: "Calculated columns, measures, & time intelligence", level: "86%" },
    { name: "Pandas", category: "Data Manipulation", icon: "Table", description: "Data cleaning, aggregation, & feature engineering", level: "84%" },
    { name: "Git & GitHub", category: "Version Control", icon: "GitBranch", description: "Code versioning, repository management, & collaboration", level: "82%" },
    { name: "Python", category: "Programming & Analysis", icon: "Code2", description: "Data wrangling, automation, & statistical computing", level: "80%" },
    { name: "NumPy", category: "Scientific Computing", icon: "Binary", description: "Matrix math, numerical arrays, & Vectorized ops", level: "78%" }
  ],

  projects: [
    {
      id: "hr-attrition",
      title: "HR Employee Attrition Analysis",
      subtitle: "End-to-End Workforce Analytics",
      description: "End-to-end analysis of employee attrition using Excel, SQL, Python and Power BI to identify key factors and insights.",
      technologies: ["Excel", "SQL", "Python", "Power BI"],
      category: "Workforce Analytics",
      github: "https://github.com/maheknandwana9-pixel/HR-Analystics-Dashboard-",
      metrics: [
        { label: "Attrition Rate", value: "16.1%" },
        { label: "Key Risk Factor", value: "Overtime & Travel" },
        { label: "Predictive Accuracy", value: "88.4%" }
      ],
      caseStudy: {
        problem: "The HR department experienced unexpected staff turnover leading to increased recruitment costs and lower team productivity.",
        approach: "Collected employee data across 1,470 records. Performed data cleaning in Python (Pandas), executed SQL queries for demographic segmentation, built DAX measures, and created a multi-page interactive Power BI dashboard.",
        keyInsights: [
          "Employees working frequent overtime had a 3x higher turnover rate.",
          "Sales Executives and Research Scientists showed the highest attrition volume.",
          "Single employees living far from the office exhibited 42% attrition probability."
        ],
        impact: "Formulated retention recommendations that could reduce quarterly turnover by up to 22%."
      },
      accentColor: "from-blue-500/20 to-indigo-500/20"
    },
    {
      id: "mobile-sales",
      title: "Mobile Sales Power BI Dashboard",
      subtitle: "Executive E-Commerce & Retail Intelligence",
      description: "Interactive Power BI dashboard to analyze mobile sales performance, brands and customer ratings.",
      technologies: ["Power BI", "DAX", "Data Visualization"],
      category: "Retail Intelligence",
      github: "https://github.com/maheknandwana9-pixel/mobile-sales-powerbi--dashboard",
      metrics: [
        { label: "Total Revenue Analyzed", value: "$4.2M" },
        { label: "Top Brand Share", value: "34.2%" },
        { label: "Customer CSAT", value: "4.6 / 5" }
      ],
      caseStudy: {
        problem: "Retail managers lacked real-time clarity on mobile handset sales, brand profitability, and region-wise discount impact.",
        approach: "Modeled multi-table sales data using Power BI Star Schema. Authored DAX measures for YTD Sales, MoM Growth, and Rating Correlation.",
        keyInsights: [
          "5G-enabled mid-range devices saw 65% YoY volume growth.",
          "Discounts over 15% eroded net margin without generating significant volume lift.",
          "Online channel accounted for 58% of top-tier brand revenue."
        ],
        impact: "Provided executive leadership with clear matrix metrics for inventory allocation across 4 regions."
      },
      accentColor: "from-purple-500/20 to-pink-500/20"
    },
    {
      id: "sales-performance",
      title: "Sales Performance Analytics",
      subtitle: "Executive KPI & Commission Tracker",
      description: "Excel dashboard to analyze executive-wise sales, targets and performance trends.",
      technologies: ["Excel", "Pivot Tables", "Charts"],
      category: "Financial Analytics",
      github: "https://github.com/maheknandwana9-pixel/Sales-Performance-Analytics-Dashboard-Excel-",
      metrics: [
        { label: "Target Achievement", value: "94.8%" },
        { label: "Sales Executives", value: "24 Reps" },
        { label: "MoM Growth", value: "+12.3%" }
      ],
      caseStudy: {
        problem: "Sales management struggled to track rep-wise quarterly target completion and commission calculations manually.",
        approach: "Engineered an automated Excel template leveraging Power Query for ETL, dynamic Array Formulas, Pivot Tables, Slicers, and conditional formatting KPI alerts.",
        keyInsights: [
          "Top 20% of sales representatives generated 62% of total Q3 deal value.",
          "Quarter-end sprint accounted for 40% of monthly closed revenue.",
          "Product line B outperformed annual forecast by 18%."
        ],
        impact: "Streamlined weekly executive sales reporting time from 6 hours to under 15 minutes."
      },
      accentColor: "from-cyan-500/20 to-teal-500/20"
    }
  ],

  workflow: [
    {
      step: "01",
      title: "Data Collection",
      subtitle: "Source & Ingest",
      description: "Extracting raw structured and unstructured data from databases, APIs, CSVs, and business systems.",
      icon: "DownloadCloud"
    },
    {
      step: "02",
      title: "Data Cleaning",
      subtitle: "Transform & Wrangling",
      description: "Handling missing values, deduplication, formatting types, and data normalization via Python & SQL.",
      icon: "Filter"
    },
    {
      step: "03",
      title: "SQL Analysis",
      subtitle: "Query & Aggregate",
      description: "Writing robust SQL queries, CTEs, aggregation functions, and window functions to uncover core trends.",
      icon: "Database"
    },
    {
      step: "04",
      title: "Python EDA",
      subtitle: "Statistical Exploration",
      description: "Exploratory data analysis with Pandas and NumPy to identify correlations, outliers, and distribution patterns.",
      icon: "LineChart"
    },
    {
      step: "05",
      title: "Visualization",
      subtitle: "Dashboard & DAX",
      description: "Designing intuitive Power BI & Excel dashboards with responsive layout hierarchy and clear visual cues.",
      icon: "LayoutDashboard"
    },
    {
      step: "06",
      title: "Insights",
      subtitle: "Actionable Reporting",
      description: "Synthesizing analytical findings into concise, executive-level summaries for data-driven decision making.",
      icon: "Lightbulb"
    }
  ],

  experience: [
    {
      title: "Big Data & Business Management Internship",
      company: "AICTE | IBM SkillsBuild",
      period: "June 2026 • Virtual",
      location: "Virtual / Remote",
      highlights: [
        "Gained hands-on experience in Big Data Analytics frameworks and methodologies.",
        "Utilized Python for data preprocessing, data cleaning, and statistical exploration.",
        "Built interactive visual reports and key performance metric dashboards.",
        "Executed data analytics workflows on business datasets to deliver actionable decision drivers."
      ]
    }
  ],

  certifications: [
    {
      title: "Data Visualization Job Simulation",
      issuer: "Tata Group",
      badge: "Tata",
      date: "2026",
      skills: ["Data Storytelling", "Executive Dashboards", "Visual Design"]
    },
    {
      title: "Operations Job Simulation",
      issuer: "Goldman Sachs",
      badge: "GS",
      date: "2026",
      skills: ["Operations Analysis", "Process Optimization", "Financial Data"]
    },
    {
      title: "Python Basics Certification",
      issuer: "Certified Institute",
      badge: "Python",
      date: "2026",
      skills: ["Python", "Data Structures", "Algorithms"]
    }
  ],

  monthlyAnalytics: [
    { month: "Jan", insights: 15, accuracy: 91, value: 420 },
    { month: "Feb", insights: 28, accuracy: 93, value: 580 },
    { month: "Mar", insights: 45, accuracy: 94, value: 720 },
    { month: "Apr", insights: 62, accuracy: 92, value: 890 },
    { month: "May", insights: 80, accuracy: 96, value: 1050 },
    { month: "Jun", insights: 98, accuracy: 95, value: 1240 },
    { month: "Jul", insights: 112, accuracy: 97, value: 1380 },
    { month: "Aug", insights: 125, accuracy: 98, value: 1560 }
  ]
};
