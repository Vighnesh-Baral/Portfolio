export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  details: string;
  tags: string[];
  visual: 'formula' | 'football';
  status: string;
};

export const projects: Project[] = [
  {
    number: '01',
    title: 'The Grand Prix Predictor',
    category: 'MOTORSPORT · MACHINE LEARNING',
    description:
      'An independent Formula 1 intelligence platform with staged Pole Predictor and Race Predictor workflows.',
    details:
      'Combines a React interface, FastAPI backend, historical session and race data, weather context, and machine learning workflows that respect the information available at each point in a Grand Prix weekend.',
    tags: ['Python', 'FastAPI', 'scikit-learn', 'XGBoost', 'Motorsport Data'],
    visual: 'formula',
    status: 'Featured project',
  },
  {
    number: '02',
    title: 'PitchIQ: Premier League Match Predictor',
    category: 'FOOTBALL · PREDICTIVE ANALYTICS',
    description:
      'A football intelligence platform for match, matchday and season-table forecasting.',
    details:
      'PitchIQ v2.5 uses a feature engine that prevents data leakage by using only information available before each match. Seven models with equal weights estimate home, draw and away probabilities, while a Monte Carlo table simulator projects the season.',
    tags: ['Python', 'Pandas', 'XGBoost', 'Elo Ratings', 'Dixon and Coles'],
    visual: 'football',
    status: 'Featured project',
  },
];

export const skillGroups = [
  {
    title: 'AI & Machine Learning',
    description: 'Working with data, features and predictive models.',
    skills: ['Machine Learning', 'Scikit-learn', 'Pandas', 'NumPy', 'Data Analysis'],
  },
  {
    title: 'Programming',
    description: 'Languages used to build and experiment.',
    skills: ['Python', 'JavaScript', 'TypeScript', 'C'],
  },
  {
    title: 'Software Development',
    description: 'Building interfaces, APIs and applications.',
    skills: ['React', 'FastAPI', 'HTML', 'CSS', 'REST APIs'],
  },
  {
    title: 'Tools & Creative Software',
    description: 'Development tools and visual production workflows.',
    skills: ['Git', 'GitHub', 'VS Code', 'Premiere Pro', 'After Effects', 'Photoshop', 'Illustrator', 'Blender'],
  },
];

export const creativeCategories = [
  {
    id: 'graphic-design',
    number: '01',
    title: 'Graphic Design',
    description: 'Visual systems, illustration and poster composition.',
    subcategories: ['Illustrator Artboards', 'Photoshop Posters'],
    visual: 'graphic',
  },
  {
    id: 'video-editing',
    number: '02',
    title: 'Video Editing',
    description: 'Rhythm, motion and visual storytelling.',
    subcategories: ['Typography', 'Mographs', 'Flow'],
    visual: 'motion',
  },
  {
    id: '3d-projects',
    number: '03',
    title: '3D Projects',
    description: '3D work, scenes and experiments.',
    subcategories: ['Blender', 'Unreal Engine'],
    visual: 'three-d',
  },
] as const;
