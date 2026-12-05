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
        'It started as a question I still have not stopped asking: why does one program hold up under load while another, written by someone just as careful, falls over? In 2019 I went looking for the answer at Vishwakarma Government Engineering College, in rooms full of algorithms, operating systems and databases, where the theory was clean and the answers fit on a whiteboard.',
        'In January 2021 the whiteboard ended. While I was still finishing my degree, I joined Space Infolab as a software engineer and met the real thing: Java systems already in production, with people depending on them. Almost three years went into the quieter craft of changing a living system without breaking it, which meant modernising the code, building interfaces and pipelines around it, and keeping it fast and tested enough for the next engineer to trust.',
        'In 2024 I carried that question to Canada for a Master of Engineering in Software Engineering at Concordia: a new country, new winters, the same habit of asking what happens when things get big. In 2026 I joined AllState as an AI Software Engineer, where the question has a new twist: how do you build a system that learns and still behaves like one you can rely on?',
      ],
    },
    {
      label: 'As a software engineer',
      paragraphs: [
        'I work backend-first: Java and Spring Boot services, REST APIs and relational data, with AWS, Docker, Kubernetes and CI/CD around them to get the work into production.',
        'Lately that includes AI. I wire language models into those services and check what comes back, so the application stays dependable when an answer is incomplete or unsupported.',
      ],
    },
  ],
  /** The two ends of the route drawn on the globe. */
  route: ['IN', 'CA'],
};
