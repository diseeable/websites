export interface Course {
  slug: string
  title: string
  subtitle: string
  description: string
  instructor: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  duration: string
  students: number
  rating: number
  price: number
  topics: string[]
  modules: { title: string; lessons: string[] }[]
}

export const courses: Course[] = [
  {
    slug: 'design-fundamentals',
    title: 'Design Fundamentals',
    subtitle: 'Master the core principles of visual design',
    description: 'Build a rock-solid foundation in visual design. From colour theory and typography to grid systems and composition, this course equips you with the mental models that professional designers use every day. By the end, you will have a portfolio-ready project and the vocabulary to critique and improve any design.',
    instructor: 'Maya Chen',
    level: 'Beginner',
    duration: '8 hours',
    students: 1842,
    rating: 4.9,
    price: 149,
    topics: ['Colour Theory', 'Typography', 'Grid Systems', 'Composition', 'Visual Hierarchy', 'White Space'],
    modules: [
      {
        title: 'The Language of Design',
        lessons: [
          'What makes a design work',
          'The seven principles of design',
          'How to develop a critical eye',
          'Tools and setup',
        ],
      },
      {
        title: 'Colour Theory in Practice',
        lessons: [
          'The colour wheel and harmony',
          'Psychology of colour',
          'Building a palette from scratch',
          'Colour accessibility and contrast',
        ],
      },
      {
        title: 'Typography Essentials',
        lessons: [
          'Anatomy of a typeface',
          'Pairing fonts confidently',
          'Hierarchy and scale',
          'Setting type for readability',
        ],
      },
      {
        title: 'Layout and Composition',
        lessons: [
          'The 12-column grid',
          'Alignment and proximity',
          'Negative space as a design element',
          'Responsive layout thinking',
        ],
      },
      {
        title: 'Final Project',
        lessons: [
          'Brief: design a landing page',
          'Feedback and iteration',
          'Presenting your work',
        ],
      },
    ],
  },
  {
    slug: 'brand-strategy',
    title: 'Brand Strategy',
    subtitle: 'Build brands that people believe in',
    description: 'Go beyond logos and colour palettes. This course teaches you the strategic thinking behind the world\'s most recognisable brands — how they define their positioning, craft their voice, and create emotional connections with audiences. You will leave with a complete brand strategy document for a real or hypothetical company.',
    instructor: 'James Okafor',
    level: 'Intermediate',
    duration: '10 hours',
    students: 1203,
    rating: 4.8,
    price: 199,
    topics: ['Brand Positioning', 'Audience Research', 'Brand Voice', 'Visual Identity', 'Brand Storytelling', 'Competitor Analysis'],
    modules: [
      {
        title: 'What Is a Brand?',
        lessons: [
          'Brand vs. identity vs. logo',
          'The brand pyramid',
          'Case study: brands that endure',
          'Audit: where does your brand stand?',
        ],
      },
      {
        title: 'Audience and Positioning',
        lessons: [
          'Building customer archetypes',
          'Jobs-to-be-done framework',
          'Competitive mapping',
          'Finding your white space',
        ],
      },
      {
        title: 'Brand Voice and Messaging',
        lessons: [
          'Defining tone of voice',
          'Writing your brand manifesto',
          'Messaging hierarchy',
          'Consistency across channels',
        ],
      },
      {
        title: 'Visual Identity System',
        lessons: [
          'Logo strategy and usage',
          'Typography as brand',
          'Colour system and application',
          'Building a brand guidelines document',
        ],
      },
      {
        title: 'Brand in the Real World',
        lessons: [
          'Social media brand application',
          'Brand storytelling through content',
          'Measuring brand health',
          'Final strategy presentation',
        ],
      },
    ],
  },
  {
    slug: 'content-creation',
    title: 'Content Creation',
    subtitle: 'Create content that earns attention and drives growth',
    description: 'Learn to plan, produce, and distribute content that actually reaches people. From writing that converts to video scripts that hold attention, this course covers the full content creation workflow — strategy, production, editing, and distribution. Perfect for creators, marketers, and founders who want to build an audience.',
    instructor: 'Sofia Reyes',
    level: 'Beginner',
    duration: '7 hours',
    students: 2561,
    rating: 4.9,
    price: 129,
    topics: ['Content Strategy', 'Writing', 'Video Scripting', 'SEO Basics', 'Social Media', 'Content Calendar'],
    modules: [
      {
        title: 'Content Strategy First',
        lessons: [
          'Why most content fails',
          'Defining your content pillars',
          'Audience and platform fit',
          'Building a 90-day content plan',
        ],
      },
      {
        title: 'Writing That Connects',
        lessons: [
          'The anatomy of a great hook',
          'Writing for scanners',
          'Storytelling frameworks (PAS, AIDA)',
          'Editing for clarity and brevity',
        ],
      },
      {
        title: 'Video and Visual Content',
        lessons: [
          'Scripting for short-form video',
          'Filming with your phone',
          'Basic editing workflow',
          'Thumbnails and visual hooks',
        ],
      },
      {
        title: 'Distribution and Growth',
        lessons: [
          'Organic reach strategies',
          'SEO fundamentals for content',
          'Repurposing content across platforms',
          'Building an email list from content',
        ],
      },
      {
        title: 'Analytics and Iteration',
        lessons: [
          'Which metrics actually matter',
          'A/B testing your content',
          'Building a feedback loop',
          'Scaling what works',
        ],
      },
    ],
  },
  {
    slug: 'typography-mastery',
    title: 'Typography Mastery',
    subtitle: 'Command type like a professional typographer',
    description: 'Typography is the single most powerful tool in a designer\'s toolkit — and the most misunderstood. This advanced course dives deep into the history, theory, and craft of type. From micro-typography and OpenType features to complex editorial layouts, you will develop an eye for type that sets your work apart.',
    instructor: 'Maya Chen',
    level: 'Advanced',
    duration: '12 hours',
    students: 876,
    rating: 5.0,
    price: 249,
    topics: ['Type Anatomy', 'Optical Sizing', 'OpenType Features', 'Editorial Layouts', 'Custom Lettering', 'Variable Fonts'],
    modules: [
      {
        title: 'Type History and Classification',
        lessons: [
          'From Gutenberg to the web',
          'Type classification systems',
          'Reading type critically',
          'The anatomy of a glyph',
        ],
      },
      {
        title: 'Micro-Typography',
        lessons: [
          'Kerning, tracking, and leading',
          'Optical margin alignment',
          'Ligatures and alternate glyphs',
          'OpenType features in practice',
        ],
      },
      {
        title: 'Macro-Typography and Layouts',
        lessons: [
          'The baseline grid',
          'Multi-column editorial layouts',
          'Hierarchy at scale',
          'Typographic colour and texture',
        ],
      },
      {
        title: 'Type on Screen',
        lessons: [
          'Responsive type scales',
          'Variable fonts deep dive',
          'Web font performance',
          'Accessibility in type',
        ],
      },
      {
        title: 'Custom Type and Lettering',
        lessons: [
          'Hand-lettering fundamentals',
          'Vectorising letterforms',
          'Creating a custom logotype',
          'Final project: editorial spread',
        ],
      },
    ],
  },
]

export function getCourse(slug: string) {
  return courses.find(c => c.slug === slug)
}
