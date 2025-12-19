export type WorkStep = {
  id: number
  title: string
  description: string
}

export const workProcess: WorkStep[] = [
  {
    id: 1,
    title: 'Project Discovery',
    description:
      "We discuss your goals, target users, requirements, and constraints to understand what problem we're solving."
  },
  {
    id: 2,
    title: 'Research & Planning',
    description:
      'I plan the project scope, choose the tech stack, and create a simple roadmap with priorities and milestones.'
  },
  {
    id: 3,
    title: 'UX / UI & System Design',
    description:
      'I design responsive layouts, user flows, and basic architecture for the database and APIs before coding.'
  },
  {
    id: 4,
    title: 'Frontend & Backend Development',
    description:
      'I build the interface and logic using tools like React, TypeScript, Node/Express, and MongoDB when needed.'
  },
  {
    id: 5,
    title: 'Integration & Testing',
    description:
      'I integrate APIs, test them with tools like Postman, and run functional and usability tests to ensure everything works smoothly.'
  },
  {
    id: 6,
    title: 'Launch & Handover',
    description:
      'I deploy the project, share the source code and documentation, and walk you through how to use and manage the system.'
  },
  {
    id: 7,
    title: 'Support & Optimization',
    description:
      "After launch, I'm available for fixes, improvements, and optimizations based on feedback and real-world usage."
  }
]

export default workProcess
