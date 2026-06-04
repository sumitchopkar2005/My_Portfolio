/**
 * EXTRA CURRICULAR / CLUB ACTIVITIES DATA
 * Replaces the previous achievements list and uses an education-like timeline structure
 */

const achievementsData = [
    {
        id: 1,
        degree: 'Placement Drive Executive',
        school: 'Training and Placement Cell, SGGSIE&T Nanded',
        duration: 'Oct 2024 – Present',
        year: '2024 - Present',
        description: 'Led and coordinated 70+ campus placement drives, coordinating with HR teams and managing 600+ students for drives. Established and managed relationships with recruiters and HRs, boosting company participation in placement drives.',
        highlights: [
            'Coordinated 70+ placement drives',
            'Managed logistics and 600+ student participation',
            'Built recruiter relationships and increased company participation'
        ]
    },
    {
        id: 2,
        degree: 'Innovation and Research Lead',
        school: 'Google Developer Group (GDG), SGGSIE&T Nanded',
        duration: 'Aug 2024 – Present',
        year: '2024 - Present',
        description: 'Led and organized workshops, hands-on labs, and study jams on AI, Cloud & DevOps, building a strong developer community. Mentored peers in project and GitHub collaboration while driving innovation through hackathons and events.',
        highlights: [
            'Organized workshops and study jams on AI & Cloud',
            'Mentored peers on projects and GitHub collaboration',
            'Drove innovation via hackathons and community events'
        ]
    },
    {
        id: 3,
        degree: 'Campus Ambassador',
        school: 'GeeksforGeeks - Campus Ambassador',
        duration: 'Jul 2024 – Present',
        year: '2024 - Present',
        description: 'Promoted coding culture across 500+ students through GeeksforGeeks initiatives, contests, and community engagement. Led DSA mentorship and coding sessions while coordinating campus participation for GFG events.',
        highlights: [
            'Promoted coding culture to 500+ students',
            'Led DSA mentorship and coding sessions',
            'Coordinated campus participation for contests'
        ]
    },
    {
        id: 4,
        degree: 'Vice President and DSA Lead',
        school: 'SWAG - Coding Club, SGGSIE&T Nanded',
        duration: 'Feb 2024 – Present',
        year: '2024 - Present',
        description: 'Led and executed two national-level hackathons (HackFusion 2.0 & 3.0), managed a ₹7L+ budget, secured sponsors, and coordinated 150+ teams. As DSA lead, mentored students and organized coding events to build problem-solving skills.',
        highlights: [
            'Organized HackFusion 2.0 & 3.0 with 150+ teams',
            'Managed ₹7L+ budget and sponsors',
            'Led DSA initiatives and mentorship programs'
        ]
    }
];

/**
 * Get total number of extracurricular entries
 */
function getTotalAchievementsCount() {
    return achievementsData.length;
}

/**
 * Get all extracurricular entries
 */
function getAllAchievements() {
    return achievementsData;
}

/**
 * Get extracurricular entry by ID
 */
function getAchievementById(id) {
    return achievementsData.find(item => item.id === id);
}

/**
 * Get entries by organization/school
 */
function getAchievementsByOrganization(org) {
    return achievementsData.filter(item => item.school === org);
}

/**
 * Get unique organizations
 */
function getOrganizations() {
    return [...new Set(achievementsData.map(a => a.school))];
}
