/**
 * EDUCATION DATA
 * Centralized education/academic background data structure
 */

const educationData = [
    {
        id: 1,
        degree: 'B.Tech in Computer Science and Engineering (AI & ML Specialization)',
        school: 'Shri Guru Gobind Singhji Institute of Engineering and Technology, Nanded',
        duration: '2023 - 2027',
        year: 'Current',
        description: 'Pursuing Computer Science Engineering with a specialization in AI & ML while building expertise in software development, artificial intelligence, and emerging technologies. Secured Institute Rank 1 in the First Year with a 9.82 CGPA and achieved First Rank in the Computer Science Engineering Department during both Second and Third Years, reflecting a consistent commitment to academic excellence and innovation.',
        highlights: [
            'Full Stack Development',
            'Data Structures and Algorithms',
            'Machine Learning',
            'Agentic AI',
        ]
    },
    {
        id: 2,
        degree: 'Higher Secondary Certificate (HSC) - Science Stream',
        school: 'Shri R R Lahoti Science College, Morshi',
        duration: '2021 - 2023',
        year: '2021',
        description: 'Pursued the Science stream with a strong focus on Mathematics, Physics, and Chemistry, building the analytical mindset and problem-solving abilities that later shaped my passion for Computer Science and Artificial Intelligence. This phase strengthened my logical reasoning, quantitative aptitude, and ability to tackle complex challenges, providing a solid foundation for my engineering journey.',
        highlights: [
            'Mathematics',
            'Physics',
            'Problem Solving',
            'Analytical Thinking'
        ]
    },
    {
        id: 3,
        degree: 'Secondary School Certificate (SSC)',
        school: 'Shri Shivaji Higher Secondary School, Morshi',
        duration: '2020 - 2021',
        year: '2021',
        description: 'Achieved an outstanding 100% score in the SSC Board Examination, securing a position among the top-performing students in Amravati District. This achievement reflected my strong academic foundation, dedication, and passion for excellence, while laying the groundwork for my future journey in engineering, technology, and innovation.',
        highlights: [
            'Academic Excellence',
            'District Top Performer',
            'Mathematics',
            'Science',
            'Critical Thinking'
        ]
    }
];

/**
 * Get total number of education entries
 */
function getTotalEducationCount() {
    return educationData.length;
}

/**
 * Get all education entries
 */
function getAllEducation() {
    return educationData;
}

/**
 * Get education by ID
 */
function getEducationById(id) {
    return educationData.find(edu => edu.id === id);
}
