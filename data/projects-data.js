/**
 * PROJECTS DATA
 * Centralized projects data structure
 */

const projectsData = [
    {
        id: 1,
        title: 'Autonomous AI Pharmacy',
        category: 'sde',
        description: 'Agentic AI system that streamlines prescriptions, inventory, and delivery for pharmacies with a unified workflow.',
        techStack: ['Agentic AI', 'LLMs', 'Langchain','RAG', 'TrOCR', 'Gemini', 'n8n', 'Node.js', 'React js', 'AI Agents'],
        type: 'external',
        features: [
            'TrOCR + Gemini pipeline extracts and validates prescriptions with ~90% accuracy.',
            'Automates inventory checks, reorder rules, and expiry tracking in real time.',
            'Coordinates delivery tasks and notifications through n8n-driven agent workflows.'
        ],
        links: [
            { text: 'Github', url: 'https://github.com/sumitchopkar2005/AI_Pharmacy_System', icon: 'fab fa-github' },
            
        ]
    },
    {
        id: 2,
        title: 'College ERP & LMS Platform',
        category: 'sde',
        description: 'Scalable College ERP and LMS that manages academics, exams, attendance, fees, and learning in one platform.',
        techStack: ['Next.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL','Tailwind CSS'],
        type: 'external',
        features: [
            '12+ modules covering academics, exams, accounts, attendance, fees, timetable, events, classrooms, and LMS.',
            'Role-based dashboards with secure access control and audit-friendly workflows.',
            'Handles 1000+ records smoothly with optimized data models and API-first architecture.'
        ],
        links: [
            { text: 'Github', url: 'https://github.com/sumitchopkar2005/Mini_Project', icon: 'fab fa-github' }
        ]
    },
    {
        id: 3,
        title: 'B2B Billings',
        category: 'sde',
        description: 'B2B billing platform for invoicing, inventory, payments, and analytics across multiple businesses.',
        techStack: ['React.js', 'Node.js', 'Express.js','API Integration', 'MongoDB', 'REST APIs'],
        type: 'external',
        features: [
            'GST-compliant invoicing with PDF exports and streamlined billing flows.',
            'Multi-company support with tax controls, staff roles, and inventory sync.',
            'Analytics dashboard for revenue, receivables, and product-level performance insights.'
        ],
        links: [
            { text: 'Github', url: 'https://github.com/sumitchopkar2005/b2b_billings_New', icon: 'fab fa-github' }
        ]
    },
    {
        id: 4,
        title: 'Training & Placement Cell Website',
        category: 'sde',
        description: 'MERN-based placement portal for managing companies, internships, and student recruitment workflows.',
        techStack: ['MongoDB', 'Express', 'React', 'Node.js', 'REST APIs','Docker', 'Admin Dashboard', 'Role-Based Access Control'],
        type: 'external',
        features: [
            'Company registration and drive management with candidate shortlisting workflows.',
            'Real-time placement statistics, exportable reports, and hiring analytics.',
            'Role-based dashboards for students, coordinators, and recruiters with notifications.'
        ],
        links: [
            { text: 'Github', url: 'https://github.com/tnpcellsggs/tnp-website-new-version', icon: 'fab fa-github' },
            { text: 'Demo', url: 'https://tnpsggs.in/', icon: 'fas fa-play' }
        ]
    },
    {
        id: 5,
        title: 'PrintCraft - CANVA like Printing Platform',
        category: 'sde',
        description: 'A Canva-like printing marketplace where users can design and order custom T-shirts, billbooks, posters, and other print products.',
        techStack: ['React', 'Modern Web UI', 'E-Commerce', 'Printing Workflow', 'Order Management'],
        type: 'external',
        features: [
            'Lets users create custom designs for T-shirts, billbooks, posters, and other print items in one place.',
            'Provides a smooth Canva-style design experience with product previews, customization, and order flow.',
            'Supports printing requests, checkout, and order tracking for a fast and user-friendly shopping journey.'
        ],
        links: [
            { text: 'Github', url: 'https://github.com/sumitchopkar2005/E-Commerce_web', icon: 'fab fa-github' }
        ]
    },
    {
        id: 6,
        title: 'Grocery Management System',
        category: 'sde',
        description: 'A modern MERN-stack grocery management platform for inventory control, smart ordering, and seamless business operations.',
        techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'MERN Stack'],
        type: 'external',
        features: [
            'Built a responsive grocery management workflow for products, categories, stock updates, and order handling.',
            'Designed a scalable inventory system with structured CRUD operations, live stock tracking, and admin controls.',
            'Enabled faster retail operations with cleaner dashboards, efficient data flow, and a modern user experience.'
        ],
        links: [
            { text: 'Github', url: 'https://github.com/sumitchopkar2005/Glossary_Project', icon: 'fab fa-github' }
        ]
    }
];

/**
 * Get total number of projects
 */
function getTotalProjectsCount() {
    return projectsData.length;
}

/**
 * Get all projects
 */
function getAllProjects() {
    return projectsData;
}

/**
 * Get projects by category
 */
function getProjectsByCategory(category) {
    if (category === 'all') {
        return projectsData;
    }
    return projectsData.filter(project => project.category === category);
}

/**
 * Get project by ID
 */
function getProjectById(id) {
    return projectsData.find(project => project.id === id);
}

/**
 * Get unique categories
 */
function getProjectCategories() {
    return ['all', ...new Set(projectsData.map(p => p.category))];
}

/**
 * Get count by category
 */
function getProjectCountByCategory(category) {
    if (category === 'all') {
        return projectsData.length;
    }
    return projectsData.filter(project => project.category === category).length;
}
