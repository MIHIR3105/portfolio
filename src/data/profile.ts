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
        'It started with a question I never stopped asking: why does one program survive real load while another, just as carefully written, falls over? In 2019 I went looking for answers at Vishwakarma Government Engineering College, where everything still fit on a whiteboard.',
        'In January 2021 the whiteboard ended. I joined Space Infolab while finishing my degree and spent almost three years learning to change a living Java system without breaking it. In 2024 I took the question to Concordia in Canada: new country, new winters. In 2026 it became my job at AllState: how do you build a system that learns and still behaves like one you can rely on?',
      ],
    },
    {
      label: 'As a software engineer',
      paragraphs: [
        'I work backend-first: Java and Spring Boot services, REST APIs and relational data, with AWS, Docker, Kubernetes and CI/CD around them. Lately I wire language models into those services and check what comes back, so the application stays dependable when an answer is incomplete.',
      ],
    },
  ],
  /** The two ends of the route drawn on the globe. */
  route: ['IN', 'CA'],
};
