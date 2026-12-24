export const siteConfig = {
  name: "Konstantinos Platias",
  initials: "KP",
  url: "https://platias318.github.io",
  email: "platiaskostas318@gmail.com",
  phone: {
    display: "+30 698 226 2680",
    href: "tel:+306982262680",
  },
  github: "https://github.com/platias318",
  githubHandle: "@platias318",
  linkedin:
    "https://www.linkedin.com/in/konstantinos-platias-310a65252/",
  cv: {
    path: "/cv/Konstantinos-Platias-CV.pdf",
    downloadFileName: "Konstantinos Platias CV.pdf",
  },
  repository: "https://github.com/platias318/platias318.github.io",
} as const;

export const toPublicUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
