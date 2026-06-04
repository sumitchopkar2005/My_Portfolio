/* * Original Design & Code by Sumit Chopkar
 * Licensed under CC BY 4.0
 */

// Portfolio website functionality
document.addEventListener('DOMContentLoaded', () => {
    // Define a function that will be called after all components are loaded
    window.initSite = function() {
        console.log('Initializing site functionality...');
        
        // DOM Elements - access these after components are loaded
        const body = document.querySelector('body');
        const themeToggle = document.getElementById('themeToggle');
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');
        const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
        const dropdowns = document.querySelectorAll('.dropdown');
        const scrollToTopBtn = document.getElementById('scrollToTop');
        const currentYearSpan = document.getElementById('current-year');
        const projectFilters = document.querySelectorAll('.filter-button');
        const contactForm = document.getElementById('contactForm');

    // Set current year in footer
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // Theme Switcher
    function initTheme() {
        const savedTheme = localStorage.getItem('theme');
        const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        // Remove existing theme classes to start clean
        body.classList.remove('dark-theme', 'light-theme');

        if (savedTheme === 'dark') {
            body.classList.add('dark-theme');
        } else if (savedTheme === 'light') {
            body.classList.add('light-theme');
        } else if (prefersDarkScheme) {
            body.classList.add('dark-theme');
        } else {
            body.classList.add('light-theme'); // Default to light theme
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            // Determine the new theme by checking if dark-theme is currently active *before* toggling
            const isCurrentlyDark = body.classList.contains('dark-theme');
            if (isCurrentlyDark) {
                body.classList.remove('dark-theme');
                body.classList.add('light-theme');
                localStorage.setItem('theme', 'light');
            } else {
                body.classList.remove('light-theme');
                body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
            }
            // console.log('Theme toggled. Current theme:', body.classList.contains('dark-theme') ? 'dark' : 'light');
        });
    }

    // Mobile Navigation
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close mobile nav when clicking a link
    if (navLinks.length > 0) {
        navLinks.forEach(link => {
            if (!link.classList.contains('dropdown-toggle')) {
                link.addEventListener('click', () => {
                    if (navToggle && navMenu && navMenu.classList.contains('active')) {
                        navToggle.classList.remove('active');
                        navMenu.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                });
            }
        });
    }
    
    // Handle dropdown toggles
    if (dropdownToggles.length > 0) {
        dropdownToggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                const dropdown = toggle.closest('.dropdown');
                const isActive = dropdown.classList.contains('active');
                
                dropdowns.forEach(d => d.classList.remove('active'));
                
                if (!isActive || window.innerWidth > 768) {
                    dropdown.classList.toggle('active', !isActive);
                }
            });
        });
    }
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown')) {
            dropdowns.forEach(dropdown => dropdown.classList.remove('active'));
        }
    });

    // Active Navigation Link on Scroll
    function setActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100; 

        sections.forEach(section => {
            if (section.offsetTop <= scrollPosition && (section.offsetTop + section.offsetHeight) > scrollPosition) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (section.id && link.getAttribute('href') === `#${section.id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Scroll to Top Button
    function toggleScrollToTopBtn() {
        if (scrollToTopBtn) {
            scrollToTopBtn.classList.toggle('visible', window.scrollY > 500);
        }
    }

    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Resume PDF Preview/Download
    const previewButtons = document.querySelectorAll('.btn-preview:not(.open-pdf-modal)');
    previewButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (!btn.classList.contains('open-pdf-modal')) {
                e.preventDefault();
                const pdfPath = btn.getAttribute('href');
                if (pdfPath && pdfPath !== '#') {
                    window.open(pdfPath, '_blank');
                }
            }
        });
    });

    // Project Filters - Deprecated (handled by initializeProjects now)
    // projectFilters.forEach(filter => {
    //     filter.addEventListener('click', () => {
    //         const filterValue = filter.getAttribute('data-filter');
    //         projectFilters.forEach(f => f.classList.remove('active'));
    //         filter.classList.add('active');
    //         
    //         const projectCards = document.querySelectorAll('#projects .project-card');
    //         projectCards.forEach(card => {
    //             card.style.display = (filterValue === 'all' || card.getAttribute('data-category') === filterValue) ? 'flex' : 'none';
    //         });
    //     });
    // });

    // Skills Rendering and Filtering
    function initializeSkills() {
        const skillsFiltersContainer = document.getElementById('skillsFilters');
        const skillsGrid = document.getElementById('skillsGrid');
        
        if (!skillsFiltersContainer || !skillsGrid || typeof skillsData === 'undefined') return;
        
        // Render filter buttons dynamically
        const categories = Object.keys(skillsData);
        const totalSkills = getTotalSkillsCount();
        
        // Add "All" button
        let filtersHTML = `<button class="filter-btn active" data-filter="all">All (${totalSkills})</button>`;
        
        // Add category buttons
        categories.forEach(category => {
            const count = skillsData[category].length;
            const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
            filtersHTML += `<button class="filter-btn" data-filter="${category}">${categoryName} (${count})</button>`;
        });
        
        skillsFiltersContainer.innerHTML = filtersHTML;
        
        // Render all skills by default
        renderSkills('all');
        
        // Add filter listeners
        const filterButtons = skillsFiltersContainer.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                const category = button.getAttribute('data-filter');
                renderSkills(category);
            });
        });
    }
    
    // Render skills based on category
    function renderSkills(category) {
        const skillsGrid = document.getElementById('skillsGrid');
        if (!skillsGrid) return;
        
        let skillsToDisplay = [];
        
        if (category === 'all') {
            skillsToDisplay = getAllSkills();
        } else {
            skillsToDisplay = getSkillsByCategory(category).map(skill => ({
                ...skill,
                category
            }));
        }
        
        skillsGrid.innerHTML = skillsToDisplay.map(skill => `
            <div class="skill-card" data-category="${skill.category}">
                <div class="skill-icon">${skill.icon}</div>
                <div class="skill-name">${skill.name}</div>
            </div>
        `).join('');
    }
    
    // Initialize skills when component is loaded
    initializeSkills();

    // Experience Rendering
    function initializeExperience() {
        const experienceTimeline = document.getElementById('experienceTimeline');
        
        if (!experienceTimeline || typeof experienceData === 'undefined') return;
        
        const experiences = getAllExperiences();
        
        experienceTimeline.innerHTML = experiences.map(exp => `
            <div class="timeline-item">
                <div class="timeline-icon">
                    <i class="${exp.icon}"></i>
                </div>
                <div class="timeline-content">
                    <div class="timeline-header">
                        <img src="${exp.logo}" alt="${exp.company}" class="company-logo">
                        <div class="company-info">
                            <h3 class="job-title">${exp.jobTitle}</h3>
                            <h4 class="company-name">${exp.company}</h4>
                            <span class="job-duration"><i class="far fa-calendar-alt"></i> ${exp.duration}</span>
                            <p class="company-location"><i class="fas fa-map-marker-alt"></i> ${exp.location}</p>
                        </div>
                    </div>
                    <div class="job-description">
                        <ul>
                            ${exp.description.map(item => `<li>${item}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="experience-tech-stack">
                        <h5>Tech Stack:</h5>
                        <div class="tech-tags">
                            ${exp.techStack.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Initialize experience when component is loaded
    initializeExperience();

    // Projects Rendering and Filtering
    function initializeProjects() {
        const projectFiltersContainer = document.getElementById('projectFilters');
        const projectsGrid = document.getElementById('projectsGrid');
        
        if (!projectFiltersContainer || !projectsGrid || typeof projectsData === 'undefined') return;
        
        // Get unique categories with counts
        const categories = getProjectCategories();
        
        // Render filter buttons dynamically
        let filtersHTML = '';
        categories.forEach((category, index) => {
            const count = getProjectCountByCategory(category);
            const displayName = category === 'all' ? 'All Projects' : 
                               category === 'sde' ? 'Software Development' : 
                               category === 'dsml' ? 'Data Science & ML' : category;
            const isActive = index === 0 ? 'active' : '';
            filtersHTML += `<button class="filter-button ${isActive}" data-filter="${category}">${displayName}</button>`;
        });
        
        projectFiltersContainer.innerHTML = filtersHTML;
        
        // Render all projects by default
        renderProjects('all');
        
        // Add filter listeners
        const filterButtons = projectFiltersContainer.querySelectorAll('.filter-button');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                const category = button.getAttribute('data-filter');
                renderProjects(category);
            });
        });
    }
    
    // Render projects based on category
    function renderProjects(category) {
        const projectsGrid = document.getElementById('projectsGrid');
        if (!projectsGrid) return;
        
        const projectsToDisplay = getProjectsByCategory(category);
        
        projectsGrid.innerHTML = projectsToDisplay.map(project => {
            let linksHTML = '';
            
            if (project.links && project.links.length > 0) {
                linksHTML = project.links.map(link => {
                    if (link.isModal) {
                        return `<a href="#" class="project-link open-pdf-modal" data-modal-title="${link.modalTitle}"><i class="${link.icon}"></i> ${link.text}</a>`;
                    } else {
                        return `<a href="${link.url}" class="project-link" target="_blank"><i class="${link.icon}"></i> ${link.text}</a>`;
                    }
                }).join('');
            } else if (project.type === 'internal') {
                linksHTML = `<span class="project-note"><i class="fas fa-building"></i> Internal Company Project</span>`;
            }
            
            return `
                <div class="project-card" data-category="${project.category}">
                    <div class="project-content">
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-description">${project.description}</p>
                        ${project.features && project.features.length ? `
                            <ul class="project-features">
                                ${project.features.map(f => `<li>${f}</li>`).join('')}
                            </ul>
                        ` : ''}
                        <div class="project-tech-stack">
                            ${project.techStack.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                        </div>
                        <div class="project-links">
                            ${linksHTML}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        // Re-attach modal event listeners
        const pdfLinks = projectsGrid.querySelectorAll('a.open-pdf-modal');
        pdfLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const pdfUrl = link.getAttribute('href');
                const title = link.getAttribute('data-modal-title') || link.textContent.trim();
                if (pdfUrl && pdfUrl !== '#') {
                    const modalOverlay = document.getElementById('pdfModalOverlay');
                    const pdfModal = document.getElementById('pdfModal');
                    const pdfIframe = pdfModal ? pdfModal.querySelector('.modal-body iframe') : null;
                    const modalTitleEl = pdfModal ? pdfModal.querySelector('.modal-title') : null;
                    
                    if (pdfIframe && modalOverlay && pdfModal) {
                        pdfIframe.setAttribute('src', pdfUrl);
                        if (modalTitleEl) modalTitleEl.textContent = title;
                        modalOverlay.classList.add('active');
                        document.body.style.overflow = 'hidden';
                    }
                }
            });
        });
    }
    
    // Initialize projects when component is loaded
    initializeProjects();

    // Certifications section removed from site.

    // Education Rendering
    function initializeEducation() {
        const educationTimeline = document.getElementById('educationTimeline');
        
        if (!educationTimeline || typeof educationData === 'undefined') return;
        
        const educations = getAllEducation();
        
        educationTimeline.innerHTML = educations.map(edu => `
            <div class="education-card">
                <div class="education-year">${edu.duration}</div>
                <div class="education-content">
                    <div class="education-degree">${edu.degree}</div>
                    <div class="education-school">${edu.school}</div>
                    <p class="education-description">${edu.description}</p>
                    <div class="education-highlights">
                        ${edu.highlights.map(highlight => `<span class="education-highlight">${highlight}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Initialize education when component is loaded
    initializeEducation();

    // Achievements Rendering
    function initializeAchievements() {
        const achievementsWrapper = document.getElementById('achievementsWrapper');
        
        if (!achievementsWrapper || typeof achievementsData === 'undefined') return;
        
        const achievements = getAllAchievements();
        
        // If the entries use an education-like schema (degree/school/highlights), render as a timeline
        if (achievements.length > 0 && achievements[0].degree && achievements[0].school) {
            achievementsWrapper.innerHTML = achievements.map(a => `
                <div class="education-card">
                    <div class="education-year">${a.duration}</div>
                    <div class="education-content">
                        <div class="education-degree">${a.degree}</div>
                        <div class="education-school">${a.school}</div>
                        <p class="education-description">${a.description}</p>
                        <div class="education-highlights">
                            ${a.highlights && a.highlights.length ? a.highlights.map(h => `<span class="education-highlight">${h}</span>`).join('') : ''}
                        </div>
                    </div>
                </div>
            `).join('');
        } else {
            // Fallback to original achievement card layout
            achievementsWrapper.innerHTML = achievements.map(achievement => `
                <div class="achievement-card">
                    <div class="achievement-image" style="background-image: url('${achievement.image || ''}');">
                        <div class="achievement-overlay">
                            <h3 class="achievement-title">${achievement.title || ''}</h3>
                            ${(achievement.years || []).map(year => `<div class="achievement-year">${year}</div>`).join('')}
                        </div>
                    </div>
                    <div class="achievement-details">
                        <p class="achievement-organization">${achievement.organization || ''}</p>
                        <p class="achievement-description">
                            ${achievement.description || ''}
                        </p>
                        <div class="achievement-tags">
                            ${(achievement.tags || []).map(tag => `<span class="achievement-tag"><i class="${tag.icon}"></i> ${tag.label}</span>`).join('')}
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Initialize achievements when component is loaded
    initializeAchievements();

    // Contact Form
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.disabled = true;
            const formData = new FormData(contactForm);
            const payload = {
                name: formData.get('Name') || '',
                email: formData.get('Email') || '',
                subject: formData.get('Subject') || '',
                message: formData.get('Message') || ''
            };

            fetch(contactForm.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            })
            .then(async response => {
                const result = await response.json().catch(() => ({}));
                if (response.ok) {
                    contactForm.reset();
                    showContactPopup('success', result.message || 'Message sent successfully. I will get back to you soon.');
                } else {
                    throw new Error(result.message || 'Form submission failed');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showContactPopup('error', error.message || 'Oops! There was a problem sending your message.');
            })
            .finally(() => {
                if (submitBtn) submitBtn.disabled = false;
            });
        });
    }

    function showContactPopup(type, message) {
        let popup = document.getElementById('contactPopup');

        if (!popup) {
            popup = document.createElement('div');
            popup.id = 'contactPopup';
            popup.className = 'contact-popup';
            popup.innerHTML = `
                <div class="contact-popup__icon"><i class="fas fa-circle-info"></i></div>
                <div class="contact-popup__content">
                    <strong class="contact-popup__title"></strong>
                    <p class="contact-popup__message"></p>
                </div>
                <button type="button" class="contact-popup__close" aria-label="Close notification">&times;</button>
            `;
            document.body.appendChild(popup);

            popup.querySelector('.contact-popup__close').addEventListener('click', () => {
                popup.classList.remove('show');
            });
        }

        const icon = popup.querySelector('.contact-popup__icon i');
        const title = popup.querySelector('.contact-popup__title');
        const content = popup.querySelector('.contact-popup__message');

        popup.classList.remove('success', 'error');
        popup.classList.add(type, 'show');
        icon.className = type === 'success' ? 'fas fa-circle-check' : 'fas fa-triangle-exclamation';
        title.textContent = type === 'success' ? 'Success' : 'Error';
        content.textContent = message;

        clearTimeout(window.contactPopupTimer);
        window.contactPopupTimer = setTimeout(() => {
            popup.classList.remove('show');
        }, 4500);
    }

    // PDF Modal Functionality
    const modalOverlay = document.getElementById('pdfModalOverlay');
    const pdfModal = document.getElementById('pdfModal');
    const modalCloseBtn = pdfModal ? pdfModal.querySelector('.modal-close-btn') : null;
    const pdfIframe = pdfModal ? pdfModal.querySelector('.modal-body iframe') : null;
    const modalTitleEl = pdfModal ? pdfModal.querySelector('.modal-title') : null;
    const pdfLinks = document.querySelectorAll('a.open-pdf-modal');

    if (modalOverlay && pdfModal && modalCloseBtn && pdfIframe) {
        const openModal = (pdfUrl, title) => {
            if (pdfUrl) {
                pdfIframe.setAttribute('src', pdfUrl);
                if (modalTitleEl) modalTitleEl.textContent = title || 'Document Preview';
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        };
        const closeModal = () => {
            modalOverlay.classList.remove('active');
            pdfIframe.setAttribute('src', '');
            document.body.style.overflow = '';
        };
        pdfLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const pdfUrl = link.getAttribute('href');
                const title = link.getAttribute('data-modal-title') || link.textContent.trim();
                if (pdfUrl && pdfUrl !== '#') openModal(pdfUrl, title);
                else console.warn('PDF link href is missing or invalid:', link);
            });
        });
        modalCloseBtn.addEventListener('click', closeModal);
        const modalOpenBtn = pdfModal.querySelector('.modal-open-btn');
        if (modalOpenBtn) {
            modalOpenBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const iframeSrc = pdfIframe.getAttribute('src');
                if (iframeSrc) {
                    window.open(iframeSrc, '_blank');
                } else {
                    console.warn('Iframe source is empty.');
                }
            });
        }
        modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && modalOverlay.classList.contains('active')) closeModal(); });
    } else {
        console.warn('Modal elements not found. PDF Modal functionality will not work.');
    }

    // Horizontal Scroll with Arrows Functionality - DISABLED (using grid layout now)
    // function setupHorizontalScroll(sectionId) {
    //     const sectionElement = document.getElementById(sectionId);
    //     if (!sectionElement) return;

    //     const wrapper = sectionElement.querySelector('.horizontal-scroll-wrapper');
    //     const prevArrow = sectionElement.querySelector('.prev-arrow');
    //     const nextArrow = sectionElement.querySelector('.next-arrow');
        
    //     if (!wrapper || !prevArrow || !nextArrow) {
    //         return;
    //     }

    //     let scrollTimeout; 

    //     function updateArrowStates() {
    //         if (!wrapper) return; 
    //         const scrollLeft = wrapper.scrollLeft;
    //         const scrollWidth = wrapper.scrollWidth;
    //         const clientWidth = wrapper.clientWidth;

    //         prevArrow.classList.toggle('disabled', scrollLeft <= 0);
    //         nextArrow.classList.toggle('disabled', scrollLeft + clientWidth >= scrollWidth - 5);
    //     }

    //     prevArrow.addEventListener('click', () => {
    //         if (wrapper.scrollLeft > 0) {
    //              wrapper.scrollBy({ left: -300, behavior: 'smooth' });
    //         }
    //     });

    //     nextArrow.addEventListener('click', () => {
    //         if (wrapper.scrollLeft + wrapper.clientWidth < wrapper.scrollWidth - 5) {
    //             wrapper.scrollBy({ left: 300, behavior: 'smooth' });
    //         }
    //     });

    //     wrapper.addEventListener('scroll', () => {
    //         clearTimeout(scrollTimeout);
    //         scrollTimeout = setTimeout(updateArrowStates, 50); 
    //     });
        
    //     setTimeout(updateArrowStates, 100); 
    //     window.addEventListener('resize', () => {
    //          clearTimeout(scrollTimeout); 
    //          scrollTimeout = setTimeout(updateArrowStates, 100);
    //     });
    // }

    // setupHorizontalScroll('projects');
    // setupHorizontalScroll('certifications');

    // Removed horizontal scroll setup - now using grid layout
    // Horizontal scroll arrows are no longer needed with grid layout

    // Intersection Observer for animations
    function setupIntersectionObserver() {
        const options = { root: null, rootMargin: '0px', threshold: 0.1 };
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, options);
        document.querySelectorAll('section, .timeline-item').forEach(el => observer.observe(el));
    }

    // Initialize Functions
    initTheme(); 
    setupIntersectionObserver();

    // Event Listeners
    window.addEventListener('scroll', () => {
        setActiveLink();
        toggleScrollToTopBtn();
    });
    
    setActiveLink();
    toggleScrollToTopBtn();
    
    console.log('Site initialization complete.');
    };
    
    // Note: initSite will be called by the component loader in index_new.html
});
