import type { IProject, ProjectId } from "@/types/project.types";

export const projects = [
  {
    id: "job-trackr",
    tier: "featured",
    name: {
      en: "Job Trackr",
      el: "Job Trackr",
    },
    shortName: {
      en: "Job Trackr",
      el: "Job Trackr",
    },
    context: {
      en: "Personal project · 2026",
      el: "Προσωπικό έργο · 2026",
    },
    stack: [
      "React",
      "TypeScript",
      "Material UI",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Passport.js",
      "Vercel",
    ],
    links: {
      github: "https://github.com/platias318/Job-trackr-personal-project",
      live: "https://www.jobtrackrproject.work",
    },
    text: {
      en: {
        tagline:
          "A full-stack web application, hosted on Vercel, for tracking job applications, interviews and offers.",
        summary:
          "Job Trackr is a deployed full-stack web app that keeps a job search in one place: application stages, follow-up dates, interviews, offers and supporting documents. It pairs a React and Material UI front end with an Express REST API and a Neon-hosted PostgreSQL database.",
        highlights: [
          "Built and deployed the product end to end with React 19, TypeScript, Vite and Material UI.",
          "Designed a REST API with Node.js and Express, storing data in PostgreSQL (Neon).",
          "Implemented Google sign-in with Passport.js OAuth 2.0 and email verification with Resend, hosted on Vercel.",
          "Centralised applications, stages, follow-up reminders and supporting documents in one dashboard.",
        ],
      },
      el: {
        tagline:
          "Μια full-stack web εφαρμογή, με hosting στο Vercel, για την παρακολούθηση αιτήσεων εργασίας, συνεντεύξεων και προσφορών.",
        summary:
          "Το Job Trackr είναι μια deployed full-stack web εφαρμογή που συγκεντρώνει όλη τη διαδικασία αναζήτησης εργασίας σε ένα σημείο: στάδια αιτήσεων, ημερομηνίες follow-up, συνεντεύξεις, προσφορές και συνοδευτικά έγγραφα. Συνδυάζει front end σε React και Material UI με REST API σε Express και βάση δεδομένων PostgreSQL στο Neon.",
        highlights: [
          "Υλοποίηση και deployment ολόκληρου του προϊόντος με React 19, TypeScript, Vite και Material UI.",
          "Σχεδιασμός REST API με Node.js και Express και αποθήκευση δεδομένων σε PostgreSQL (Neon).",
          "Υλοποίηση σύνδεσης με Google (OAuth 2.0 με Passport.js) και επαλήθευσης email με Resend, με hosting στο Vercel.",
          "Συγκέντρωση αιτήσεων, σταδίων, υπενθυμίσεων follow-up και συνοδευτικών εγγράφων σε ένα ενιαίο dashboard.",
        ],
      },
    },
  },
  {
    id: "llm-bdd-thesis",
    tier: "featured",
    name: {
      en: "LLMs for Automated Acceptance Testing",
      el: "LLMs για Αυτοματοποιημένους Ελέγχους Αποδοχής Λογισμικού",
    },
    shortName: {
      en: "LLM/BDD Thesis",
      el: "Διπλωματική LLM/BDD",
    },
    context: {
      en: "Diploma thesis · AUEB · 2024",
      el: "Διπλωματική εργασία · ΟΠΑ · 2024",
    },
    stack: ["Java", "Cucumber", "BDD", "Gherkin", "GPT-4o", "GitHub Copilot"],
    links: {
      github:
        "https://github.com/platias318/Thesis-Utilization-of-LLMs-for-the-Development-of-Automated-Software-Acceptance-Testing",
      pdf: {
        en: "thesis/Platias-Thesis-EN.pdf",
        el: "thesis/Platias-Thesis-EL.pdf",
      },
    },
    text: {
      en: {
        tagline:
          "How far can LLMs go in turning Gherkin scenarios into executable Cucumber step definitions?",
        summary:
          "My Bachelor thesis at AUEB evaluated GPT-3.5, GPT-4, GPT-4o and GitHub Copilot at generating Java Cucumber step definitions from Gherkin scenarios for a library system. A four-phase experiment tested how progressively richer context changes the quality of generated acceptance tests.",
        highlights: [
          "Evaluated GPT-3.5, GPT-4, GPT-4o and GitHub Copilot at generating Java Cucumber step definitions from Gherkin scenarios for a library system.",
          "Designed a four-phase experiment that gave the models progressively more context — scenarios, class names, properties and method signatures — scored against 13 criteria.",
          "Found that GPT-4o performed best, reaching up to 73% accepted step definitions with full context, compared with at most 35% with limited context.",
          "Showed that having models write the domain, data-access and service code first improved the results.",
        ],
      },
      el: {
        tagline:
          "Πόσο μακριά μπορούν να φτάσουν τα LLMs μετατρέποντας σενάρια Gherkin σε εκτελέσιμα Cucumber step definitions;",
        summary:
          "Η διπλωματική μου εργασία στο ΟΠΑ αξιολόγησε τα GPT-3.5, GPT-4, GPT-4o και GitHub Copilot στη δημιουργία Cucumber step definitions σε Java από σενάρια Gherkin για ένα σύστημα βιβλιοθήκης. Ένα πείραμα τεσσάρων φάσεων εξέτασε πώς το σταδιακά πλουσιότερο context επηρεάζει την ποιότητα των παραγόμενων ελέγχων αποδοχής.",
        highlights: [
          "Αξιολόγηση των GPT-3.5, GPT-4, GPT-4o και GitHub Copilot στη δημιουργία Cucumber step definitions σε Java από σενάρια Gherkin για ένα σύστημα βιβλιοθήκης.",
          "Σχεδιασμός πειράματος τεσσάρων φάσεων που έδινε στα μοντέλα σταδιακά περισσότερο context — σενάρια, ονόματα κλάσεων, properties και υπογραφές μεθόδων — με βαθμολόγηση σε 13 κριτήρια.",
          "Το GPT-4o είχε την καλύτερη απόδοση, φτάνοντας έως και 73% αποδεκτά step definitions με πλήρες context, έναντι το πολύ 35% με περιορισμένο context.",
          "Διαπιστώθηκε ότι τα μοντέλα είχαν καλύτερα αποτελέσματα όταν έγραφαν πρώτα κώδικα για το domain, το data access και τα services.",
        ],
      },
    },
  },
  {
    id: "restaurant-app",
    tier: "featured",
    name: {
      en: "Restaurant Smartphone Application",
      el: "Εφαρμογή Εστιατορίου για Smartphone",
    },
    shortName: {
      en: "Restaurant App",
      el: "Εφαρμογή Εστιατορίου",
    },
    context: {
      en: "University project · 2023",
      el: "Πανεπιστημιακό έργο · 2023",
    },
    stack: ["Java", "Android", "UML", "JUnit", "Gradle"],
    links: {
      github:
        "https://github.com/platias318/Restaurant-Smartphone-Application-Java",
    },
    text: {
      en: {
        tagline:
          "An Android platform that connects restaurant customers, chefs and owners through QR-code ordering.",
        summary:
          "An Android application that digitises the restaurant experience: customers scan a table QR code to browse the menu, order and pay from an e-wallet, chefs manage incoming orders, and owners follow revenue and order statistics. The system was modelled in UML and its domain logic implemented in Java with JUnit tests and coverage reports.",
        highlights: [
          "Designed the system with use-case, class, sequence and activity diagrams before implementation.",
          "Built customer, chef and owner flows: QR table ordering, order tracking and cancellation, chef status updates and e-wallet payments.",
          "Implemented the domain logic in Java against the UML model and validated it with JUnit tests and coverage reports.",
          "Produced owner analytics from stored orders, including monthly and yearly revenue, average spend and cancellation rate.",
        ],
      },
      el: {
        tagline:
          "Μια Android πλατφόρμα που συνδέει πελάτες, σεφ και ιδιοκτήτες εστιατορίου μέσω παραγγελιών με QR code.",
        summary:
          "Μια Android εφαρμογή που ψηφιοποιεί την εμπειρία του εστιατορίου: οι πελάτες σαρώνουν το QR code του τραπεζιού για να δουν το μενού, να παραγγείλουν και να πληρώσουν από το e-wallet, οι σεφ διαχειρίζονται τις παραγγελίες και οι ιδιοκτήτες παρακολουθούν έσοδα και στατιστικά. Το σύστημα μοντελοποιήθηκε σε UML και η λογική του υλοποιήθηκε σε Java με tests JUnit και coverage reports.",
        highlights: [
          "Σχεδιασμός του συστήματος με διαγράμματα use case, κλάσεων, ακολουθίας και δραστηριοτήτων πριν από την υλοποίηση.",
          "Υλοποίηση ροών για πελάτες, σεφ και ιδιοκτήτες: παραγγελία μέσω QR, παρακολούθηση και ακύρωση παραγγελίας, ενημέρωση κατάστασης από τον σεφ και πληρωμή μέσω e-wallet.",
          "Υλοποίηση της λογικής σε Java βάσει του μοντέλου UML και επαλήθευση με tests JUnit και coverage reports.",
          "Αναλυτικά στοιχεία για τον ιδιοκτήτη από τις αποθηκευμένες παραγγελίες, όπως μηνιαία και ετήσια έσοδα, μέση δαπάνη και ποσοστό ακυρώσεων.",
        ],
      },
    },
  },
  {
    id: "dungeon-escape",
    tier: "featured",
    name: {
      en: "Dungeon Escape",
      el: "Dungeon Escape",
    },
    shortName: {
      en: "Dungeon Escape",
      el: "Dungeon Escape",
    },
    context: {
      en: "University project · Unity & C#",
      el: "Πανεπιστημιακό έργο · Unity & C#",
    },
    stack: ["Unity", "C#"],
    links: {
      github: "https://github.com/platias318/Dungeon-Escape-Unity-Game",
    },
    text: {
      en: {
        tagline:
          "A dungeon-themed game where three stages each guard their own set of riddles.",
        summary:
          "Dungeon Escape is a dungeon-themed game built with the Unity engine and C#. It opens with a menu and runs through three main stages, each with a different set of riddles the player must solve to advance to the next round.",
        highlights: [
          "Built the game in Unity with C#, from the main menu through three playable stages.",
          "Designed each stage around a distinct set of riddles that unlock progression to the next round.",
          "Packaged a Windows build alongside the full Unity project.",
        ],
      },
      el: {
        tagline:
          "Ένα παιχνίδι με θέμα το dungeon, όπου τρία stages κρύβουν το καθένα τα δικά του riddles.",
        summary:
          "Το Dungeon Escape είναι ένα παιχνίδι με θέμα το dungeon, υλοποιημένο με Unity και C#. Ξεκινά με ένα μενού και περιλαμβάνει τρία κύρια stages, καθένα με διαφορετικό σύνολο από riddles που πρέπει να λύσει ο παίκτης για να προχωρήσει στο επόμενο round.",
        highlights: [
          "Κατασκευή του παιχνιδιού σε Unity με C#, από το κεντρικό μενού μέχρι τα τρία stages.",
          "Σχεδιασμός κάθε stage γύρω από ένα ξεχωριστό σύνολο από riddles που ξεκλειδώνουν τη μετάβαση στο επόμενο round.",
          "Πακετάρισμα ενός Windows build μαζί με το πλήρες project Unity.",
        ],
      },
    },
  },
  {
    id: "platform-runner",
    tier: "more",
    name: {
      en: "2.5D Platform Runner",
      el: "2.5D Platform Runner",
    },
    shortName: {
      en: "2.5D Platform Runner",
      el: "2.5D Platform Runner",
    },
    context: {
      en: "Computer Graphics course · 2-person team · Contributor",
      el: "Μάθημα Computer Graphics · 2-person team · Contributor",
    },
    stack: ["Unity", "C#", "Animation"],
    links: {
      github: "https://github.com/platias318/2.5D-Platform-Runner-Unity-Game",
    },
    text: {
      en: {
        tagline:
          "A 2.5D runner where a robot dodges enemies and traps across two stages.",
        summary:
          "A two-person Computer Graphics course project: a 2.5D platform runner developed in Unity with C#. The player controls a robot navigating a hazardous environment, avoiding enemies and traps across a menu and two main stages, with animated characters and straightforward movement controls. I contributed as one of the two team members.",
        highlights: [
          "Built a 2.5D platform runner in Unity and C# as a two-person Computer Graphics course project.",
          "Implemented movement and animation for the robot and its enemies.",
          "Designed a menu and two stages with enemies and environmental traps.",
          "Used the graphics and character assets provided by the course.",
        ],
      },
      el: {
        tagline:
          "Ένας 2.5D runner όπου ένα ρομπότ αποφεύγει enemies και traps σε δύο stages.",
        summary:
          "Ένα πανεπιστημιακό project δύο ατόμων για το μάθημα Computer Graphics: ένας 2.5D platform runner υλοποιημένος σε Unity με C#. Ο παίκτης ελέγχει ένα ρομπότ σε ένα επικίνδυνο περιβάλλον, αποφεύγοντας enemies και traps σε ένα μενού και δύο κύρια stages, με animation στους characters και απλούς controls κίνησης. Η δική μου συμβολή ήταν ως ένας από τους δύο συντελεστές της ομάδας.",
        highlights: [
          "Κατασκευή 2.5D platform runner σε Unity και C# ως project δύο ατόμων για το μάθημα Computer Graphics.",
          "Υλοποίηση κίνησης και animation για το ρομπότ και τους enemies.",
          "Σχεδιασμός μενού και δύο stages με enemies και traps περιβάλλοντος.",
          "Χρήση των γραφικών και των characters που δόθηκαν από το μάθημα.",
        ],
      },
    },
  },
  {
    id: "football-monopoly",
    tier: "more",
    name: {
      en: "Football Monopoly",
      el: "Football Monopoly",
    },
    shortName: {
      en: "Football Monopoly",
      el: "Football Monopoly",
    },
    context: {
      en: "University project · 2nd year · C++",
      el: "Πανεπιστημιακό έργο · 2ο έτος · C++",
    },
    stack: ["C++", "Object-Oriented Design", "2D Graphics"],
    links: {
      github: "https://github.com/platias318/Football-Monopoly-CPP",
    },
    text: {
      en: {
        tagline:
          "A football-flavoured take on Monopoly, written in C++ with object-oriented design.",
        summary:
          "A second-year university project: a simplified Monopoly-style board game with a football theme, built entirely in C++. The codebase is structured around multiple classes and uses an instructor-provided graphics library for its visuals.",
        highlights: [
          "Modelled the game's football-themed entities and rules as C++ classes.",
          "Implemented turn-based gameplay in the style of a simplified Monopoly.",
          "Rendered the board and game state with an instructor-provided graphics library.",
        ],
      },
      el: {
        tagline:
          "Μια εκδοχή του Monopoly με ποδοσφαιρικό θέμα, γραμμένη σε C++ με αντικειμενοστραφή σχεδίαση.",
        summary:
          "Ένα πανεπιστημιακό project του δεύτερου έτους: ένα απλοποιημένο επιτραπέζιο παιχνίδι τύπου Monopoly με ποδοσφαιρικό θέμα, γραμμένο εξ ολοκλήρου σε C++. Ο κώδικας οργανώνεται γύρω από πολλές κλάσεις και χρησιμοποιεί μια βιβλιοθήκη γραφικών του διδάσκοντα για την απεικόνιση.",
        highlights: [
          "Μοντελοποίηση των στοιχείων του παιχνιδιού και των κανόνων ως κλάσεις C++.",
          "Υλοποίηση παιχνιδιού με σειρά γύρων, σε στυλ απλοποιημένου Monopoly.",
          "Απεικόνιση του ταμπλό και της κατάστασης του παιχνιδιού με βιβλιοθήκη γραφικών του διδάσκοντα.",
        ],
      },
    },
  },
  {
    id: "ad-searcher",
    tier: "more",
    name: {
      en: "Ad Searcher",
      el: "Ad Searcher",
    },
    shortName: {
      en: "Ad Searcher",
      el: "Ad Searcher",
    },
    context: {
      en: "University project · 4th year · Web",
      el: "Πανεπιστημιακό έργο · 4ο έτος · Web",
    },
    stack: ["JavaScript", "HTML", "CSS", "Node.js", "Handlebars"],
    links: {
      github:
        "https://github.com/platias318/Ad-Searcher-Web-Application-Page-using-javascript-html-and-css",
    },
    text: {
      en: {
        tagline:
          "A dynamically refreshed ad-search web page backed by a small Node.js server.",
        summary:
          "A fourth-year university assignment: an ad-searching web application built with HTML, CSS and mostly vanilla JavaScript. The page refreshes its components dynamically by requesting data from a Node.js server built for the project, using Handlebars for templating and the Fetch API for requests.",
        highlights: [
          "Built a dynamically updating ad-search interface with vanilla JavaScript, HTML and CSS.",
          "Created a Node.js server to supply the listing data.",
          "Rendered results with Handlebars templates and fetched data through the Fetch API.",
        ],
      },
      el: {
        tagline:
          "Μια δυναμική ιστοσελίδα αναζήτησης αγγελιών με μικρό server σε Node.js.",
        summary:
          "Μια πανεπιστημιακή εργασία του τέταρτου έτους: μια web εφαρμογή αναζήτησης αγγελιών, υλοποιημένη με HTML, CSS και κυρίως vanilla JavaScript. Η σελίδα ανανεώνει δυναμικά τα στοιχεία της ζητώντας δεδομένα από έναν server Node.js που υλοποιήθηκε για το project, με Handlebars για τα templates και Fetch API για τα requests.",
        highlights: [
          "Κατασκευή δυναμικά ανανεούμενου interface αναζήτησης αγγελιών με vanilla JavaScript, HTML και CSS.",
          "Δημιουργία server Node.js για την παροχή των δεδομένων.",
          "Rendering αποτελεσμάτων με templates Handlebars και λήψη δεδομένων μέσω Fetch API.",
        ],
      },
    },
  },
  {
    id: "rubiks-cube-solver",
    tier: "more",
    name: {
      en: "Rubik's Cube Solver",
      el: "Rubik's Cube Solver",
    },
    shortName: {
      en: "Rubik's Cube Solver",
      el: "Rubik's Cube Solver",
    },
    context: {
      en: "University project · Java · Heuristic search",
      el: "Πανεπιστημιακό έργο · Java · Heuristic search",
    },
    stack: ["Java", "A* Search", "Heuristic Search", "OOP"],
    links: {
      github: "https://github.com/platias318/Rubiks-Cube-Heuristic-Solver-Java",
    },
    text: {
      en: {
        tagline:
          "A Rubik's Cube solver that applies A* search with custom heuristics.",
        summary:
          "A Java implementation of a Rubik's Cube solver built around A* search. Cube states generate twelve possible moves, and two heuristics estimate how far a state is from solved to guide the search, with both A* and A* with a closed set explored.",
        highlights: [
          "Modelled cube sides and states in Java with copy constructors, rotation moves and random scrambling.",
          "Implemented two heuristics: per-cube distance to the correct centre and misplaced-cube count divided by three.",
          "Built A* and A* with a closed set to search for solutions reaching one, two or three solved sides.",
          "Structured the solver around focused classes for faces, moves, scrambling and search.",
        ],
      },
      el: {
        tagline:
          "Ένας Rubik's Cube solver που εφαρμόζει A* search με custom heuristics.",
        summary:
          "Μια υλοποίηση σε Java ενός Rubik's Cube solver βασισμένου στο A* search. Τα states του κύβου παράγουν δώδεκα πιθανά moves και δύο heuristics εκτιμούν πόσο μακριά είναι ένα state από τη λύση, καθοδηγώντας την αναζήτηση· εξετάζονται τόσο ο A* όσο και ο A* με closed set.",
        highlights: [
          "Μοντελοποίηση των sides και states του κύβου σε Java με copy constructors, rotation moves και random scrambling.",
          "Υλοποίηση δύο heuristics: απόσταση κάθε κύβου από το σωστό κέντρο και πλήθος λάθος τοποθετημένων κύβων διά του τρία.",
          "Κατασκευή A* και A* με closed set για εύρεση λύσεων με μία, δύο ή τρεις solved sides.",
          "Οργάνωση του solver σε διακριτές classes για faces, moves, scrambling και search.",
        ],
      },
    },
  },
] as const satisfies readonly IProject[];

export const featuredProjects: readonly IProject[] = projects.filter(
  (project) => project.tier === "featured",
);

export const moreProjects: readonly IProject[] = projects.filter(
  (project) => project.tier === "more",
);

export const getProjectById = (id: ProjectId): IProject | undefined =>
  projects.find((project) => project.id === id);
