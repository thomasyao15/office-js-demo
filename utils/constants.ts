export const ANIMATION_SPEED = 10; // milliseconds per character

export const REQUIREMENTS = [
  {
    id: "doc-length",
    label: "Document Length",
    target: "Max 4 pages",
    shouldPass: true,
  },
  {
    id: "heading-numbering",
    label: "Heading Numbering",
    target: "Proper format (1.0, 1.1, 2.0)",
    shouldPass: true,
  },
  {
    id: "editor-score",
    label: "Editor Score",
    target: "> 85",
    shouldPass: false, // Intentionally fails
  },
  {
    id: "executive-summary",
    label: "Executive Summary",
    target: "Present",
    shouldPass: true,
  },
  {
    id: "clear-recommendations",
    label: "Clear Recommendations",
    target: "Defined",
    shouldPass: true,
  },
];

export const CHECKLIST_ANIMATION_DELAY = 800; // milliseconds between checklist items
