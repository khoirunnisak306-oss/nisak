/* ==========================================================================
   THEME TOGGLE SYSTEM (DARK / LIGHT)
   ========================================================================== */
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Check stored theme preference or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
} else {
    body.classList.add('dark-theme');
    body.classList.remove('light-theme');
}

// Toggle click handler
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        }
    });
}

/* ==========================================================================
   STICKY NAVBAR & SCROLL EFFECTS
   ========================================================================== */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

/* ==========================================================================
   MOBILE MENU DRAWER
   ========================================================================== */
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* ==========================================================================
   HERO TYPING ROTATING TEXT
   ========================================================================== */
class TxtRotate {
    constructor(el, toRotate, period) {
        this.toRotate = toRotate;
        this.el = el;
        this.loopNum = 0;
        this.period = parseInt(period, 10) || 2000;
        this.txt = '';
        this.tick();
        this.isDeleting = false;
    }
    
    tick() {
        let i = this.loopNum % this.toRotate.length;
        let fullTxt = this.toRotate[i];

        if (this.isDeleting) {
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        this.el.innerHTML = `<span class="wrap">${this.txt}</span>`;

        let that = this;
        let delta = 150 - Math.random() * 80;

        if (this.isDeleting) { 
            delta /= 2.2; 
        }

        if (!this.isDeleting && this.txt === fullTxt) {
            delta = this.period;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.loopNum++;
            delta = 400;
        }

        setTimeout(() => {
            that.tick();
        }, delta);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    let elements = document.getElementsByClassName('txt-rotate');
    for (let i = 0; i < elements.length; i++) {
        let toRotate = elements[i].getAttribute('data-rotate');
        let period = elements[i].getAttribute('data-period');
        if (toRotate) {
            new TxtRotate(elements[i], JSON.parse(toRotate), period);
        }
    }
    
    // Inject custom typing cursor styles dynamically
    let css = document.createElement("style");
    css.type = "text/css";
    css.innerHTML = ".txt-rotate > .wrap { border-right: 0.08em solid var(--accent-secondary); padding-right: 2px; }";
    document.head.appendChild(css);
});

/* ==========================================================================
   DYNAMIC PORTFOLIO FILTERING
   ========================================================================== */
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Toggle Active button
        filterButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        const filterValue = e.target.getAttribute('data-filter');

        portfolioCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');

            if (filterValue === 'all' || cardCategory === filterValue) {
                card.style.display = 'flex';
                // Trigger reflow for animation
                void card.offsetWidth; 
                card.classList.remove('fade-out');
                card.classList.add('fade-in');
            } else {
                card.classList.remove('fade-in');
                card.classList.add('fade-out');
                
                // Set brief timeout for display change to allow fadeout transition
                setTimeout(() => {
                    if (card.classList.contains('fade-out')) {
                        card.style.display = 'none';
                    }
                }, 280);
            }
        });
    });
});

/* ==========================================================================
   CONTACT FORM SUBMISSION HANDLER
   ========================================================================== */
const contactForm = document.getElementById('contact-form');
const successMessage = document.getElementById('form-success');

if (contactForm && successMessage) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulating email dispatch animation
        const submitBtn = document.getElementById('form-submit');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending...';

        setTimeout(() => {
            // Smoothly fade out the form
            contactForm.style.opacity = '0';
            
            setTimeout(() => {
                contactForm.style.display = 'none';
                successMessage.style.display = 'flex';
                // Reset states
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                contactForm.reset();
            }, 300);
            
        }, 1200);
    });
}

/* ==========================================================================
   SCROLL REVEAL (INTERSECTION OBSERVER)
   ========================================================================== */
// Observe elements that need to reveal on scroll
const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target); // Trigger once
        }
    });
}, revealOptions);

// Dynamic insertion of initial styles for scroll animations
const scrollStyles = document.createElement("style");
scrollStyles.innerHTML = `
    .about-card, .skills-category, .portfolio-card, .testimonial-card, .contact-info, .contact-form-container {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .about-card.revealed, .skills-category.revealed, .portfolio-card.revealed, .testimonial-card.revealed, .contact-info.revealed, .contact-form-container.revealed {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(scrollStyles);

// Elements to observe
document.addEventListener('DOMContentLoaded', () => {
    const revealTargets = document.querySelectorAll(
        '.about-card, .skills-category, .portfolio-card, .testimonial-card, .contact-info, .contact-form-container'
    );
    revealTargets.forEach(target => {
        revealOnScroll.observe(target);
    });
});
