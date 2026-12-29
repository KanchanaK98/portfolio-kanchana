// Everything the site says lives here. Edit this file to update the portfolio.

export const person = {
  name: 'Kanchana Kariyawasam',
  now: 'Software Engineer at Geveo Australasia, Sri Lanka',
  email: 'kanchanakariyawasam98@gmail.com',
  cv: './Kanchana-Kariyawasam-CV.pdf',
  // icon: 24x24 path data from simpleicons.org, shown in the footer.
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kanchana-kariyawasam/', icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
    { label: 'GitHub', href: 'https://github.com/KanchanaK98', icon: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' },
    { label: 'Stack Overflow', href: 'https://stackoverflow.com/users/14951084/kanchana-kariyawasam', icon: 'M15.725 0l-1.72 1.277 6.39 8.588 1.716-1.277L15.725 0zm-3.94 3.418l-1.369 1.644 8.225 6.85 1.369-1.644-8.225-6.85zm-3.15 4.465l-.905 1.94 9.702 4.517.904-1.94-9.701-4.517zm-1.85 4.86l-.44 2.093 10.473 2.201.44-2.092-10.473-2.203zM1.89 15.47V24h19.19v-8.53h-2.133v6.397H4.021v-6.396H1.89zm4.265 2.133v2.13h10.66v-2.13H6.154Z' },
    { label: 'Medium', href: 'https://medium.com/@kanchanakariyawasam98', icon: 'M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z' },
  ],
}

export type Art = 'parking' | 'chain' | 'flow' | 'salary'
export type Project = { name: string; art: Art; when: string; where: string; text: string; points?: string[]; stack: string[] }

export const lead: Project = {
  name: 'Parking Enterprise Management System',
  art: 'parking',
  when: '2024 to present',
  where: 'By Duncan Solutions, built at Geveo Australasia',
  text: 'PEMS is a web application that brings parking management into one place, in line with Smart City initiatives.',
  points: ['Parking enforcement', 'Payment integration', 'Real-time data analytics'],
  stack: ['React', '.NET 6', '.NET 8', '.NET 10', 'Cosmos DB', 'Azure DevOps & Services'],
}

export const projects: Project[] = [
  {
    name: 'EverSync', art: 'chain', when: '2025', where: 'Codeathon at Geveo',
    text: 'A Web 3.0 project that checks whether a luxury product is authentic and transfers its ownership on the blockchain.',
    stack: ['XRPL Hooks', 'NFT', 'Web 3.0 authentication'],
  },
  {
    name: 'Flowchart grading system', art: 'flow', when: '2023 to 2024', where: 'Final-year research, as team leader',
    text: 'Reads the text in flowchart images with OCR, then compares structure and logic to grade each one against set criteria.',
    stack: ['OCR', 'Structure and logic matching'],
  },
  {
    name: 'APEX Salary', art: 'salary', when: '2022 to 2023', where: 'Geveo Australasia',
    text: 'A salary packaging system, mainly for car leasing and vehicle maintenance transactions.',
    stack: ['Vue', 'Flutter', '.NET 6', 'Azure SQL', 'Azure DevOps & Services'],
  },
]

export const alsoBuilt = [
  { name: 'MSP Web', href: 'https://www.moraspirit.com/', text: 'The official web application for university sports in Sri Lanka, run by MoraSpirit.', stack: 'Laravel, PHP, Bootstrap, MySQL', when: '2021 to 2023' },
  { name: 'MoraSpirit HR system', text: 'Handles HR activities and keeps member information for the organisation.', stack: 'Laravel, MySQL', when: '2022 to 2023' },
]

// Each new year, add it to fretYears. Positions on the fretboard are in years. Items the CV dates by year only fill whole years.
export const fretYears = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027]
export const tracks = [
  { name: 'B.Sc. (Hons) in Information Technology', dates: '2020 to 2024', from: 2020, to: 2025, kind: 'k-study' },
  { name: 'MSP Web, MoraSpirit', dates: '2021 to 2023', from: 2021, to: 2024, kind: 'k-uni' },
  { name: 'HR system, MoraSpirit', dates: '2022 to 2023', from: 2022, to: 2024, kind: 'k-uni' },
  { name: 'Trainee Software Engineer, Geveo', dates: 'Dec 2022 to Jul 2023', from: 2022 + 11 / 12, to: 2023 + 7 / 12, kind: 'k-work' },
  { name: 'Final-year research', dates: '2023 to 2024', from: 2023, to: 2025, kind: 'k-study' },
  { name: 'Software Engineer, Geveo', dates: 'Jul 2024 to present', from: 2024.5, to: fretYears.at(-1)! + 1, kind: 'k-work' },
] as const

export const job = {
  title: 'Software Engineer', where: 'Geveo Australasia (Pvt) Ltd',
  points: [
    'Build and maintain responsive web and mobile interfaces.',
    'Develop and deploy REST APIs, using Azure services to build solutions that scale.',
    'Upgraded .NET versions and Cosmos NuGet packages, and contributed to the Vue migration.'
  ],
}
export const leadership = [
  { role: 'Head of Web and Technology Pillar', where: 'MoraSpirit' },
  { role: 'Head of Web Pillar', where: 'ACM chapter, University of Moratuwa' },
  { role: 'Question moderator', where: 'HackMoral 2022, INTECS' },
]
export const talks = [
  { title: 'Supercharge Your Workflow with N8N', href: 'https://youtu.be/ZzdKGe6TLfA' },
  { title: 'MongoDB', href: 'https://youtu.be/fgO3hAJ0bXc' },
]

// "work" marks the tools listed under the Geveo role on the CV.
export const skills: { group: string; work: string[]; more: string[] }[] = [
  { group: 'Backend', work: ['C#', '.NET 6', '.NET 8'], more: ['Entity Framework Core', 'Node.js', 'Express', 'Spring Boot', 'Laravel', 'Java', 'C'] },
  { group: 'Frontend and mobile', work: ['React', 'TypeScript', 'Redux', 'Vue', 'Flutter'], more: ['React Native', 'JavaScript', 'Material UI', 'Bootstrap'] },
  { group: 'Cloud and delivery', work: ['Azure services', 'Azure DevOps'], more: ['Git', 'Heroku', 'cPanel'] },
  { group: 'Data', work: ['Cosmos DB', 'SQL'], more: ['SQL Server', 'MongoDB', 'MySQL'] },
  { group: 'AI and machine learning', work: [], more: ['Python', 'TensorFlow', 'Keras', 'NumPy', 'R', 'MATLAB', 'Groq LLM'] },
]

export const electives = ['Machine Learning and Pattern Recognition', 'Data Mining and Data Warehousing', 'Digital Image Processing', 'Advanced Database Management Systems', 'Cluster Computing']
