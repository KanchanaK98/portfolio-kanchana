// Everything the site says lives here. Edit this file to update the portfolio.

export const person = {
  name: 'Kanchana Kariyawasam',
  now: 'Software Engineer at Geveo Australasia, Sri Lanka',
  email: 'kanchanakariyawasam98@gmail.com',
  cv: './Kanchana-Kariyawasam-CV.pdf',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kanchana-kariyawasam/' },
    { label: 'GitHub', href: 'https://github.com/KanchanaK98' },
    { label: 'Stack Overflow', href: 'https://stackoverflow.com/users/14951084/kanchana-kariyawasam' },
    { label: 'Medium', href: 'https://medium.com/@kanchanakariyawasam98' },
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
