/**
 * Skills Data
 * Centralized storage for all skills with their categories and icons
 */

const skillsData = {
    languages: [
        { name: 'Python', icon: '<i class="fab fa-python"></i>' },
        { name: 'JavaScript', icon: '<i class="fab fa-js"></i>' },
        { name: 'HTML', icon: '<i class="fab fa-html5"></i>' },
        { name: 'C', icon: '<i class="fab fa-c"></i>' },
        { name: 'C++', icon: '<span class="custom-icon">C++</span>' },
    ],
    frameworks: [
        { name: 'React JS', icon: '<i class="fab fa-react"></i>' },
        { name: 'Node JS', icon: '<i class="fab fa-node-js"></i>' },
        { name: 'Express JS', icon: '<i class="fas fa-server"></i>' },
        { name: 'NextJS', icon: '<i class="fas fa-forward"></i>' },
        { name: 'Tailwind CSS', icon: '<i class="fas fa-wind"></i>' },
        { name: 'Bootstrap', icon: '<i class="fab fa-bootstrap"></i>' },
        { name: 'REST API', icon: '<i class="fas fa-network-wired"></i>' },
        { name: 'AI Agents', icon: '<i class="fas fa-robot"></i>' },
        { name: 'LangChain', icon: '<i class="fas fa-link"></i>' },
        { name: 'LangGraph', icon: '<i class="fas fa-project-diagram"></i>' },
        { name: 'Langfuse', icon: '<i class="fas fa-fingerprint"></i>' },
        { name: 'OpenAI', icon: '<i class="fas fa-brain"></i>' },
        { name: 'RAG', icon: '<i class="fas fa-magnifying-glass"></i>' },
        { name: 'CSS', icon: '<i class="fab fa-css3-alt"></i>' },
    ],
    libraries: [
        { name: 'NumPy', icon: '<i class="fas fa-cube"></i>' },
        { name: 'Pandas', icon: '<i class="fas fa-table"></i>' },
        { name: 'Scikit Learn', icon: '<i class="fas fa-brain"></i>' },
        { name: 'PyTorch', icon: '<i class="fas fa-fire"></i>' },
        { name: 'Matplotlib', icon: '<i class="fas fa-chart-line"></i>' },
        { name: 'TensorFlow', icon: '<i class="fas fa-wave-square"></i>' },
        { name: 'OpenCV', icon: '<i class="fas fa-camera"></i>' },
        { name: 'FastAPI', icon: '<i class="fas fa-rocket"></i>' },
        { name: 'SciPy', icon: '<i class="fas fa-chart-area"></i>' },
        { name: 'Flask', icon: '<i class="fas fa-flask"></i>' },
        { name: 'Seaborn', icon: '<i class="fas fa-water"></i>' },
        { name: 'Mongoose', icon: '<i class="fas fa-leaf"></i>' },
    ],
    tools: [
        { name: 'Docker', icon: '<i class="fab fa-docker"></i>' },
        { name: 'GitHub', icon: '<i class="fab fa-github"></i>' },
        { name: 'VS Code', icon: '<i class="fas fa-code"></i>' },
        { name: 'Postman', icon: '<i class="fas fa-paper-plane"></i>' },
        { name: 'AWS', icon: '<i class="fab fa-aws"></i>' },
        { name: 'Linux', icon: '<i class="fab fa-linux"></i>' },
        { name: 'Kubernetes', icon: '<i class="fas fa-cubes"></i>' },
        { name: 'Kaggle', icon: '<i class="fas fa-database"></i>' },
        { name: 'Figma', icon: '<i class="fab fa-figma"></i>' },
        { name: 'Google Colab', icon: '<i class="fab fa-google"></i>' },
        { name: 'Google Cloud', icon: '<i class="fab fa-google"></i>' },
        { name: 'Firebase', icon: '<i class="fas fa-fire"></i>' },
    ],
    databases: [
        { name: 'MySQL', icon: '<i class="fas fa-database"></i>' },
        { name: 'PostgreSQL', icon: '<i class="fas fa-database"></i>' },
        { name: 'MongoDB', icon: '<i class="fab fa-leaf"></i>' },
        { name: 'DynamoDB', icon: '<i class="fas fa-database"></i>' },
        { name: 'Prisma', icon: '<i class="fas fa-database"></i>' },
    ]
};

/**
 * Get total count of all skills
 */
function getTotalSkillsCount() {
    return Object.values(skillsData).reduce((total, category) => total + category.length, 0);
}

/**
 * Get skills by category
 * @param {string} category - The category name
 * @returns {array} Array of skills in that category
 */
function getSkillsByCategory(category) {
    return skillsData[category] || [];
}

/**
 * Get all skills flattened with their categories
 */
function getAllSkills() {
    const allSkills = [];
    Object.entries(skillsData).forEach(([category, skills]) => {
        skills.forEach(skill => {
            allSkills.push({ ...skill, category });
        });
    });
    return allSkills;
}
