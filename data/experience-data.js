/**
 * EXPERIENCE DATA
 * Centralized experience/job history data structure
 */

const experienceData = [
    {
        id: 1,
        jobTitle: 'Agentic AI Intern',
        company: 'CyberxDelta',
        duration: 'Jan 2026 - Mar 2026',
        location: 'Hyderabad, India',
        icon: 'fas fa-briefcase',
        logo: 'assets/images/cyberxdelta.webp',
        description: [
            'Architected and implemented 10+ production-ready Agentic AI applications, enabling autonomous execution of complex workflows and intelligent decision-making.',
            'Developed scalable multi-agent ecosystems processing 100+ tasks daily, boosting productivity by 30% and significantly reducing manual workload.',
            'Integrated Large Language Models (LLMs), vector databases, APIs, and external tools to create context-aware AI agents with advanced reasoning capabilities.',
            'Optimized agent performance through prompt engineering, workflow orchestration, and memory management, achieving 90% execution accuracy and faster response times.',
            'Delivered AI-driven automation solutions that streamlined operations, improved reliability, and reduced process turnaround time by 40%, driving measurable business impact.'
        ],
        techStack: [
            'Language Models (LLMs)',
            'LLM Orchestration',
            'Langchain',
            'Langgraph',
            'Langfuse',
            'Retrieval-Augmented Generation (RAG)',
            'vector databases',
            'Agentic Workflows',
            'AI Agents'
        ]
    },
    {
        id: 2,
        jobTitle: 'Full Stack Developer Intern',
        company: 'Naugaya Technology Pvt. Ltd.',
        duration: 'Sept 2026 - Nov 2026',
        location: 'Jaipur (Remote), India',
        icon: 'fas fa-graduation-cap',
        logo: 'assets/images/naugaya.png',
        description: [
            'Built and scaled production-grade backend architectures and REST APIs, handling 10,000+ requests per day with optimized performance, reliability, and fault tolerance.',
            'Integrated external APIs and enterprise services, streamlining data flow, payment processing, authentication, and workflow automation across multiple business modules.',
            'Architected high-performance database solutions and backend workflows, reducing response times by 50% and enabling smooth operation for 5,000+ users.',
            'Implemented secure authentication, authorization, and validation frameworks, ensuring robust security, data integrity, and scalable access management.',
            'Delivered 20+ production-ready features while automating core operational processes, reducing manual intervention by 70% and maintaining 99.9% platform availability.'
        ],
        techStack: [
            'API Integrations',
            'Workflow Automation',
            'OpenAI API',
            'Rest APIs',
            'OAuth 2.0',
            'JWT Authentication',
            'Database Optimization',
            'Backend Architecture',
            'Full Stack Development',
            'Next.js',
            'Typescript',
            'Postgresql',
            'Docker',
            'AWS'
        ]
    },
    {
        id: 3,
        jobTitle: 'MERN Stack Developer Intern',
        company: 'Codotech IT Services',
        duration: 'May 2025 - July 2025',
        location: 'Pune (Remote), India',
        icon: 'fas fa-graduation-cap',
        logo: 'assets/images/CDTH_logo.png',
        description: [
            'Spearheaded the development of enterprise SaaS platforms, ERP systems, CRM solutions, and digital commerce applications, supporting 5,000+ users, 2,000+ products, and 50,000+ monthly business transactions.',
            'Designed and deployed scalable RESTful APIs, powering mission-critical modules including inventory management, sales automation, customer engagement, payment processing, analytics, and business intelligence systems.',
            'Built robust workflow orchestration engines, approval systems, and role-based operational frameworks that automated 70% of repetitive tasks and accelerated business processes by 3x.',
            'Integrated 25+ third-party services and cloud solutions, enabling secure payment processing, automated notifications, real-time reporting, authentication, and seamless cross-platform data synchronization.',
            'Drove performance optimization initiatives across application, database, and backend layers, reducing API latency by 50%, increasing system throughput by 2.5x, and maintaining 99.9% uptime for production environments.'
        ],
        techStack: [
            'Node.js',
            'Express.js',
            'React.js',
            'MongoDB',
            'Mongoose',
            'Redis',
            'Backend Development',
            'API Development',
            'cloud integrations',
            'SaaS Development',
            'System Design',
            'Tailwind CSS',
            'JavaScript',
            'Database Design',
            'Query Optimization',
            'MySQL'
        ]
    }
];

/**
 * Get total number of experiences
 */
function getTotalExperienceCount() {
    return experienceData.length;
}

/**
 * Get all experiences
 */
function getAllExperiences() {
    return experienceData;
}

/**
 * Get experience by ID
 */
function getExperienceById(id) {
    return experienceData.find(exp => exp.id === id);
}
