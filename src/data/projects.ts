import type { Project } from '../types';
import { profile } from './profile';

/**
 * Featured projects come from the resume. The last two are carried over from the previous version of
 * the site. Set each `github` to the specific repository URL when you want to link straight to it.
 */
export const projects: Project[] = [
  {
    id: 'order-engine',
    headline: 'Orders in motion.',
    shortName: 'Order engine',
    name: 'Distributed Order & Event Processing Engine',
    summary:
      'An event-driven microservices engine that processes high-concurrency order streams with Apache Kafka, with Redis in front of PostgreSQL for caching and rate limiting.',
    highlights: [
      'Event-driven microservices on Java 17 and Spring Boot, with Apache Kafka handling high-concurrency order streams.',
      'Distributed caching and rate limiting with Redis to protect PostgreSQL and prevent degradation during simulated traffic spikes.',
    ],
    metrics: [
      { value: '< 50 ms', label: 'message processing latency' },
      { value: '−40%', label: 'PostgreSQL read load', note: 'with Redis' },
    ],
    stack: ['Java 17', 'Spring Boot', 'Apache Kafka', 'Redis', 'PostgreSQL'],
    github: profile.github,
    diagram: 'events',
  },
  {
    id: 'rag-api',
    headline: 'Ask your documents.',
    shortName: 'RAG search API',
    name: 'Enterprise AI Document Intelligence & RAG Search API',
    summary:
      'A hybrid Java and Python backend that ingests unstructured documents, stores vector embeddings in Pinecone and answers questions with a retrieval-augmented generation pipeline.',
    highlights: [
      'Automated ingestion of unstructured documents, generating embeddings stored in Pinecone for semantic search.',
      'RAG pipeline built with LangChain and the OpenAI API for context-aware answers over enterprise knowledge bases.',
    ],
    metrics: [{ value: '92%', label: 'retrieval accuracy' }],
    stack: ['Java', 'Spring Boot', 'Python', 'LangChain', 'OpenAI API', 'Pinecone'],
    github: profile.github,
    diagram: 'rag',
  },
  {
    id: 'plant-disease',
    headline: 'A leaf in. A diagnosis out.',
    shortName: 'Plant disease CNN',
    name: 'Plant Disease Detection using CNNs',
    summary: 'A convolutional neural network built with PyTorch that classifies plant diseases from leaf images, serving real-time predictions through a Flask API backed by MySQL.',
    highlights: ['CNN model in PyTorch for image-based disease classification.', 'Real-time predictions delivered through Flask, with results stored in MySQL.'],
    stack: ['Python', 'PyTorch', 'Flask', 'MySQL'],
    github: profile.github,
    diagram: 'cnn',
  },
  {
    id: 'pulsechat',
    headline: 'Conversations, live.',
    shortName: 'PulseChat',
    name: 'PulseChat Real-Time Chat App',
    summary: 'A scalable messaging application with WebSocket delivery, Firebase authentication and live presence.',
    highlights: ['WebSocket messaging between clients and a Node.js server.', 'Firebase authentication and live presence indicators, with messages persisted in MongoDB.'],
    stack: ['Node.js', 'WebSockets', 'MongoDB', 'Firebase', 'React'],
    github: profile.github,
    diagram: 'chat',
  },
];
