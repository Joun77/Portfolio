export type Degree = {
  icon: 'GraduationCap' | 'Languages'
  field: string
  institution: string
  focus: string
  description: string
  logo?: string
}

export const degrees: Degree[] = [
  {
    icon: 'GraduationCap',
    field: 'Faculty of Engineering',
    institution: 'National University of Laos (NUOL)',
    focus: 'Engineering',
    description:
      'Rigorous technical foundation in engineering principles, problem-solving, and systems thinking.',
    logo: '/uploads/university_logo.png',
  },
  {
    icon: 'Languages',
    field: 'Business English',
    institution: 'Rattana Institute',
    focus: 'Business',
    description:
      'Commercial communication, professional English, and the business acumen to turn ideas into value.',
  },
]
