// Public CV content, edited for the web: no phone number, and only published work.
// Add a paper to `publications` only once it is published.

export type Entry = {
  period: string;
  title: string;
  org?: string;
  detail?: string;
  bullets?: string[];
};

export const education: Entry[] = [
  {
    period: 'Aug. 2025 – 2026 (expected)',
    title: 'M.Sc. in Chemistry',
    org: 'Chulalongkorn University, Bangkok, Thailand',
  },
  {
    period: 'Aug. 2021 – May 2025',
    title: 'B.Sc. in Chemistry',
    org: 'Chulalongkorn University, Bangkok, Thailand',
    detail: 'Honors Program · GPA 3.98/4.00 (First Class Honors)',
  },
];

export const research: Entry[] = [
  {
    period: 'Sep. 2024 – Present',
    title: 'Student Researcher',
    org: 'Department of Chemistry, Chulalongkorn University, Bangkok, Thailand',
    detail: 'Advisor: Dr. Nattapong Paiboonvorachat',
    bullets: [
      'Thesis research on modes of molecular motion derived from the expanded moment of inertia tensor (EMIT), and how they compare with conventional normal modes.',
    ],
  },
  {
    period: 'Jul. 2024 – Aug. 2024',
    title: 'Research Intern',
    org: 'International Internship Pilot Program (IIPP), Department of Chemistry, National Tsing Hua University, Hsinchu, Taiwan',
    detail: 'Advisor: Dr. Tzu-Hsiung Yang',
    bullets: [
      'Developed a transfer-learning neural network that predicts half-wave potentials of transition-metal complexes from ligand latent variables of a semi-supervised variational autoencoder, as part of an inverse-design workflow.',
      'Prepared electrochemical and structural data, trained and tuned the model with k-fold cross-validation, and extended it with solvent descriptors and residual connections.',
    ],
  },
  {
    period: 'Jan. 2023 – May 2024',
    title: 'Undergraduate Researcher',
    org: 'Undergraduate Honors Program, Chulalongkorn University, Bangkok, Thailand',
    detail: 'Advisor: Dr. Nattapong Paiboonvorachat',
    bullets: [
      'Individual Study I: compared methods that describe vibrational modes of molecules in the condensed phase, from theoretical and computational perspectives.',
      'Undergraduate Research Project I: developed characteristic parameters for classifying the vibrational modes of molecules.',
      'Individual Study II: reviewed the formulation and algorithm of the expanded moment of inertia tensor (EMIT).',
    ],
  },
  {
    period: 'Jun. 2022 – Jul. 2022',
    title: 'Undergraduate Research Trainee',
    org: 'Summer Chemist Training Program, Chulalongkorn University, Bangkok, Thailand',
    detail: 'Advisor: Dr. Nattapong Paiboonvorachat',
    bullets: [
      'Computed vibrational modes of molecules with Gaussian on Linux and converted the output into structured data.',
      'Reviewed the literature on classifying vibrational modes.',
    ],
  },
];

export const awards: Entry[] = [
  { period: '2025', title: 'First Prize in Physical Science and Mathematics, Hitachi Trophy, Science Forum: Final Day' },
  { period: '2025', title: 'Outstanding Presentation Award, Chem Senior Project Exhibition' },
  { period: '2025', title: 'Student Award for Contributions to the Department of Chemistry, Academic Year 2024' },
  { period: '2024', title: 'Student Award for Contributions to the Department of Chemistry, Academic Year 2023' },
  { period: '2024', title: 'Scholarship, International Internship Pilot Program (IIPP), Taiwan' },
  { period: '2022 – Present', title: 'Scholarship for Undergraduate Students in the Honors Program' },
  { period: '2021 – 2025', title: 'Scholarship under the Academic Olympiad Project' },
  { period: '2019', title: 'Silver Medal, 15th Thailand Chemistry Olympiad (TChO)' },
  { period: '2018 – 2021', title: 'Princess Chulabhorn Science High School Scholarship' },
];

// Published papers only. Example:
// { authors: 'Auvichien, C.; ...', title: '...', venue: 'J. Chem. Phys.', year: 2027, doi: '10.xxxx/...' }
export const publications: {
  authors: string;
  title: string;
  venue: string;
  year: number;
  doi?: string;
  url?: string;
}[] = [];

export const talks: { title: string; event: string; place: string; date: string; award?: string }[] = [
  {
    title: 'Investigating Modes of Molecular Motion Derived from Expanded Moment of Inertia Tensor',
    event: 'Hitachi Trophy Competition, Science Forum: Final Day',
    place: 'Chulalongkorn University, Bangkok, Thailand',
    date: 'May 2025',
    award: 'First Prize in Physical Science and Mathematics',
  },
  {
    title: 'Investigating Modes of Molecular Motion Derived from Expanded Moment of Inertia Tensor',
    event: 'Chem Senior Project Exhibition, Academic Year 2024',
    place: 'Chulalongkorn University, Bangkok, Thailand',
    date: 'May 2025',
    award: 'Outstanding Presentation Award',
  },
  {
    title: 'Expanded Moment of Inertia Tensor: Formulation and Algorithm for Computing Modes of Motion',
    event: 'Individual Study II',
    place: 'Chulalongkorn University, Bangkok, Thailand',
    date: 'May 2024',
  },
  {
    title: 'Developing Characteristic Parameters to Classify Vibrational Modes of Molecules',
    event: 'The 16th Eurasia Conference on Chemical Science (EuAsC2S-16)',
    place: 'Bangkok, Thailand',
    date: 'Dec. 2023',
  },
  {
    title: 'Investigation of Various Methods Depicting Vibrational Modes for Molecular Motion',
    event: 'Individual Study I',
    place: 'Chulalongkorn University, Bangkok, Thailand',
    date: 'May 2023',
  },
];

export const workshops: { title: string; detail: string; date: string }[] = [
  {
    title:
      'From Atoms to Systems: Unveiling the World of Matter with Quantum Chemistry and Statistical Mechanics',
    detail:
      'Prof. Norio Yoshida and Prof. Hisashi Okumura · Molecular and Materials Science Academy (MMSA), Kasetsart University, Bangkok, Thailand',
    date: 'Oct. 2024',
  },
];

export const teaching = {
  ta: [
    { code: '2302111', name: 'General Chemistry I' },
    { code: '2302112', name: 'General Chemistry II' },
    { code: '2302113', name: 'General Chemistry Laboratory' },
    { code: '2302115', name: 'General Chemistry Laboratory I' },
    { code: '2302172', name: 'Chemistry Laboratory for Health Science' },
    { code: '2302491', name: 'Professional Training' },
  ],
  olympiad: ['Preparatory Problem Class for the International Chemistry Olympiad (IChO) 2026'],
};

export const outreach: Entry[] = [
  {
    period: 'Aug. 2025',
    title: 'Workshop Assistant',
    org: 'International Chemistry Workshop, Department of Chemistry, CU',
    bullets: [
      'Assisted group discussions, coordinating hands-on activities, student engagement and technical preparation.',
    ],
  },
  {
    period: 'Dec. 2024',
    title: 'Booth Staff',
    org: 'Night Museum at Chula, Faculty of Science, CU',
    bullets: [
      'Created an infographic on the light spectrum and used a spectroscope to explain light absorption and emission to visitors.',
    ],
  },
  {
    period: 'Nov. 2024',
    title: 'Member of Academic Team',
    org: '12th Chem Challenge, Department of Chemistry, CU',
    bullets: ['Supervised core members, wrote theoretical problems, invigilated practical exams and marked scores.'],
  },
  {
    period: 'Nov. 2023',
    title: 'Head of Academic Team',
    org: '11th Chem Challenge, Department of Chemistry, CU',
    bullets: [
      'Designed the competition format: theoretical and practical exams and a special lecture by a faculty member.',
      'Managed the team, documents, practical-exam arrangements and marking criteria, and coordinated with the organizing team.',
    ],
  },
  {
    period: 'Aug. 2023',
    title: 'Head of Lab Team',
    org: 'Chem CU Mobile Lab, Klaeng Wittayasathaworn School, Rayong, Thailand',
    bullets: [
      'Designed green-chemistry experiments using household chemicals.',
      'Managed lab manuals, transport of chemicals and instruments, and overall content.',
    ],
  },
  {
    period: 'Apr. 2023',
    title: 'Head of Workshop Team',
    org: 'Chem CU Open House, Faculty of Science, CU',
    bullets: [
      'Designed a workshop of small chemistry experiments built around a forensic story.',
      'Managed the action plan, experimental setup and staff roles.',
    ],
  },
  {
    period: 'Dec. 2022',
    title: 'Head of Chemistry Booths & Lab Instructor',
    org: 'Chem CU Camp, Department of Chemistry, CU',
    bullets: [
      'Managed the format and content of each booth.',
      'Ran the physical chemistry booth, including a humorous video introducing the field to high-school students, and a small chemical-kinetics experiment.',
    ],
  },
  {
    period: 'Feb. 2022',
    title: 'Member of Academic Team',
    org: '10th Chem Challenge, Department of Chemistry, CU',
    bullets: ['Wrote high-school chemistry problems, formatted exam documents, and invigilated and marked the practical exam.'],
  },
];

export const skills: { area: string; items: string }[] = [
  { area: 'Computational chemistry', items: 'Linux, Gaussian, Open Babel, RDKit, CSD Python API' },
  { area: 'Data analysis', items: 'Python (NumPy, pandas, Matplotlib), Excel (tables, pivot, XLOOKUP, arrays)' },
  { area: 'Machine learning', items: 'PyTorch: neural networks, transfer learning, variational autoencoders' },
  { area: 'Languages', items: 'Thai (native), English (proficient, IELTS 7.5)' },
];
