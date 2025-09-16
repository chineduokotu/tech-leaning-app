/**
 * Tech Learning Web App - Frontend JavaScript
 * 
 * This file contains client-side JavaScript functionality
 * for the Tech Learning Web App
 */

document.addEventListener('DOMContentLoaded', function() {
    // Track main view for new users only
    if (!localStorage.getItem('mainViewTracked')) {
        fetch('/api/main-view', { method: 'POST' })
            .then(res => res.json())
            .then(data => {
                localStorage.setItem('mainViewTracked', 'true');
                console.log('Main view tracked:', data.views);
            })
            .catch(err => console.error('Error tracking main view:', err));
    }
    // Initialize rating stars
    initRatingStars();
    // Smooth scrolling for navigation links
    initSmoothScrolling();
    // Initialize course enrollment functionality
    initCourseEnrollment();
    // Initialize CTA button
    initCTAButton();
    // Initialize carousel
    initCarousel();
    // Auto-slide for carousel
    let autoSlideInterval = setInterval(() => {
        const nextBtn = document.querySelector('.carousel-next');
        if (nextBtn) nextBtn.click();
    }, 3500);
    // Pause auto-slide on mouseover
    const carousel = document.querySelector('.carousel');
    if (carousel) {
        carousel.addEventListener('mouseover', () => clearInterval(autoSlideInterval));
        carousel.addEventListener('mouseout', () => {
            autoSlideInterval = setInterval(() => {
                const nextBtn = document.querySelector('.carousel-next');
                if (nextBtn) nextBtn.click();
            }, 3500);
        });
    }
    // Initialize quiz modal
    initQuizModal();
    // Initialize social sharing
    initSocialShare();
    // Animate progress bars
    animateProgressBars();
});
/**
 * Interactive rating stars functionality
 */
function initRatingStars() {
    const stars = document.querySelectorAll('.rating-stars .star');
    const result = document.querySelector('.rating-result');
    const message = document.querySelector('.rating-message');
    let currentRating = 0;

    stars.forEach(star => {
        star.addEventListener('mouseover', function() {
            highlightStars(this.dataset.value);
        });
        star.addEventListener('mouseout', function() {
        animateProgressBars();
        });
        star.addEventListener('click', function() {
            currentRating = this.dataset.value;
            highlightStars(currentRating);
            if (result) {
                result.textContent = `Thank you! You rated us ${currentRating} star${currentRating > 1 ? 's' : ''}.`;
            }
            if (message) {
                message.textContent = 'Your feedback is appreciated!';
            }
            // Send rating to backend
            fetch('/api/rate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ rating: currentRating })
            })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    console.log('Rating saved:', currentRating);
                } else {
                    console.error('Rating not saved:', data);
                }
            })
            .catch(err => {
                console.error('Error sending rating:', err);
            });
        });
    });

    function highlightStars(rating) {
        stars.forEach(star => {
            star.style.color = star.dataset.value <= rating ? '#f39c12' : '#ccc';
        });
    }
    highlightStars(0);
}
    console.log('🎓 Tech Learning Web App initialized');

    // Smooth scrolling for navigation links
    initSmoothScrolling();

    // Initialize course enrollment functionality
    initCourseEnrollment();

    // Initialize CTA button
    initCTAButton();

    // Initialize carousel
    initCarousel();

    // Auto-slide for carousel
    let autoSlideInterval = setInterval(() => {
        const nextBtn = document.querySelector('.carousel-next');
        if (nextBtn) nextBtn.click();
    }, 3500);
    // Pause auto-slide on mouseover
    const carousel = document.querySelector('.carousel');
    if (carousel) {
        carousel.addEventListener('mouseover', () => clearInterval(autoSlideInterval));
        carousel.addEventListener('mouseout', () => {
            autoSlideInterval = setInterval(() => {
                const nextBtn = document.querySelector('.carousel-next');
                if (nextBtn) nextBtn.click();
            }, 3500);
        });
    }
    // Initialize quiz modal
    initQuizModal();

    // Initialize social sharing
    initSocialShare();

    // Animate progress bars
    animateProgressBars();
/**
 * Carousel functionality
 */
function initCarousel() {
    const items = document.querySelectorAll('.carousel-item');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    let current = 0;

    function showItem(idx) {
        items.forEach((item, i) => {
            item.classList.toggle('active', i === idx);
        });
    }
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', function() {
            current = (current - 1 + items.length) % items.length;
            showItem(current);
        });
        nextBtn.addEventListener('click', function() {
            current = (current + 1) % items.length;
            showItem(current);
        });
    }
    showItem(current);
}

/**
 * Quiz modal functionality
 */
function initQuizModal() {
    const quizButtons = document.querySelectorAll('.quiz-button');
    const modal = document.getElementById('quiz-modal');
    const closeBtn = modal ? modal.querySelector('.close-quiz') : null;
    let quizData = {};

    // Load quiz data from JSON
    fetch('quiz.json')
        .then(res => res.json())
        .then(data => {
            quizData = data;
        });

    quizButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (modal) modal.style.display = 'block';
            // Set quiz content based on course
            const courseCard = btn.closest('.course-card');
            const courseTitle = courseCard ? courseCard.querySelector('h3').innerText : '';
            const quizContent = modal ? modal.querySelector('.quiz-content') : null;
            if (quizContent && quizData[courseTitle]) {
                quizContent.querySelector('h2').textContent = `${courseTitle} Quiz`;
                // Map questions and options
                quizContent.innerHTML = `<span class="close-quiz">&times;</span><h2>${courseTitle} Quiz</h2>`;
                quizData[courseTitle].map((q, idx) => {
                    const optionsHtml = q.options.map(opt => `<label><input type='radio' name='q${idx}' value='${opt}'> ${opt}</label>`).join('<br>');
                    quizContent.innerHTML += `<div class='quiz-question'><p>${q.question}</p>${optionsHtml}</div>`;
                });
                quizContent.innerHTML += `<button class='submit-quiz'>Submit</button>`;
                // Add close event
                quizContent.querySelector('.close-quiz').onclick = function() {
                    modal.style.display = 'none';
                };
                // Add submit event
                quizContent.querySelector('.submit-quiz').onclick = function() {
                    let score = 0;
                    quizData[courseTitle].forEach((q, idx) => {
                        const selected = quizContent.querySelector(`input[name='q${idx}']:checked`);
                        if (selected && selected.value === q.answer) score++;
                    });
                    alert(`You scored ${score} out of ${quizData[courseTitle].length}`);
                };
            } else if (quizContent) {
                quizContent.innerHTML = `<span class='close-quiz'>&times;</span><h2>${courseTitle} Quiz</h2><p>No quiz available for this course.</p>`;
                quizContent.querySelector('.close-quiz').onclick = function() {
                    modal.style.display = 'none';
                };
            }
        });
    });
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    window.addEventListener('click', function(e) {
        if (e.target === modal) modal.style.display = 'none';
    });
}

/**
 * Social sharing functionality
 */
function initSocialShare() {
    document.querySelectorAll('.social-share button').forEach(btn => {
        btn.addEventListener('click', function() {
            const courseCard = this.closest('.course-card');
            const courseTitle = courseCard.querySelector('h3').innerText;
            let url = window.location.href;
            if (this.title.includes('Twitter')) {
                window.open(`https://twitter.com/intent/tweet?text=Check out ${courseTitle} at ${url}`,'_blank');
            } else if (this.title.includes('Facebook')) {
                window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`,'_blank');
            }
        });
    });
}

/**
 * Animate progress bars
 */
function animateProgressBars() {
    document.querySelectorAll('.progress').forEach(bar => {
        bar.style.transition = 'width 1.5s ease';
    });
}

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
    const studyButtons = document.querySelectorAll('.course-button');

    studyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const courseCard = this.closest('.course-card');
            const courseLink = courseCard.querySelector('.course-link');
            if (courseLink && courseLink.getAttribute('href') !== '#') {
                window.location.href = courseLink.getAttribute('href');
            } else {
                alert('No course link set yet.');
            }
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