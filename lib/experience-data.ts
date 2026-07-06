export type Badge = 'Full-time' | 'Part-time' | 'Freelance' | 'Volunteering'

export const badgeStyles: Record<Badge, string> = {
  'Full-time': 'bg-foreground text-background',
  'Part-time': 'bg-secondary text-secondary-foreground border border-border',
  Freelance: 'border border-border text-foreground',
  Volunteering: 'bg-muted text-foreground',
}

export type Role = {
  badge: Badge
  title: string
  org: string
  date: string
  points: string[]
  logo?: string
}

export const roles: Role[] = [
  {
    "badge": "Full-time",
    "title": "Engineering Associate",
    "org": "Regional Infrastructure Group",
    "date": "2023 — Present",
    "points": [
      "Support the design and review of technical systems across multiple field projects.",
      "Translate engineering requirements into clear documentation for business stakeholders.",
      "Coordinate between technical teams and clients to keep delivery on schedule."
    ],
    "logo": "/uploads/company_logo.png"
  },
  {
    "badge": "Freelance",
    "title": "Graphic & Video Editor",
    "org": "Independent Creative Practice",
    "date": "2022 — Present",
    "points": [
      "Produce brand visuals, social graphics, and promotional video edits for small businesses.",
      "Manage projects end-to-end — from brief and concept to final delivery.",
      "Blend engineering precision with a creative eye for clean, modern design."
    ]
  },
  {
    "badge": "Volunteering",
    "title": "Student Program Coordinator",
    "org": "University Engineering Society",
    "date": "2021 — 2023",
    "points": [
      "Organized workshops and peer-learning sessions for junior engineering students.",
      "Prepared bilingual materials in Lao and English to broaden accessibility.",
      "Led a small volunteer team to run campus technical events."
    ]
  },
  {
    "badge": "Freelance",
    "title": "Business English Tutor",
    "org": "Private & Group Sessions",
    "date": "2020 — 2022",
    "points": [
      "Taught professional communication and business writing to working adults.",
      "Designed practical, conversation-first lesson plans tailored to each learner."
    ]
  }
]
