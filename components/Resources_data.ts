
import { BlogPost, FAQItem, PricingPlan, DocSection } from './Resources_types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Azure Neural Core V2 Released",
    excerpt: "New memory shard capabilities allow for 10x faster retrieval times and enhanced security protocols.",
    date: "Oct 20, 2024",
    readTime: "5 min read",
    tag: "AI UPDATE",
    imageGradient: "from-indigo-600 to-blue-600"
  },
  {
    id: 2,
    title: "Optimizing Vector Search Costs",
    excerpt: "Learn how to reduce RU/s consumption in Cosmos DB while maintaining high accuracy for RAG applications.",
    date: "Oct 22, 2024",
    readTime: "7 min read",
    tag: "TUTORIAL",
    imageGradient: "from-emerald-600 to-teal-600"
  },
  {
    id: 3,
    title: "Security Best Practices for Local Agents",
    excerpt: "Ensuring your local browser storage remains encrypted and tamper-proof against XSS attacks.",
    date: "Oct 25, 2024",
    readTime: "4 min read",
    tag: "SECURITY",
    imageGradient: "from-red-600 to-orange-600"
  },
  {
    id: 4,
    title: "Integrating with Foundry (Preview)",
    excerpt: "A step-by-step guide to connecting your local backbone to the new Microsoft Foundry project endpoints.",
    date: "Oct 28, 2024",
    readTime: "10 min read",
    tag: "GUIDE",
    imageGradient: "from-violet-600 to-purple-600"
  },
  {
    id: 5,
    title: "The Future of Client-Side AI",
    excerpt: "Exploring the shift towards edge computing and local LLM execution in the browser.",
    date: "Nov 01, 2024",
    readTime: "6 min read",
    tag: "NEWS",
    imageGradient: "from-pink-600 to-rose-600"
  },
  {
    id: 6,
    title: "Zero-Trust Architecture in 2025",
    excerpt: "How to implement strict identity verification for your AI agents using Azure AD.",
    date: "Nov 05, 2024",
    readTime: "8 min read",
    tag: "SECURITY",
    imageGradient: "from-slate-600 to-gray-600"
  }
];

export const FAQS: FAQItem[] = [
  { id: 1, category: "General", q: "How does the Local Azure Simulator work?", a: "It uses local browser storage to mimic the structure of Azure Cosmos DB and Vector Search, ensuring data privacy while providing cloud-like capabilities." },
  { id: 2, category: "Privacy", q: "Is my data sent to external servers?", a: "No. In this environment, all data is processed locally within the client, unless you explicitly enable external search agents via the Configuration panel." },
  { id: 3, category: "Data", q: "Can I export my Knowledge Graph?", a: "Yes, you can export the JSON structure of your learned entities from the Portal settings. This allows you to backup your agent's memory." },
  { id: 4, category: "Language", q: "What languages are supported?", a: "The Neural Core supports auto-detection for over 50 languages including Arabic, English, French, and Spanish. It dynamically switches processing pipelines based on input." },
  { id: 5, category: "Configuration", q: "How do I connect to admin-8968?", a: "Go to the Configuration tab and ensure the Foundry Project Endpoint is set to the correct Azure URL provided in your logs. You will need your specific API keys." },
  { id: 6, category: "Billing", q: "What happens if I exceed the free tier?", a: "The local simulation is free forever. If you connect to real Azure endpoints, standard Azure pricing applies to your subscription." }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter",
    price: 0,
    description: "Perfect for local development and testing.",
    color: "slate",
    features: [
      { text: "Basic Chat Interface", included: true },
      { text: "Local Storage Only", included: true },
      { text: "Community Support", included: true },
      { text: "Azure Simulation", included: true },
      { text: "External API Access", included: false },
    ]
  },
  {
    name: "Pro",
    price: 29,
    description: "For professional developers and small teams.",
    popular: true,
    color: "indigo",
    features: [
      { text: "Advanced Memory Graph", included: true },
      { text: "Priority Processing", included: true },
      { text: "External Search API", included: true },
      { text: "Multi-Agent Orchestration", included: true },
      { text: "Email Support", included: true },
    ]
  },
  {
    name: "Enterprise",
    price: 99,
    description: "For large scale deployment and security.",
    color: "slate",
    features: [
      { text: "Dedicated Azure Shard", included: true },
      { text: "Custom Agent Training", included: true },
      { text: "24/7 SLA Support", included: true },
      { text: "SSO & Audit Logs", included: true },
      { text: "Private Cloud Deployment", included: true },
    ]
  }
];

export const DOCUMENTATION: DocSection[] = [
    {
        id: 'getting-started',
        title: 'Getting Started',
        content: `
# Welcome to GraTech CometX

CometX is a sovereign AI infrastructure designed for enterprise deployment. This platform aggregates multiple neural models into a unified "Super Brain" architecture.

## Quick Start (Docker)

\`\`\`bash
# Clone the repository
git clone https://github.com/GrAxOS/gratech-comet-x.git

# Start the environment with Docker Compose
docker-compose up -d --build
\`\`\`

## Architecture Overview

The system consists of three primary lobes:
1. **Executive Lobe:** Manages task orchestration and security (Azure Key Vault).
2. **Sensory Lobe:** Handles I/O processing including Vision (Veo/Gemini) and Audio.
3. **Cognitive Lobe:** The reasoning engine powered by DeepSeek-V3 and GPT-4.
        `
    },
    {
        id: 'super-brain',
        title: 'Super Brain Architecture',
        content: `
# The Super Brain

Unlike traditional LLM wrappers, CometX implements a proprietary routing layer known as the **Neural Router**.

## Supported Models
- **DeepSeek-V3:** Optimized for reasoning and code generation.
- **Llama-405B:** Sovereign open-source model hosted on Azure Compute.
- **GPT-4.1:** High-fidelity creative generation.

## Memory Systems
Memory is handled via a **Vector Store** (Cosmos DB) which allows for long-term retention of conversation context, user preferences (PREF), and factual data (FACT).
        `
    },
    {
        id: 'security',
        title: 'Security & Sovereignty',
        content: `
# Enterprise Security

CometX is built with a Zero-Trust architecture from day one.

## Authentication
- **OIDC:** Native integration with Azure Active Directory.
- **RBAC:** Role-Based Access Control for granular permission management.

## Compliance
- **CodeQL:** Automated security scanning in CI/CD pipelines.
- **Trivy:** Container vulnerability scanning.
- **Data Sovereignty:** All data resides within specific Azure Regions (East US / West US) with no external leaks.
        `
    },
    {
        id: 'cicd',
        title: 'CI/CD Pipelines',
        content: `
# GitHub Actions Workflow

Ensure your \`.github/workflows/deploy.yml\` is configured correctly for Azure Container Apps and Static Web Apps.

## Backend Deployment (API)

The API service requires the Docker context to be set to the \`backend/\` directory.

\`\`\`yaml
jobs:
  build-and-deploy-api:
    steps:
      - name: Build & Push API image
        uses: docker/build-push-action@v2
        with:
          context: .
          # CORRECTED: Point to backend directory
          file: backend/Dockerfile
          push: true
          tags: cometxreg.azurecr.io/cometx-api:latest
\`\`\`

## Health Check Configuration

Update your liveness probes to use the global API prefix.

\`\`\`bash
# CORRECTED: Use /api/health endpoint
curl -f https://\${{ env.API_FQDN }}/api/health || exit 1
\`\`\`

## Frontend Deployment

Add the following job to deploy the React frontend to Azure Static Web Apps.

\`\`\`yaml
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build and Deploy
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: \${{ secrets.AZURE_STATIC_WEB_APPS_TOKEN }}
          repo_token: \${{ secrets.GITHUB_TOKEN }}
          action: "upload"
          app_location: "/frontend" # Location of React app code
          output_location: "dist" # Built assets
\`\`\`
        `
    }
];
