import CheckIcon from "@/shared/assets/services/check.svg?react";

export const servicesData = [
  {
    id: "1",
    name: "Free consultation",
    price: "0$ / Free",
    capabilities: [
      {
        title: "Assistance in selecting development technologies",
        icon: <CheckIcon />,
      },
      {
        title: "Asynchronous review of your current website or existing work",
        icon: <CheckIcon />,
      },
      {
        title: "3–5 quick-win growth opportunities: UI, SEO, frontend, backend",
        icon: <CheckIcon />,
      },
      { title: "A concise post-consultation action plan", icon: <CheckIcon /> },
      {
        title: "Answers to questions regarding your current project",
        icon: <CheckIcon />,
      },
    ],
  },
  {
    id: "2",
    name: "Express audit",
    price: "From 100$",

    capabilities: [
      {
        title: "UX/UI analysis of key pages",
        icon: <CheckIcon />,
      },
      {
        title: "Frontend/backend check",
        icon: <CheckIcon />,
      },
      {
        title: "Analysis of website structure and loading speed check",
        icon: <CheckIcon />,
      },
      {
        title: "List of revisions: critical / important / nice-to-have",
        icon: <CheckIcon />,
      },
      {
        title: "7 days for follow-up questions regarding the report",
        icon: <CheckIcon />,
      },
    ],
  },
  {
    id: "3",
    name: "Monthly contract",
    price: "From 2500$",

    capabilities: [
      {
        title: "20/40 hours of remote work per month",
        icon: <CheckIcon />,
      },
      {
        title: "Monthly work plan + prioritized task queue",
        icon: <CheckIcon />,
      },
      {
        title:
          "UI/UX, SEO, frontend, backend — within the scope of agreed-upon tasks",
        icon: <CheckIcon />,
      },
      { title: "Weekly status and communication", icon: <CheckIcon /> },
      {
        title: "Report on work completed at the end of the month",
        icon: <CheckIcon />,
      },
    ],
  },
  {
    id: "4",
    name: "Project work",
    price: "From 1000$",

    capabilities: [
      {
        title: "Contract and definition of project scope",
        icon: <CheckIcon />,
      },
      {
        title:
          "UI design/logo/SEO optimization/frontend/backend — as per the technical specifications (TOR)",
        icon: <CheckIcon />,
      },
      {
        title: "Project plan and milestones",
        icon: <CheckIcon />,
      },
      {
        title: "30-day warranty for fixing technical bugs after launch",
        icon: <CheckIcon />,
      },
      {
        title: "Minimum 2 rounds of edits",
        icon: <CheckIcon />,
      },
    ],
  },
];
