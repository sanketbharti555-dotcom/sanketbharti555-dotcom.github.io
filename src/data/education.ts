export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score?: string;
  highlights: string[];
  academicProjects?: { title: string; summary: string }[];
}

export const educationList: EducationItem[] = [
  {
    id: 'be-civil',
    degree: 'Bachelor of Engineering (B.E.) (Hons.) — Civil Engineering',
    institution: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal (GIIT, Gwalior)',
    location: 'Gwalior / Bhopal, Madhya Pradesh',
    period: '2016 – 2020',
    score: 'CGPA: 7.77 / 10',
    highlights: [
      'Core coursework in Structural Analysis, Soil Mechanics, Highway Engineering, Engineering Surveying, and Project Planning.',
      'Completed rural road construction and QA/QC field training with MPRRDA.',
      'Appeared for GATE 2020 in Civil Engineering.',
    ],
    academicProjects: [
      {
        title: 'Major Project: Soil Engineering Analysis & Subgrade Stabilization',
        summary:
          'Conducted CBR, Atterberg limits, and Proctor compaction testing to evaluate soil bearing capacity and subgrade stabilization approaches.',
      },
      {
        title: 'Minor Project: Highway Geometric Design & Traffic Flow Study',
        summary:
          'Performed alignment design, sight-distance calculations, and pavement thickness estimation referencing IRC standards.',
      },
    ],
  },
  {
    id: 'senior-secondary',
    degree: 'Senior Secondary (Class XII) — Science Stream',
    institution: 'Govt. H.S.S. Malanpur, Bhind (MP Board)',
    location: 'Malanpur, Bhind, Madhya Pradesh',
    period: '2016',
    highlights: [
      'Physics, Chemistry, and Mathematics foundation supporting analytical reasoning and engineering studies.',
    ],
  },
  {
    id: 'secondary',
    degree: 'Secondary (Class X)',
    institution: 'Govt. H.S.S. Malanpur, Bhind (MP Board)',
    location: 'Malanpur, Bhind, Madhya Pradesh',
    period: '2014',
    score: '78.00%',
    highlights: ['Strong foundational performance across Mathematics and Science.'],
  },
];
