import { Network, Radio, Activity, ShieldCheck, Server, Workflow } from 'lucide-react';

/**
 * Each item uses either a devicon class (`devicon`) or a lucide icon (`Icon`)
 * for concepts that have no brand logo.
 * Only skills already listed in the portfolio or used in its projects appear here.
 */
export const skillGroups = [
  {
    id: 'frontend', number: '01', title: 'Frontend Development', description: 'Interfaces & experiences',
    items: [
      { name: 'HTML5', devicon: 'devicon-html5-plain colored' },
      { name: 'CSS3', devicon: 'devicon-css3-plain colored' },
      { name: 'React.js', devicon: 'devicon-react-original colored' },
      // Icon fonts can't render Angular's gradient logo, so it gets its brand red explicitly.
      { name: 'Angular', devicon: 'devicon-angular-plain', color: '#dd0031' },
      { name: 'Tailwind CSS', devicon: 'devicon-tailwindcss-original colored' },
    ],
  },
  {
    id: 'backend', number: '02', title: 'Backend Development', description: 'Logic, services & APIs',
    items: [
      { name: 'Spring Boot', devicon: 'devicon-spring-original colored' },
      { name: 'Node.js', devicon: 'devicon-nodejs-plain colored' },
      { name: 'Express.js', devicon: 'devicon-express-original' },
      { name: 'REST APIs', Icon: Server },
      { name: 'JWT / Security', Icon: ShieldCheck },
    ],
  },
  {
    id: 'databases', number: '03', title: 'Databases', description: 'Storing & structuring data',
    items: [
      { name: 'MongoDB', devicon: 'devicon-mongodb-plain colored' },
      { name: 'MySQL', devicon: 'devicon-mysql-plain colored' },
    ],
  },
  {
    id: 'languages', number: '04', title: 'Programming Languages', description: 'The foundations I build with',
    items: [
      { name: 'Java', devicon: 'devicon-java-plain colored' },
      { name: 'JavaScript', devicon: 'devicon-javascript-plain colored' },
      { name: 'TypeScript', devicon: 'devicon-typescript-plain colored' },
      { name: 'Python', devicon: 'devicon-python-plain colored' },
    ],
  },
  {
    id: 'ai', number: '05', title: 'AI & Machine Learning', description: 'Data, insights & intelligence',
    items: [
      { name: 'Machine Learning', devicon: 'devicon-scikitlearn-plain colored' },
      { name: 'PCA & Clustering', devicon: 'devicon-numpy-plain colored' },
      { name: 'Ollama', devicon: 'devicon-ollama-plain' },
    ],
  },
  {
    id: 'networks', number: '06', title: 'Networks & Systems', description: 'Growing through my Teleinformatics engineering studies',
    learning: true,
    items: [
      { name: 'Communication technologies', Icon: Radio },
      { name: 'Computer networks', Icon: Network },
      { name: 'Real-time communication', Icon: Activity },
    ],
  },
  {
    id: 'tools', number: '07', title: 'Tools & Methodologies', description: 'Workflow & collaboration',
    wide: true,
    items: [
      { name: 'Git', devicon: 'devicon-git-plain colored' },
      { name: 'GitHub', devicon: 'devicon-github-original' },
      { name: 'VS Code', devicon: 'devicon-vscode-plain colored' },
      { name: 'Eclipse', devicon: 'devicon-eclipse-plain colored' },
      { name: 'UML', devicon: 'devicon-unifiedmodelinglanguage-plain' },
      { name: 'Scrum', Icon: Workflow },
    ],
  },
];

export const spokenLanguages = [
  ['Arabic', 'Native'], ['French', 'Advanced'], ['English', 'Advanced'], ['Turkish', 'Basic'],
];
