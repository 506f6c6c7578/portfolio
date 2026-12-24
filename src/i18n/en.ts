import type { fr } from "@/i18n/fr";

export const en: typeof fr = {
  languageName: "English version",
  ogLocale: "en_GB",
  a11y: {
    skipToContent: "Skip to content",
    mainNavigation: "Main navigation",
    menu: "Menu",
    home: "Home",
  },
  home: {
    title: "Paul Viandier | Offensive security & astrophysics",
    description:
      "Portfolio of Paul Viandier, training in offensive security: pentesting, red teaming and Active Directory. Projects, tools and a taste for astrophysics.",
  },
  hero: {
    titleLines: ["I look for flaws.", "And for stars."],
    intro:
      "Paul Viandier, 21. I'm training in offensive security, from pentesting to red teaming, by way of Active Directory. Astrophysics is my other field of exploration.",
  },
  sections: {
    projects: {
      label: "Projects",
      title: "Projects",
      description: "I build to understand, and the code is public.",
    },
    tools: {
      label: "Tools",
      title: "Toolbox",
      description: "The classics of the trade, from reconnaissance to post-exploitation. I know them, and I'm learning to master them.",
    },
    astrophysics: {
      label: "Astrophysics",
      title: "Astrophysics",
      description: "Two disciplines, one method.",
    },
  },
  projects: {
    portfolio: {
      name: "Portfolio",
      description:
        "The website you are browsing, designed as an application to defend: a strict security policy, a form verified on the server and no advertising trackers.",
    },
    sourceCode: "View the source code",
  },
  tools: {
    tryHackMe: "My TryHackMe profile",
    categories: {
      activeDirectory: "Active Directory",
      commandControl: "Command & Control",
      dataAnalysis: "Encoding and analysis",
      environment: "Environment",
      exploitation: "Exploitation",
      fuzzing: "Web fuzzing",
      interception: "Network interception",
      networkScan: "Network scanning",
      osint: "OSINT",
      passwords: "Passwords",
      pivoting: "Pivoting",
      remoteAccess: "Remote access",
      reverseEngineering: "Reverse engineering",
      trafficAnalysis: "Traffic analysis",
      vulnerabilityScan: "Vulnerability scanning",
      webTesting: "Web testing",
      wireless: "Wireless networks",
      wordlists: "Wordlists",
    },
  },
  writeups: {
    label: "Write-ups",
    metaTitle: "Write-ups | Paul Viandier",
    metaDescription:
      "Offensive security write-ups by Paul Viandier: Active Directory, web, privilege escalation and research.",
    title: "Write-ups",
    description: "The approach matters as much as the result: every step is explained.",
    filter: "Filter by category",
    all: "All",
    categories: {
      "active-directory": "Active Directory",
      web: "Web",
      privesc: "PrivEsc",
      research: "Research",
    },
    difficulties: { easy: "Easy", medium: "Medium", hard: "Hard", insane: "Insane" },
    readingTime: "min read",
    tableOfContents: "Contents",
    closeTableOfContents: "Close contents",
    back: "All write-ups",
    copyCode: "Copy code",
    codeCopied: "Code copied",
  },
  astrophysics: {
    paragraphs: [
      "We will never touch the stars we study. We understand them through their light: a variation, a shift, an absence.",
      "A computer system can be read the same way, through its responses, its delays and its traces. Both call for patient observation, and for knowing when to let go of a wrong hypothesis.",
    ],
    decodedHandle: "Pollux, the brightest star in Gemini",
    map: "Map of the Gemini constellation, with Pollux highlighted",
  },
  contact: {
    label: "Contact",
    action: "Contact me",
    bannerTitle: "Shall we talk?",
    bannerDescription: "An opportunity, a project, a simple question? I read every message.",
    channels: {
      email: "Email",
      github: "My projects and their code",
      tryHackMe: "My learning path",
    },
    metaTitle: "Contact | Paul Viandier",
    metaDescription:
      "Contact Paul Viandier by form or email about a question, a project or an opportunity in cybersecurity.",
    title: "Get in touch",
    intro:
      "An opportunity, a project, a technical question? A few lines are enough, I will reply by email.",
    fields: {
      name: { label: "Name", error: "Enter your name (2 to 80 characters)." },
      email: { label: "Email address", error: "Enter a valid email address." },
      subject: { label: "Subject", error: "Enter a subject (3 to 120 characters)." },
      message: { label: "Message", error: "Write a message of 20 to 4000 characters." },
    },
    submit: "Send message",
    privacy: "Your details are only used to reply to you.",
    privacyLink: "Learn more",
    captchaError: "The anti-bot check failed. Complete it and try again.",
    sendError: "Your message could not be sent. Try again or email me directly.",
    successTitle: "Message sent",
    successDescription: "Thank you for your message. I will reply as soon as possible.",
    noScript: "This form requires JavaScript. You can also email me directly.",
  },
  updatedAt: "Last updated:",
  notFound: {
    metaTitle: "Page not found | Paul Viandier",
    title: "Nothing to observe here",
    description: "This page does not exist or has moved.",
    action: "Back to home",
  },
  footer: { sourceCode: "Source code", legal: "Legal notice", privacy: "Privacy" },
};
