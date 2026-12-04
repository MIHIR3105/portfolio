import type { SkillGroup } from '../types';
import type { TechLogoId } from './techLogos.generated';

/** Source: resume. Items with a `logo` show the official brand mark; the rest stay text-only (no fake logos). */
export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend & microservices',
    items: [
      { name: 'Microservices architecture' },
      { name: 'RESTful APIs' },
      { name: 'gRPC' },
      { name: 'GraphQL', logo: 'graphql' },
      { name: 'Node.js', logo: 'nodejs' },
      { name: 'Express.js', logo: 'express' },
      { name: 'Python', logo: 'python' },
      { name: 'FastAPI', logo: 'fastapi' },
    ],
  },
  {
    id: 'java',
    title: 'Core Java',
    items: [
      { name: 'Java 11 / 17', logo: 'java' },
      { name: 'Spring Boot', logo: 'springboot' },
      { name: 'Spring Framework', logo: 'spring' },
      { name: 'Spring Data JPA' },
      { name: 'Spring Security', logo: 'springsecurity' },
      { name: 'Spring MVC' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & full stack',
    items: [
      { name: 'React.js', logo: 'react' },
      { name: 'Next.js', logo: 'nextjs' },
      { name: 'JavaScript (ES6+)', logo: 'javascript' },
      { name: 'TypeScript', logo: 'typescript' },
      { name: 'HTML5', logo: 'html5' },
      { name: 'CSS3', logo: 'css' },
      { name: 'Tailwind CSS', logo: 'tailwind' },
      { name: 'Redux', logo: 'redux' },
    ],
  },
  {
    id: 'ai',
    title: 'AI, LLM & agentic',
    items: [
      { name: 'Generative AI integration' },
      { name: 'RAG architecture' },
      { name: 'LangChain', logo: 'langchain' },
      { name: 'LlamaIndex' },
      { name: 'Vector databases' },
      { name: 'OpenAI API', logo: 'openai' },
      { name: 'Claude API', logo: 'claude' },
      { name: 'Hugging Face', logo: 'huggingface' },
      { name: 'Prompt engineering' },
      { name: 'Semantic search' },
      { name: 'Model evaluation & fine-tuning basics' },
    ],
  },
  {
    id: 'systems',
    title: 'Messaging, caching & system design',
    items: [
      { name: 'Apache Kafka', logo: 'kafka' },
      { name: 'RabbitMQ', logo: 'rabbitmq' },
      { name: 'Redis caching', logo: 'redis' },
      { name: 'Event-driven architecture' },
      { name: 'WebSockets' },
      { name: 'Distributed systems' },
      { name: 'API gateway' },
      { name: 'Circuit breaker pattern' },
      { name: 'Load balancing' },
      { name: 'High availability' },
    ],
  },
  {
    id: 'data',
    title: 'Databases',
    items: [
      { name: 'PostgreSQL', logo: 'postgresql' },
      { name: 'MySQL', logo: 'mysql' },
      { name: 'Oracle DB' },
      { name: 'NoSQL' },
      { name: 'Hibernate ORM', logo: 'hibernate' },
      { name: 'SQL query optimisation' },
      { name: 'Indexing' },
      { name: 'Data modelling' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud, DevOps & infrastructure',
    items: [
      { name: 'AWS (EC2, S3, EKS, RDS, Lambda)', logo: 'aws' },
      { name: 'Microsoft Azure', logo: 'azure' },
      { name: 'Azure DevOps', logo: 'azuredevops' },
      { name: 'Docker', logo: 'docker' },
      { name: 'Kubernetes', logo: 'kubernetes' },
      { name: 'Helm', logo: 'helm' },
      { name: 'Terraform', logo: 'terraform' },
      { name: 'GitHub Actions', logo: 'githubactions' },
      { name: 'Jenkins', logo: 'jenkins' },
      { name: 'GitLab CI', logo: 'gitlab' },
    ],
  },
  {
    id: 'practice',
    title: 'Tools & methods',
    items: [
      { name: 'Git', logo: 'git' },
      { name: 'GitHub', logo: 'github' },
      { name: 'Jira', logo: 'jira' },
      { name: 'Confluence', logo: 'confluence' },
      { name: 'JUnit', logo: 'junit' },
      { name: 'Postman', logo: 'postman' },
      { name: 'Mockito' },
      { name: 'Test-driven development' },
      { name: 'Agile & Scrum' },
      { name: 'System documentation' },
    ],
  },
];

/** The marquee: a recognisable cross-section of the stack. */
export const marqueeLogos: TechLogoId[][] = [
  ['java', 'springboot', 'python', 'react', 'typescript', 'nextjs', 'nodejs', 'graphql', 'fastapi', 'redux', 'tailwind', 'html5', 'css', 'javascript'],
  ['kafka', 'rabbitmq', 'redis', 'postgresql', 'mysql', 'docker', 'kubernetes', 'aws', 'azure', 'terraform', 'githubactions', 'jenkins', 'langchain', 'openai', 'claude'],
];
