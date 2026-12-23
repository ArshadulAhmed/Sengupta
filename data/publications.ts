export type PublicationCategory = "Community mental health" | "Clinical psychiatry" | "Medication safety" | "Behaviour & sleep";

export type Publication = {
  title: string;
  year: number;
  journal: string;
  category: PublicationCategory;
  url: string;
  description?: string;
};

export const publications: Publication[] = [
  {
    title: "District-level differences in the distribution of mental and substance use disorders in Assam",
    year: 2023,
    journal: "Indian Journal of Psychiatry",
    category: "Community mental health",
    url: "https://pubmed.ncbi.nlm.nih.gov/38298868/",
    description: "An examination of how patterns of mental and substance use disorders vary across districts in Assam.",
  },
  {
    title: "Menstruation-related psychosis",
    year: 2019,
    journal: "Open Journal of Psychiatry & Allied Sciences",
    category: "Clinical psychiatry",
    url: "https://www.ojpas.com/ojpas-20181217/fulltext.html",
    description: "A clinical case examining the relationship between menstrual cycles and psychosis.",
  },
  {
    title: "Aggression as an independent entity even in psychosis – the role of cortisol",
    year: 2018,
    journal: "Psychiatry Research",
    category: "Clinical psychiatry",
    url: "https://pubmed.ncbi.nlm.nih.gov/29120850/",
    description: "Research into the biological relationship between aggression, cortisol and psychosis.",
  },
  {
    title: "Aggression as an independent entity even in psychosis – the role of inflammatory cytokines",
    year: 2016,
    journal: "Journal of Neuroimmunology",
    category: "Clinical psychiatry",
    url: "https://pubmed.ncbi.nlm.nih.gov/26943958/",
  },
  {
    title: "Pattern of Social Media Use Among the Students of a Tertiary Care Mental Health Institute",
    year: 2016,
    journal: "Global Journal for Research Analysis",
    category: "Behaviour & sleep",
    url: "https://www.worldwidejournals.com/global-journal-for-research-analysis-GJRA/recent_issues_pdf/2016/May/May_2016_1464948256__18.pdf",
  },
  {
    title: "Diagnosis and Management of a Case of Charles Bonnet Syndrome",
    year: 2016,
    journal: "Ophthalmology and Allied Sciences",
    category: "Clinical psychiatry",
    url: "https://rfppl.co.in/subscription/upload_pdf/as5_4022.pdf",
  },
  {
    title: "Olanzapine Induced Edema",
    year: 2016,
    journal: "Indian Journal of Pathology: Research and Practice",
    category: "Medication safety",
    url: "https://doi.org/10.21088/ijprp.2278.148X.5316.29",
  },
  {
    title: "Sleeping beauty syndrome: two cases of Kleine-Levin syndrome",
    year: 2015,
    journal: "Open Journal of Psychiatry & Allied Sciences",
    category: "Behaviour & sleep",
    url: "https://www.ojpas.com/2015_6_62-64_fulltext.html",
  },
  {
    title: "Plica neuropathica: Looking at the sociocultural mirror",
    year: 2015,
    journal: "Indian Journal of Social Psychiatry",
    category: "Clinical psychiatry",
    url: "https://doi.org/10.4103/0971-9962.173287",
  },
  {
    title: "Clozapine Induced Delirium: A Case Report",
    year: 2015,
    journal: "International Journal of Pharmaceutical Sciences Review and Research",
    category: "Medication safety",
    url: "https://globalresearchonline.net/journalcontents/v30-2/39.pdf",
  },
  {
    title: "Fluvoxamine Induced Priapism",
    year: 2015,
    journal: "American Journal of PharmTech Research",
    category: "Medication safety",
    url: "https://ajptr.com/articles/AJPTR54008",
  },
  {
    title: "Olanzapine Induced Hyperpigmentation: A Case Report",
    year: 2015,
    journal: "International Journal of Pharmaceutical Sciences Review and Research",
    category: "Medication safety",
    url: "https://www.globalresearchonline.net/pharmajournal/vol31iss1.aspx",
  },
  {
    title: "A Case of Rhabdomyolysis Following Haloperidol Induced Seizure",
    year: 2015,
    journal: "Indian Journal of Medical Case Reports",
    category: "Medication safety",
    url: "https://www.cibtech.org/J-Medical-Case-Reports/PUBLICATIONS/2015/Vol-4-No-4/10-JCR-004-023-HEMANTA.pdf",
  },
  {
    title: "Pornography addiction: Should it be considered to include in our future Diagnostic systems?",
    year: 2015,
    journal: "Indian Journal of Applied Research",
    category: "Behaviour & sleep",
    url: "https://www.worldwidejournals.com/indian-journal-of-applied-research-%28IJAR%29/recent_issues_pdf/2015/September/September_2015_1492580722__133.pdf",
  },
];
