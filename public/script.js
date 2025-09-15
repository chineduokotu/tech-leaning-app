/**
 * Tech Learning Web App - Frontend JavaScript
 * 
 * This file contains client-side JavaScript functionality
 * for the Tech Learning Web App
 */

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎓 Tech Learning Web App initialized');

    // Smooth scrolling for navigation links
    initSmoothScrolling();
    
    // Initialize course enrollment functionality
    initCourseEnrollment();
    
    // Initialize CTA button
    initCTAButton();
});

/**
 * Initialize smooth scrolling for navigation links
 */
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Initialize course enrollment functionality
 */
function initCourseEnrollment() {
    const enrollButtons = document.querySelectorAll('.course-button');
    
    enrollButtons.forEach(button => {
        button.addEventListener('click', function() {
            const courseCard = this.closest('.course-card');
            const courseTitle = courseCard.querySelector('h3').textContent;
            
            // Simulate enrollment process
            this.textContent = 'Enrolling...';
            this.disabled = true;
            
            setTimeout(() => {
                alert(`🎉 Successfully enrolled in "${courseTitle}"!\\n\\nYou can now start learning. Check your dashboard for course materials.`);
                this.textContent = 'Enrolled ✓';
                this.style.backgroundColor = '#27ae60';
            }, 1500);
        });
    });
}

/**
 * Initialize main CTA button functionality
 */
function initCTAButton() {
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Scroll to courses section
            const coursesSection = document.getElementById('courses');
            if (coursesSection) {
                coursesSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Add highlight effect to courses
                setTimeout(() => {
                    coursesSection.style.animation = 'highlight 1s ease-in-out';
                }, 500);
            }
        });
    }
}

/**
 * Add some interactive animations and effects
 */

// Add CSS animation for highlight effect
const style = document.createElement('style');
style.textContent = `
    @keyframes highlight {
        0% { background-color: white; }
        50% { background-color: #f0f8ff; }
        100% { background-color: white; }
    }
    
    .course-card {
        transition: all 0.3s ease;
    }
    
    .course-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }
`;
document.head.appendChild(style);

// Add loading state management
window.addEventListener('load', function() {
    console.log('✅ All resources loaded successfully');
    
    // Remove any loading states if they exist
    const loadingElements = document.querySelectorAll('.loading');
    loadingElements.forEach(el => el.classList.remove('loading'));
});

// Add error handling for network requests (future API calls)
window.addEventListener('error', function(e) {
    console.error('❌ An error occurred:', e.error);
    // In a real app, you might want to show user-friendly error messages
});

// Export functions for potential testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initSmoothScrolling,
        initCourseEnrollment,
        initCTAButton
    };
}