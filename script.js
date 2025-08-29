// Global variables
let currentTestimonial = 1;
let testimonialInterval;
const totalTestimonials = 3;
let currentShowcase = 0;
const totalShowcases = 4;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    setupLoadingScreen();
    setupCustomCursor();
    setupNavigation();
    setupPortfolioFilters();
    setupTestimonials();
    setupContactForm();
    setupScrollAnimations();
    setupMobileMenu();
    setupBackToTop();
    setupShowcaseCarousel();
    setupParallaxEffects();
}

// Loading Screen
function setupLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 500);
    }, 2500);
}

// Custom Cursor
function setupCustomCursor() {
    const cursor = document.querySelector('.cursor-follower');
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        const speed = 0.1;
        cursorX += (mouseX - cursorX) * speed;
        cursorY += (mouseY - cursorY) * speed;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();

    // Cursor interactions
    const interactiveElements = document.querySelectorAll('a, button, .portfolio-item, .service-card');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursor.style.opacity = '0.8';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.opacity = '1';
        });
    });
}

// Navigation functionality
function setupNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            scrollToSection(targetId.substring(1));
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// Mobile menu functionality
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }
}

// Showcase carousel
function setupShowcaseCarousel() {
    const showcaseItems = document.querySelectorAll('.showcase-item');
    
    function updateShowcase() {
        showcaseItems.forEach((item, index) => {
            item.style.opacity = '0.6';
            item.style.transform = 'scale(0.9)';
            
            if (index === currentShowcase || index === (currentShowcase + 1) % totalShowcases) {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }
        });
    }
    
    updateShowcase();
    
    // Auto-rotate showcase
    setInterval(() => {
        changeShowcase(1);
    }, 4000);
}

function changeShowcase(direction) {
    currentShowcase = (currentShowcase + direction + totalShowcases) % totalShowcases;
    
    const showcaseItems = document.querySelectorAll('.showcase-item');
    showcaseItems.forEach((item, index) => {
        item.style.opacity = '0.6';
        item.style.transform = 'scale(0.9)';
        
        if (index === currentShowcase || index === (currentShowcase + 1) % totalShowcases) {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
        }
    });
}

// Portfolio filter functionality
function setupPortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Filter portfolio items with stagger animation
            portfolioItems.forEach((item, index) => {
                setTimeout(() => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('hidden');
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.classList.add('hidden');
                        }, 300);
                    }
                }, index * 100);
            });
        });
    });
    
    // Setup project view buttons
    const viewProjectButtons = document.querySelectorAll('.view-project-btn');
    viewProjectButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const projectId = this.getAttribute('data-project');
            openProjectModal(projectId);
        });
    });
}

// Project modal functionality
function openProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    
    // Enhanced project data with feminine focus
    const projects = {
        'bloom': {
            title: 'Bloom Beauty',
            category: 'Brand Identity',
            description: 'Complete brand identity for an organic skincare company focused on natural beauty and self-care. The design celebrates femininity through soft curves, botanical elements, and a sophisticated color palette.',
            process: 'Started with extensive research into the clean beauty market and target audience of conscious women aged 25-45. Developed mood boards exploring themes of growth, nature, and feminine empowerment. The logo combines a stylized bloom with elegant typography.',
            results: 'The rebrand led to a 85% increase in social media engagement, 60% boost in online sales, and successful launch into Sephora stores nationwide.',
            images: [
                'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800'
            ]
        },
        'wellness': {
            title: 'Mindful Wellness App',
            category: 'UI/UX Design',
            description: 'A meditation and wellness app designed specifically for busy women, featuring calming interfaces, personalized content, and gentle reminder systems.',
            process: 'Conducted user interviews with 75 working women to understand their wellness challenges. Created user personas, journey maps, and wireframes focusing on ease of use and emotional comfort. Designed with soft gradients and intuitive navigation.',
            results: '4.9/5 App Store rating, 200K+ downloads in first 6 months, and featured as "App of the Day" by Apple.',
            images: [
                'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800'
            ]
        },
        'botanical': {
            title: 'Botanical Illustration Series',
            category: 'Illustration',
            description: 'Hand-drawn digital botanical illustrations celebrating the beauty of nature and feminine energy through delicate florals and organic forms.',
            process: 'Studied real botanical specimens and historical botanical art. Created detailed sketches before moving to digital illustration, focusing on capturing both scientific accuracy and artistic beauty.',
            results: 'Series featured in three design magazines, commissioned for luxury hotel chain, and prints sold in boutique galleries.',
            images: [
                'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800'
            ]
        },
        'conference': {
            title: 'Women\'s Leadership Conference',
            category: 'Event Design',
            description: 'Comprehensive visual identity for a women\'s leadership conference, including posters, digital assets, and environmental graphics celebrating female empowerment.',
            process: 'Collaborated with conference organizers to understand the event\'s mission of empowering women in leadership. Created a visual language that was both professional and inspiring, using bold typography and empowering imagery.',
            results: 'Conference sold out with 2,000+ attendees, design assets shared 15K+ times on social media, and visual identity adopted for annual event series.',
            images: [
                'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800'
            ]
        },
        'feminine': {
            title: 'Feminine Energy Art Series',
            category: 'Digital Art',
            description: 'Abstract digital art series exploring themes of feminine power, intuition, and creativity through flowing forms and vibrant colors.',
            process: 'This personal project explored the visual representation of feminine energy through abstract forms. Used flowing lines, organic shapes, and a palette inspired by sunsets and florals.',
            results: 'Series exhibited in two contemporary art galleries, featured in feminist art blog, and commissioned for women\'s wellness center.',
            images: [
                'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800'
            ]
        },
        'cafe': {
            title: 'Rose Garden Cafe',
            category: 'Hospitality Branding',
            description: 'Charming brand identity for an artisan coffee shop and bakery, emphasizing warmth, community, and handcrafted quality.',
            process: 'Spent time understanding the cafe\'s atmosphere and values. Created a brand that felt like a warm hug - inviting, comfortable, and authentically feminine without being overly sweet.',
            results: '50% increase in foot traffic, successful expansion to second location, and brand featured in local lifestyle magazines.',
            images: [
                'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800'
            ]
        },
        'fashion': {
            title: 'Ethereal Fashion E-commerce',
            category: 'E-commerce Design',
            description: 'Luxury fashion e-commerce platform designed for the modern woman, featuring elegant layouts and intuitive shopping experiences.',
            process: 'Researched luxury fashion websites and conducted user testing with target demographic. Focused on creating an experience that felt both aspirational and accessible.',
            results: '45% increase in conversion rate, 60% reduction in cart abandonment, and 90% positive user feedback on design aesthetics.',
            images: [
                'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800'
            ]
        },
        'portraits': {
            title: 'Strong Women Portrait Series',
            category: 'Illustration',
            description: 'Portrait illustration series celebrating female entrepreneurs and leaders, combining realistic portraiture with inspirational design elements.',
            process: 'Interviewed each subject to understand their story and achievements. Created portraits that captured both their professional success and personal strength, using a consistent style that celebrated diversity.',
            results: 'Series featured in entrepreneurship magazine, commissioned for women\'s co-working space, and individual portraits purchased by subjects for personal branding.',
            images: [
                'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800'
            ]
        }
    };
    
    const project = projects[projectId];
    if (project) {
        modalBody.innerHTML = `
            <div class="project-header">
                <h2>${project.title}</h2>
                <span class="project-category">${project.category}</span>
            </div>
            <div class="project-content">
                <div class="project-images">
                    ${project.images.map((img, index) => `
                        <img src="${img}" alt="${project.title} - Image ${index + 1}" loading="lazy" style="animation: fadeInUp 0.6s ease-out ${index * 0.1}s both;">
                    `).join('')}
                </div>
                <div class="project-details">
                    <div class="detail-section">
                        <h3>✨ Project Overview</h3>
                        <p>${project.description}</p>
                    </div>
                    <div class="detail-section">
                        <h3>🎨 Creative Process</h3>
                        <p>${project.process}</p>
                    </div>
                    <div class="detail-section">
                        <h3>🚀 Results & Impact</h3>
                        <p>${project.results}</p>
                    </div>
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add entrance animation
        setTimeout(() => {
            modal.querySelector('.modal-content').style.transform = 'scale(1)';
            modal.querySelector('.modal-content').style.opacity = '1';
        }, 10);
    }
}

// Close modal functionality
document.addEventListener('click', function(e) {
    const modal = document.getElementById('projectModal');
    const modalContent = document.querySelector('.modal-content');
    
    if (e.target.classList.contains('close') || (e.target === modal && !modalContent.contains(e.target))) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Escape key to close modal
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('projectModal');
        if (modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
});

// Testimonials functionality
function setupTestimonials() {
    startTestimonialRotation();
}

function changeTestimonial(direction) {
    const testimonials = document.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('.dot');
    
    // Hide current testimonial
    testimonials[currentTestimonial - 1].classList.remove('active');
    dots[currentTestimonial - 1].classList.remove('active');
    
    // Update current testimonial
    currentTestimonial += direction;
    if (currentTestimonial > totalTestimonials) currentTestimonial = 1;
    if (currentTestimonial < 1) currentTestimonial = totalTestimonials;
    
    // Show new testimonial
    testimonials[currentTestimonial - 1].classList.add('active');
    dots[currentTestimonial - 1].classList.add('active');
    
    // Reset rotation
    clearInterval(testimonialInterval);
    startTestimonialRotation();
}

function currentTestimonialSet(n) {
    const testimonials = document.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('.dot');
    
    // Hide current testimonial
    testimonials[currentTestimonial - 1].classList.remove('active');
    dots[currentTestimonial - 1].classList.remove('active');
    
    // Set new testimonial
    currentTestimonial = n;
    testimonials[currentTestimonial - 1].classList.add('active');
    dots[currentTestimonial - 1].classList.add('active');
    
    // Reset rotation
    clearInterval(testimonialInterval);
    startTestimonialRotation();
}

function startTestimonialRotation() {
    testimonialInterval = setInterval(() => {
        changeTestimonial(1);
    }, 8000);
}

// Global function for dot navigation
window.currentTestimonial = currentTestimonialSet;

// Contact form functionality
function setupContactForm() {
    const form = document.getElementById('contactForm');
    
    // Add floating label effect
    const formInputs = form.querySelectorAll('input, textarea, select');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentNode.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentNode.classList.remove('focused');
            }
        });
        
        // Check if input has value on load
        if (input.value) {
            input.parentNode.classList.add('focused');
        }
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            service: formData.get('service'),
            budget: formData.get('budget'),
            subject: formData.get('subject'),
            message: formData.get('message'),
            newsletter: formData.get('newsletter')
        };
        
        // Validate form
        if (validateForm(data)) {
            // Simulate form submission with enhanced feedback
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                submitBtn.style.background = 'var(--success-color)';
                
                // Show success message
                showSuccessMessage();
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    form.reset();
                    
                    // Remove focused class from form groups
                    form.querySelectorAll('.form-group').forEach(group => {
                        group.classList.remove('focused');
                    });
                }, 3000);
            }, 2000);
        }
    });
}

function validateForm(data) {
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(error => error.remove());
    document.querySelectorAll('input, textarea, select').forEach(field => {
        field.style.borderColor = '';
    });
    
    // Validation rules
    if (!data.name.trim()) {
        showError('name', 'Name is required');
        isValid = false;
    }
    
    if (!data.email.trim() || !isValidEmail(data.email)) {
        showError('email', 'Valid email is required');
        isValid = false;
    }
    
    if (!data.service) {
        showError('service', 'Please select a service');
        isValid = false;
    }
    
    if (!data.budget) {
        showError('budget', 'Please select a budget range');
        isValid = false;
    }
    
    if (!data.subject.trim()) {
        showError('subject', 'Subject is required');
        isValid = false;
    }
    
    if (!data.message.trim()) {
        showError('message', 'Message is required');
        isValid = false;
    }
    
    return isValid;
}

function showError(fieldName, message) {
    const field = document.getElementById(fieldName);
    field.style.borderColor = '#EF4444';
    
    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#EF4444';
    errorDiv.style.fontSize = '0.875rem';
    errorDiv.style.marginTop = '0.5rem';
    errorDiv.style.display = 'flex';
    errorDiv.style.alignItems = 'center';
    errorDiv.style.gap = '0.5rem';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i>${message}`;
    field.parentNode.appendChild(errorDiv);
    
    // Remove error styling after user starts typing
    field.addEventListener('input', function() {
        field.style.borderColor = '';
        const errorMsg = field.parentNode.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.remove();
        }
    }, { once: true });
}

function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 2rem;
        background: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius-small);
        box-shadow: var(--shadow-heavy);
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;
    successDiv.innerHTML = '<i class="fas fa-check-circle"></i>Thank you! I\'ll get back to you soon ✨';
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.style.animation = 'slideOutRight 0.5s ease-out forwards';
        setTimeout(() => {
            document.body.removeChild(successDiv);
        }, 500);
    }, 4000);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Back to top functionality
function setupBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Parallax effects
function setupParallaxEffects() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-shapes');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Stagger animation for grid items
                if (entry.target.classList.contains('portfolio-item') || 
                    entry.target.classList.contains('service-card')) {
                    const siblings = Array.from(entry.target.parentNode.children);
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.portfolio-item, .service-card, .about-content, .testimonial-item, .process-step, .skill-item'
    );
    animateElements.forEach(el => observer.observe(el));
}

// Download resume functionality
function downloadResume() {
    // Create a temporary link to simulate download
    const link = document.createElement('a');
    link.href = '#'; // In real implementation, this would be the actual resume file
    link.download = 'Sofia_Rose_Resume.pdf';
    
    // Show download notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 2rem;
        background: var(--gradient-primary);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius-small);
        box-shadow: var(--shadow-heavy);
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;
    notification.innerHTML = '<i class="fas fa-download"></i>Resume download started!';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out forwards';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 500);
    }, 3000);
}

// Smooth scroll for hero buttons
window.scrollToSection = function(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 100;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
};

// Global functions
window.changeTestimonial = changeTestimonial;
window.changeShowcase = changeShowcase;
window.downloadResume = downloadResume;
window.scrollToTop = scrollToTop;

// Add CSS animations for notifications
const notificationStyles = `
<style>
@keyframes slideInRight {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

@keyframes slideOutRight {
    from {
        transform: translateX(0);
        opacity: 1;
    }
    to {
        transform: translateX(100%);
        opacity: 0;
    }
}

.form-group.focused label {
    color: var(--primary-light) !important;
}

.animate {
    animation: fadeInUp 0.8s ease-out both;
}

/* Enhanced hover effects */
.portfolio-item {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.portfolio-item:hover {
    transform: translateY(-8px) scale(1.02);
}

.service-card {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Glowing effects */
.btn-primary {
    position: relative;
    overflow: hidden;
}

.btn-primary::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    transition: left 0.6s;
}

.btn-primary:hover::after {
    left: 100%;
}

/* Floating animation for shapes */
.floating-shapes .shape {
    animation: floatComplex 8s ease-in-out infinite;
}

.floating-shapes .shape:nth-child(2) {
    animation-delay: 2s;
}

.floating-shapes .shape:nth-child(3) {
    animation-delay: 4s;
}

.floating-shapes .shape:nth-child(4) {
    animation-delay: 6s;
}

@keyframes floatComplex {
    0%, 100% { 
        transform: translateY(0px) translateX(0px) rotate(0deg); 
    }
    25% { 
        transform: translateY(-20px) translateX(10px) rotate(90deg); 
    }
    50% { 
        transform: translateY(-10px) translateX(-10px) rotate(180deg); 
    }
    75% { 
        transform: translateY(-30px) translateX(5px) rotate(270deg); 
    }
}
</style>
`;

// Inject notification styles
document.head.insertAdjacentHTML('beforeend', notificationStyles);