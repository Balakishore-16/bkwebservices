// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    const navLinkItems = document.querySelectorAll('.nav-links a');
    navLinkItems.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
if (navbar) {
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

const revealOnScroll = function() {
    const windowHeight = window.innerHeight;
    const revealPoint = 100;

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Process Timeline Scroll Animation
function initTimelineAnimation() {
    const timeline = document.querySelector('.process-timeline');
    const timelineProgress = document.querySelector('.timeline-progress');
    const steps = document.querySelectorAll('.process-step');
    
    if (!timeline || !timelineProgress || steps.length === 0) return;
    
    const isMobile = window.innerWidth <= 768;
    
    function updateTimeline() {
        const timelineRect = timeline.getBoundingClientRect();
        const timelineHeight = timelineRect.height;
        const timelineTop = timelineRect.top;
        const windowHeight = window.innerHeight;
        
        const visibleStart = Math.max(0, -timelineTop);
        const visibleEnd = Math.min(timelineHeight, windowHeight - timelineTop);
        const visibleHeight = Math.max(0, visibleEnd - visibleStart);
        
        const scrollPercent = visibleStart / Math.max(1, timelineHeight - windowHeight);
        const clampedPercent = Math.max(0, Math.min(1, scrollPercent));
        
        if (isMobile) {
            timelineProgress.style.width = '4px';
            timelineProgress.style.height = `${clampedPercent * 100}%`;
        } else {
            timelineProgress.style.height = '4px';
            timelineProgress.style.width = `${clampedPercent * 100}%`;
        }
        
        const totalSteps = steps.length;
        const activeStep = Math.min(Math.ceil(clampedPercent * totalSteps) + 1, totalSteps);
        
        steps.forEach((step, index) => {
            const stepNum = index + 1;
            step.classList.remove('active', 'completed');
            
            if (stepNum < activeStep) {
                step.classList.add('completed');
            } else if (stepNum === activeStep && clampedPercent > 0.1) {
                step.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateTimeline);
    window.addEventListener('resize', () => {
        const newIsMobile = window.innerWidth <= 768;
        if (newIsMobile !== isMobile) {
            location.reload();
        }
    });
    updateTimeline();
}

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section[id], header[id]');

function highlightNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    revealOnScroll();
    initTimelineAnimation();
    
    // Pricing Cards Animation on Scroll
    const pricingCards = document.querySelectorAll('.pricing-card, .pricing-square-card');
    
    const pricingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, { threshold: 0.2 });
    
    pricingCards.forEach(card => {
        pricingObserver.observe(card);
    });
    
    // Price number animation on hover
    const priceElements = document.querySelectorAll('.price, .plan-price');
    priceElements.forEach(price => {
        price.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        price.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// WhatsApp redirect function
function sendToWhatsApp(planName, planPrice, textareaId) {
    const textarea = document.getElementById(textareaId);
    const userMessage = textarea ? textarea.value.trim() : '';
    
    let message = `Hi BK Web Services,\nI want the ${planName} (₹${planPrice}).`;
    
    if (userMessage) {
        message += `\n${userMessage}`;
    }
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918985921477?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}
