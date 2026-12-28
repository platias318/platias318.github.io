import type {
  ICvAdditionalEntry,
  ICvEducation,
  ICvExperience,
  ICvLanguageEntry,
  ICvSkillGroup,
} from "@/types/cv.types";
import type { Localized } from "@/types/i18n.types";

export const cvSummary: Localized<string> = {
  en: "Full-Stack Software Engineer with 1+ year of working experience at TeamViewer, building React/TypeScript features and supporting C++ logic for its web-based remote connectivity client. Experienced in REST APIs and Agile/Scrum methodologies. Built and deployed Job Trackr (React, Node.js, PostgreSQL), alongside a range of university and personal projects. BSc in Computer Science from Athens University of Economics and Business (8.9/10), with a university thesis researching the use of LLMs for generating automated software acceptance tests.",
  el: "Full-Stack Software Engineer με πάνω από 1 χρόνο επαγγελματικής εμπειρίας στην TeamViewer, όπου αναπτύσσω features σε React/TypeScript και υποστηρίζω C++ logic για τον web remote connectivity client. Έχω εμπειρία σε REST APIs και μεθοδολογίες Agile/Scrum. Έχω υλοποιήσει και κάνει deploy το Job Trackr (React, Node.js, PostgreSQL), μαζί με μια σειρά από πανεπιστημιακά και προσωπικά έργα. Πτυχίο Πληροφορικής από το Οικονομικό Πανεπιστήμιο Αθηνών (8.9/10), με διπλωματική εργασία στη χρήση LLMs για τη δημιουργία αυτόματων ελέγχων αποδοχής λογισμικού.",
};

export const cvExperience: readonly ICvExperience[] = [
  {
    id: "teamviewer-intern",
    company: "TeamViewer",
    url: "https://www.teamviewer.com",
    role: {
      en: "Software Engineer Intern",
      el: "Software Engineer Intern",
    },
    period: {
      en: "Dec 2024 – Dec 2025",
      el: "Δεκ 2024 – Δεκ 2025",
    },
    highlights: {
      en: [
        "Developed and maintained features of the web remote connectivity client (web.teamviewer.com) with React 18, TypeScript 5, HTML/CSS and SQL.",
        "Investigated, debugged and refactored the clipboard sharing functionality, addressing issues across different remote session workflows.",
        "Brought desktop-client features to the web client, building React/TypeScript interfaces and supporting C++ logic.",
        "Built post-session notes, letting users write and save notes to their profile after a remote session.",
        "Migrated UI to the newer Fluent UI components, working closely with UX designers.",
        "Worked in an Agile/Scrum team with code reviews, using Git, Bitbucket and Jira.",
      ],
      el: [
        "Ανάπτυξη και συντήρηση features του web remote connectivity client (web.teamviewer.com) με React 18, TypeScript 5, HTML/CSS και SQL.",
        "Διερεύνηση, debugging και refactoring της λειτουργίας clipboard sharing, με επίλυση προβλημάτων σε διαφορετικά remote session workflows.",
        "Μεταφορά features του desktop client στον web client, με κατασκευή διεπαφών React/TypeScript και υποστήριξη C++ logic.",
        "Υλοποίηση post-session notes, ώστε οι χρήστες να γράφουν και να αποθηκεύουν σημειώσεις στο προφίλ τους μετά από ένα remote session.",
        "Migration του UI στα νεότερα components του Fluent UI, σε στενή συνεργασία με UX designers.",
        "Εργασία σε ομάδα Agile/Scrum με code reviews, χρησιμοποιώντας Git, Bitbucket και Jira.",
      ],
    },
  },
];

export const cvEducation: readonly ICvEducation[] = [
  {
    id: "aueb-bsc",
    url: "https://www.aueb.gr",
    institution: {
      en: "Athens University of Economics and Business (AUEB)",
      el: "Οικονομικό Πανεπιστήμιο Αθηνών (ΟΠΑ)",
    },
    degree: {
      en: "BSc in Computer Science",
      el: "Πτυχίο Πληροφορικής",
    },
    period: {
      en: "2020 – 2024",
      el: "2020 – 2024",
    },
    grade: {
      en: "8.9/10 (Excellent)",
      el: "8.9/10 (Άριστα)",
    },
    details: {
      en: [
        "Diploma thesis: Utilization of LLMs for the development of automated Software Acceptance Testing in Java.",
      ],
      el: [
        "Διπλωματική εργασία: Αξιοποίηση LLMs για την ανάπτυξη αυτόματων ελέγχων αποδοχής λογισμικού σε Java.",
      ],
    },
  },
];

export const cvSkillGroups: readonly ICvSkillGroup[] = [
  {
    id: "languages",
    category: {
      en: "Programming Languages",
      el: "Programming Languages",
    },
    items: {
      en: ["JavaScript", "TypeScript", "Java", "C++", "SQL", "HTML/CSS"],
      el: ["JavaScript", "TypeScript", "Java", "C++", "SQL", "HTML/CSS"],
    },
  },
  {
    id: "frontend",
    category: {
      en: "Frontend Development",
      el: "Frontend Development",
    },
    items: {
      en: [
        "React",
        "Redux Toolkit",
        "Material UI",
        "Fluent UI",
        "Responsive design",
      ],
      el: [
        "React",
        "Redux Toolkit",
        "Material UI",
        "Fluent UI",
        "Responsive design",
      ],
    },
  },
  {
    id: "backend-data",
    category: {
      en: "Backend Development and Data",
      el: "Backend Development and Data",
    },
    items: {
      en: ["Node.js", "Express", "REST APIs", "PostgreSQL", "OAuth 2.0"],
      el: ["Node.js", "Express", "REST APIs", "PostgreSQL", "OAuth 2.0"],
    },
  },
  {
    id: "testing-tools",
    category: {
      en: "Testing and developer tools",
      el: "Testing and developer tools",
    },
    items: {
      en: [
        "JUnit",
        "Cucumber",
        "Git",
        "GitHub",
        "GitLab",
        "Bitbucket",
        "Jira",
        "Vercel",
        "Postman",
      ],
      el: [
        "JUnit",
        "Cucumber",
        "Git",
        "GitHub",
        "GitLab",
        "Bitbucket",
        "Jira",
        "Vercel",
        "Postman",
      ],
    },
  },
  {
    id: "ai-llm",
    category: {
      en: "AI & LLM",
      el: "AI & LLM",
    },
    items: {
      en: [
        "LLM evaluation",
        "Prompt engineering (OpenCode Agent – Claude Code Docs)",
        "AI-assisted development",
      ],
      el: [
        "Αξιολόγηση LLMs",
        "Prompt engineering (OpenCode Agent – Claude Code Docs)",
        "AI-assisted development",
      ],
    },
  },
  {
    id: "ways-of-working",
    category: {
      en: "Ways of working",
      el: "Ways of working",
    },
    items: {
      en: ["Agile/Scrum", "BDD", "Code reviews"],
      el: ["Agile/Scrum", "BDD", "Code reviews"],
    },
  },
];

export const cvLanguages: readonly ICvLanguageEntry[] = [
  {
    id: "greek",
    language: {
      en: "Greek",
      el: "Ελληνικά",
    },
    proficiency: {
      en: "Native",
      el: "Μητρική",
    },
  },
  {
    id: "english",
    language: {
      en: "English",
      el: "Αγγλικά",
    },
    proficiency: {
      en: "C2 · Michigan Certificate of Proficiency (2018)",
      el: "C2 · Michigan Certificate of Proficiency (2018)",
    },
  },
];

export const cvAdditional: readonly ICvAdditionalEntry[] = [
  {
    id: "military-service",
    title: {
      en: "Military service",
      el: "Στρατιωτική θητεία",
    },
    description: {
      en: "Compulsory service, Hellenic Army · Feb 2026 – Oct 2026",
      el: "Υποχρεωτική στρατιωτική θητεία, Ελληνικός Στρατός · Φεβ 2026 – Οκτ 2026",
    },
  },
];
