import renderHero from './components/hero.js';
import renderAbout from './components/about.js';
import renderSkills from './components/skills.js';
import renderPortfolio from './components/portfolio.js';
import renderExperience from './components/experience.js';
import renderContact from './components/contact.js';

// Main Application Logic
document.addEventListener('DOMContentLoaded', () => {
    // Render Components
    renderHero();
    renderAbout();
    renderSkills();
    renderPortfolio();
    renderExperience();
    renderContact();

    // Initialize Global Interactions
    initNavigation();
    initScrollAnimations();
});

function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');

    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Simple icon toggle
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('bx-menu');
            icon.classList.add('bx-x');
        } else {
            icon.classList.remove('bx-x');
            icon.classList.add('bx-menu');
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.remove('bx-x');
            hamburger.querySelector('i').classList.add('bx-menu');
        });
    });

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections and their children that requested animation
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('hidden-fade'); // Helper class for initial state
        observer.observe(section);
    });
}
