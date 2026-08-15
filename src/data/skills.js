// Skills grouped by domain. `level` (0-100) drives the proficiency bar.
export const skillGroups = [
  {
    id: "backend",
    label: "Backend",
    file: "backend.php",
    items: [
      { name: "PHP", level: 90 },
      { name: "Laravel", level: 92 },
      { name: "REST API Development", level: 78 },
      { name: "Authentication & Authorization", level: 88 },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    file: "frontend.jsx",
    items: [
      { name: "React.js", level: 88 },
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 85 },
    ],
  },
  {
    id: "data",
    label: "Data & Infra",
    file: "infra.yaml",
    items: [
      { name: "MySQL", level: 88 },
      { name: "Git & GitHub", level: 75 },
      { name: "Linux", level: 82 },
      { name: "Postman", level: 60 },
    ],
  },
  {
    id: "practice",
    label: "Engineering Practice",
    file: "practice.md",
    items: [
      { name: "Clean Code", level: 90 },
      { name: "Problem Solving", level: 85 },
      { name: "Performance Optimization", level: 80 },
      { name: "Code Review", level: 82 },
    ],
  },
];
