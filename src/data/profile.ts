/**
 * Personal details and site-wide copy. Edit here; components never hard-code content.
 * Email and phone are read from build-time environment variables (see README, "Configure")
 * so they are not committed to source control.
 */
const env = import.meta.env;

export const profile = {
  name: 'Mihir Panchal',
  handle: 'MihirPanchal',
  role: 'AI Software Engineer',
  location: 'Canada',
  email: (env.VITE_CONTACT_EMAIL ?? '').trim(),
  phone: (env.VITE_CONTACT_PHONE ?? '').trim(),
  github: 'https://github.com/MIHIR3105',
  linkedin: 'https://www.linkedin.com/in/mihirpanchal3105/',
  resume: '/resume/Mihir_Panchal_Resume.pdf',
  turnstileSiteKey: (env.VITE_TURNSTILE_SITE_KEY ?? '').trim(),
  current: 'AI Software Engineer at AllState',
} as const;

export const aboutCopy = {
  heading: ['Systems that', 'hold up', 'when it matters.'],
  /** Two short chapters: who I am, and how I work. Every claim here comes from the resume. */
  chapters: [
    {
      label: 'My story',
      paragraphs: [
        'I came to software through computer engineering. I started at Vishwakarma Government Engineering College in India in 2019, and by January 2021 I was also working as a software engineer at Space Infolab, finishing my degree on the side. Doing both at once taught me early that code only counts once it runs for someone else.',
        'Almost three years there were spent inside real systems: modernising Java code, building interfaces and pipelines around it, and keeping it fast and well tested. In 2024 I moved to Canada for a Master of Engineering in Software Engineering at Concordia University, a new country and a new way of working, and in 2026 I joined AllState as an AI Software Engineer.',
      ],
    },
    {
      label: 'As a software engineer',
      paragraphs: [
        'I work backend-first: Java and Spring Boot services, REST APIs and relational data, with AWS, Docker, Kubernetes and CI/CD around them to get the work into production.',
        'Lately that includes AI. I integrate large language models, retrieval-augmented generation and vector search into those services, and validate what the models return, so the application stays dependable when an answer is incomplete or unsupported.',
      ],
    },
  ],
  /** The two ends of the route drawn on the globe. */
  route: ['IN', 'CA'],
};
