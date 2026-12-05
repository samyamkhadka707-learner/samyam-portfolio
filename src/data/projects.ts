export type ProjectCategory = 'Full stack' | 'Data & AI'

export type PortfolioProject = {
  slug: string
  number: string
  name: string
  eyebrow: string
  category: ProjectCategory
  summary: string
  problem: string
  approach: string
  highlights: string[]
  stack: string[]
  status: string
  accent: string
  demoUrl?: string
  codeUrl: string
}

const githubProfile = 'https://github.com/samyamkhadka07'

export const projects: PortfolioProject[] = [
  {
    slug: 'req2model', number: '01', name: 'Req2Model', eyebrow: 'Requirements engineering · NLP', category: 'Data & AI',
    summary: 'A requirements-to-modeling workflow that turns software requirements into structured engineering artefacts and UML diagrams.',
    problem: 'Moving from a written software specification to a consistent set of design diagrams is repetitive. Important actors, entities and relationships can also be missed when the process is entirely manual.',
    approach: 'The project combines a React interface, an ASP.NET Core API and a Python NLP service. Its pipeline extracts requirement candidates, builds a structured relationship model and uses that model as the basis for UML generation.',
    highlights: ['Requirement extraction for functional and non-functional statements', 'Entity and relationship modelling with a graph representation', 'UML generation workflow with traceability as a design goal', 'Document export and service integration across three application layers'],
    stack: ['React', 'TypeScript', 'ASP.NET Core', 'Python', 'spaCy', 'NetworkX', 'PlantUML'], status: 'In development', accent: 'violet', codeUrl: githubProfile,
  },
  {
    slug: 'hungrysathi', number: '02', name: 'HungrySathi', eyebrow: 'Food ordering · Delivery operations', category: 'Full stack',
    summary: 'A multi-role food ordering and delivery platform built around restaurant operations, customer orders and rider workflows.',
    problem: 'A food delivery workflow has several moving parts: restaurant onboarding, order status, delivery assignment, pricing and settlement. These responsibilities need clear boundaries and reliable state transitions.',
    approach: 'The application uses Flutter for its client experience, FastAPI for the service layer and MongoDB for persistence. Role-aware workflows connect customers, restaurant owners, riders and administrators.',
    highlights: ['Separate customer, restaurant, rider and administrator workflows', 'Distance-based delivery fee calculation using route distance', 'Order lifecycle, delivery status and customer verification flows', 'COD settlement controls, audit history and operational reporting'],
    stack: ['Flutter', 'Dart', 'FastAPI', 'Python', 'MongoDB', 'JWT', 'OSRM'], status: 'Active development · not production ready', accent: 'orange', codeUrl: 'https://github.com/samyamkhadka707-learner',
  },
  {
    slug: 'cee-orbit', number: '03', name: 'CEE Orbit', eyebrow: 'Education technology · Question data', category: 'Full stack',
    summary: 'A central question-bank concept for organising medical entrance preparation material across programmes and exam sources.',
    problem: 'Preparation resources are often spread across PDFs and separate collections. Finding, reviewing and maintaining a clean question set becomes difficult as the collection grows.',
    approach: 'CEE Orbit was designed around a central question repository, with workflows for importing source material, reviewing extracted questions and organising them for practice.',
    highlights: ['Question-bank organisation for multiple medical programmes', 'PDF-based question intake and duplicate review workflow', 'Review states for newly imported and awaiting-review content', 'A web interface for browsing and maintaining question collections'],
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Vercel'], status: 'Portfolio project', accent: 'green', codeUrl: githubProfile, demoUrl: 'https://cee-orbit-vercel.vercel.app',
  },
  {
    slug: 'myquiz', number: '04', name: 'MyQuiz', eyebrow: 'Assessment platform · Learning analytics', category: 'Full stack',
    summary: 'An exam preparation platform focused on structured practice, timed tests, progress history and question review.',
    problem: 'A useful practice platform needs more than a list of questions. Students need exam-like sessions, feedback, a record of their attempts and ways to revisit weak areas.',
    approach: 'The platform is organised around a question bank and a student practice loop: select a mode, attempt questions, review outcomes and use the history to guide the next session.',
    highlights: ['Timed full-length practice with negative marking support', 'Bookmarks, attempt history and question review', 'Performance analytics and spaced-repetition direction', 'Admin workflows for question curation and blueprint management'],
    stack: ['React', 'TypeScript', 'Next.js', 'Supabase', 'PostgreSQL'], status: 'In development', accent: 'blue', codeUrl: githubProfile, demoUrl: 'https://myquiz-production.vercel.app',
  },
]

export const projectCategories: Array<'All' | ProjectCategory> = ['All', 'Full stack', 'Data & AI']
